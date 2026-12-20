use std::net::TcpStream;
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};
use std::thread;
use std::time::Duration;

fn is_port_open(addr: &str) -> bool {
    TcpStream::connect(addr).is_ok()
}

fn find_workspace_dir() -> PathBuf {
    if let Ok(custom) = std::env::var("LAYERA_HOME") {
        let p = PathBuf::from(custom);
        if p.join("pdf-studio").join("server.js").exists() {
            return p.join("pdf-studio");
        }
        if p.join("server.js").exists() {
            return p;
        }
    }
    if let Ok(exe) = std::env::current_exe() {
        for ancestor in exe.ancestors() {
            if ancestor.join("pdf-studio").join("server.js").exists() {
                return ancestor.join("pdf-studio");
            }
        }
    }
    let cwd = std::env::current_dir().unwrap_or_else(|_| PathBuf::from("."));
    if cwd.join("pdf-studio").join("server.js").exists() {
        return cwd.join("pdf-studio");
    }
    if let Ok(home) = std::env::var("HOME") {
        let local_repo = PathBuf::from(&home).join(".local/share/layera");
        if local_repo.join("pdf-studio").join("server.js").exists() {
            return local_repo.join("pdf-studio");
        }
        let dev_repo = PathBuf::from(&home).join("Videos/for exam/java/propozel");
        if dev_repo.join("pdf-studio").join("server.js").exists() {
            return dev_repo.join("pdf-studio");
        }
    }
    let opt_repo = PathBuf::from("/opt/layera/pdf-studio");
    if opt_repo.join("server.js").exists() {
        return opt_repo;
    }
    cwd
}

fn sync_updates_if_available(studio_dir: &Path) -> bool {
    let repo_root = studio_dir.parent().unwrap_or(studio_dir);
    if !repo_root.join(".git").exists() {
        return false;
    }
    let before = Command::new("git")
        .args(["rev-parse", "HEAD"])
        .current_dir(repo_root)
        .output()
        .ok()
        .map(|o| o.stdout)
        .unwrap_or_default();
    let _ = Command::new("git")
        .args(["pull", "--ff-only", "origin", "feat/layera-desktop-updater"])
        .current_dir(repo_root)
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .status();
    let after = Command::new("git")
        .args(["rev-parse", "HEAD"])
        .current_dir(repo_root)
        .output()
        .ok()
        .map(|o| o.stdout)
        .unwrap_or_default();
    before != after
}

fn open_app_window(url: &str) {
    #[cfg(target_os = "linux")]
    {
        for browser in ["google-chrome", "chromium", "chromium-browser"] {
            if Command::new(browser)
                .arg(format!("--app={url}"))
                .stdout(Stdio::null())
                .stderr(Stdio::null())
                .spawn()
                .is_ok()
            {
                return;
            }
        }
        let _ = Command::new("xdg-open").arg(url).spawn();
    }
    #[cfg(target_os = "macos")]
    {
        let _ = Command::new("open").arg(url).spawn();
    }
    #[cfg(target_os = "windows")]
    {
        let _ = Command::new("cmd").args(["/C", "start", "", url]).spawn();
    }
}

fn main() {
    let url = "http://127.0.0.1:4180";
    let studio_dir = find_workspace_dir();

    println!("Checking for Layera updates...");
    let updated = sync_updates_if_available(&studio_dir);
    if updated {
        let _ = Command::new("pkill")
            .args(["-f", "node server.js"])
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .status();
        thread::sleep(Duration::from_millis(300));
    }

    println!("Opening Layera...");
    if !is_port_open("127.0.0.1:4180") && studio_dir.join("server.js").exists() {
        let _ = Command::new("node")
            .arg("server.js")
            .current_dir(&studio_dir)
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .spawn();

        for _ in 0..30 {
            if is_port_open("127.0.0.1:4180") {
                break;
            }
            thread::sleep(Duration::from_millis(200));
        }
    }

    if !is_port_open("127.0.0.1:9001") && studio_dir.join("penpot-stack").join("docker-compose.yaml").exists() {
        let _ = Command::new("docker")
            .args(["compose", "up", "-d"])
            .current_dir(studio_dir.join("penpot-stack"))
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .spawn();
    }

    open_app_window(url);
    println!("Layera launched at {url}");
}
