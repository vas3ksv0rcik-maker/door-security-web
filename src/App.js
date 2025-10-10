import React, { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import Login from "./Login";
import Gallery from "./Gallery";
import Lock from "./Lock";
import AuditLog from "./AuditLog";
import "./App.css";
import "./responsive.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState(() => localStorage.getItem("tab") || "gallery"); // gallery | lock | audit

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u || null);
      setChecking(false);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    localStorage.setItem("tab", tab);
  }, [tab]);

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  if (checking) {
    return (
      <div style={{ minHeight: "100dvh", display: "grid", placeItems: "center" }}>
        🔄 Kontroluji přihlášení…
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={() => setUser(auth.currentUser)} />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <h2 className="app-title">📸 Door Security</h2>

        <select
          value={tab}
          onChange={(e) => setTab(e.target.value)}
          className="app-select"
        >
          <option value="gallery">Galerie</option>
          <option value="lock">Lock</option>
          <option value="audit">Audit log</option>
        </select>

        <div className="app-user">
          <span className="app-user-email">
            Přihlášen: <b>{user.email}</b>
          </span>
          <button onClick={handleLogout} className="btn-logout">Odhlásit se</button>
        </div>
      </header>

      {tab === "gallery" && <Gallery />}
      {tab === "lock" && <Lock />}
      {tab === "audit" && <AuditLog />}
    </div>
  );
}
