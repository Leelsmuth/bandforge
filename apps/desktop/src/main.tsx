import { invoke, isTauri } from "@tauri-apps/api/core";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

interface EngineInfo {
  appVersion: string;
  engineVersion: string;
}

function App() {
  const desktop = isTauri();
  const [status, setStatus] = useState(
    desktop ? "Connecting to engine…" : "Browser preview",
  );

  useEffect(() => {
    if (!desktop) return;
    let active = true;
    void invoke<EngineInfo>("engine_info").then(
      ({ appVersion, engineVersion }) => {
        if (active) setStatus(`App ${appVersion} · Engine ${engineVersion}`);
      },
      () => {
        if (active) setStatus("Engine connection failed");
      },
    );
    return () => { active = false; };
  }, [desktop]);

  return (
    <div className="shell">
      <header>BandForge</header>
      <div className="workspace">
        <aside aria-label="Tracks"><h2>Tracks</h2></aside>
        <main><h1>Arrangement</h1><p>No project open</p></main>
        <aside aria-label="Inspector"><h2>Inspector</h2></aside>
      </div>
      <footer role="status">{status}</footer>
    </div>
  );
}

const root = document.getElementById("root");
if (!root) throw new Error("The application root is missing");
createRoot(root).render(<App />);
