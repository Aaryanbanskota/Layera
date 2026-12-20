#!/usr/bin/env node
/**
 * Layera Local MCP Stdio Bridge
 * Connects any local MCP-compatible AI agent to the running Layera server at http://127.0.0.1:4180/mcp.
 */
const readline = require('readline');

const MCP_URL = process.env.LAYERA_MCP_URL || 'http://127.0.0.1:4180/mcp';

const rl = readline.createInterface({ input: process.stdin, terminal: false });

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    return;
  }

  try {
    const res = await fetch(MCP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req),
    });
    const data = await res.json();
    if (req.id !== undefined && req.id !== null) {
      process.stdout.write(JSON.stringify(data) + '\n');
    }
  } catch (err) {
    if (req.id !== undefined && req.id !== null) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: req.id,
          error: { code: -32002, message: `Layera server unreachable at ${MCP_URL}: ${err.message}` },
        }) + '\n'
      );
    }
  }
});
