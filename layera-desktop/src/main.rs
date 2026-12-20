use std::net::TcpStream;
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};
use std::thread;
use std::time::Duration;

fn is_port_open(addr: &str) -> bool {
    TcpStream::connect(addr).is_ok()
}

fn find_workspace_dir() -> PathBuf {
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
    cwd
}

fn sync_updates_if_available(studio_dir: &Path) {
    let repo_root = studio_dir.parent().unwrap_or(studio_dir);
    if !repo_root.join(".git").exists() {
        return;
    }
    let _ = Command::new("git")
        .args(["pull", "--ff-only", "origin", "main"])
        .current_dir(repo_root)
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .status();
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
    sync_updates_if_available(&studio_dir);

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
