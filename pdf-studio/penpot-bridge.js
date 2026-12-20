const fs = require('fs');
const path = require('path');

const PENPOT_INTERNAL = 'http://127.0.0.1:9001';

module.exports = function createPenpotBridge(stackDir) {
  const authFile = path.join(stackDir, 'data', 'local-auth.json');
  fs.mkdirSync(path.dirname(authFile), { recursive: true });

  let cachedCookie = null;
  let cachedCreds = null;

  async function rpc(command, body = {}, cookie = null) {
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
    if (cookie) headers.Cookie = cookie;
    const res = await fetch(`${PENPOT_INTERNAL}/api/rpc/command/${command}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });
    const setCookies = res.headers.getSetCookie ? res.headers.getSetCookie() : [];
    const text = await res.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {}
    return { ok: res.ok, status: res.status, json, text, setCookies };
  }

  function extractAuthToken(setCookies) {
    for (const c of setCookies || []) {
      const m = c.match(/auth-token=([^;]+)/);
      if (m) return `auth-token=${m[1]}`;
    }
    return null;
  }

  async function ensureLocalUserAndLogin(force = false) {
    if (cachedCookie && !force) return { cookie: cachedCookie, creds: cachedCreds };

    if (fs.existsSync(authFile)) {
      try {
        cachedCreds = JSON.parse(fs.readFileSync(authFile, 'utf8'));
      } catch {}
    }

    if (cachedCreds?.email && cachedCreds?.password) {
      const login = await rpc('login-with-password', {
        email: cachedCreds.email,
        password: cachedCreds.password,
      });
      const tok = extractAuthToken(login.setCookies);
      if (login.ok && tok) {
        cachedCookie = tok;
        return { cookie: cachedCookie, creds: cachedCreds };
      }
    }

    // Create a persistent local Penpot user (no email verification needed)
    const email = 'local@pinport.app';
    const password = 'PinportLocalUser2026!';
    const fullname = 'Local Designer';

    const prep = await rpc('prepare-register-profile', { email, password, fullname });
    if (prep.ok && prep.json?.token) {
      await rpc('register-profile', { token: prep.json.token, fullname, password });
    } else {
      // Fallback to demo user if registration flags differ
      const demo = await rpc('create-demo-profile', {});
      if (demo.ok && demo.json?.email) {
        cachedCreds = { email: demo.json.email, password: demo.json.password };
      }
    }

    if (!cachedCreds) cachedCreds = { email, password };
    fs.writeFileSync(authFile, JSON.stringify(cachedCreds, null, 2), 'utf8');

    const login2 = await rpc('login-with-password', {
      email: cachedCreds.email,
      password: cachedCreds.password,
    });
    const tok2 = extractAuthToken(login2.setCookies);
    if (!login2.ok || !tok2) {
      throw new Error(`Penpot auto-login failed: ${login2.text}`);
    }
    cachedCookie = tok2;
    return { cookie: cachedCookie, creds: cachedCreds };
  }

  async function listLiveFiles() {
    let { cookie } = await ensureLocalUserAndLogin();
    let teamsRes = await rpc('get-teams', {}, cookie);
    if (!teamsRes.ok) {
      ({ cookie } = await ensureLocalUserAndLogin(true));
      teamsRes = await rpc('get-teams', {}, cookie);
    }
    const teams = Array.isArray(teamsRes.json) ? teamsRes.json : [];
    const files = [];

    for (const team of teams) {
      const projRes = await rpc('get-projects', { 'team-id': team.id }, cookie);
      const projects = Array.isArray(projRes.json) ? projRes.json : [];
      for (const proj of projects) {
        const filesRes = await rpc('get-project-files', { 'project-id': proj.id }, cookie);
        const pFiles = Array.isArray(filesRes.json) ? filesRes.json : [];
        for (const f of pFiles) {
          files.push({
            id: f.id,
            name: f.name,
            projectId: proj.id,
            projectName: proj.name,
            teamId: team.id,
            modifiedAt: f['modified-at'] || f['created-at'] || Date.now(),
            url: `/pinport/#/workspace?team-id=${encodeURIComponent(team.id)}&project-id=${encodeURIComponent(proj.id)}&file-id=${encodeURIComponent(f.id)}`,
          });
        }
      }
    }
    return files;
  }

  async function createLiveFile(name = 'Untitled Pinport') {
    const { cookie } = await ensureLocalUserAndLogin();
    const teamsRes = await rpc('get-teams', {}, cookie);
    const team = (teamsRes.json || [])[0];
    if (!team) throw new Error('No Penpot team found');
    const projRes = await rpc('get-projects', { 'team-id': team.id }, cookie);
    const proj = (projRes.json || [])[0];
    if (!proj) throw new Error('No Penpot project found');
    const created = await rpc('create-file', { name, 'project-id': proj.id }, cookie);
    if (!created.ok || !created.json?.id) {
      throw new Error(`Could not create Penpot file: ${created.text}`);
    }
    const f = created.json;
    return {
      id: f.id,
      name: f.name,
      projectId: proj.id,
      teamId: team.id,
      url: `/pinport/#/workspace?team-id=${encodeURIComponent(team.id)}&project-id=${encodeURIComponent(proj.id)}&file-id=${encodeURIComponent(f.id)}`,
    };
  }

  return { ensureLocalUserAndLogin, listLiveFiles, createLiveFile };
};
