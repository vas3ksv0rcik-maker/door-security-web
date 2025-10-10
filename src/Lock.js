import React, { useState } from "react";

export default function Lock() {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const url = process.env.REACT_APP_OPEN_DOOR_URL; // např. Cloud Function
  const token = process.env.REACT_APP_DEVICE_TOKEN;

  const openDoor = async () => {
    setMsg(""); setLoading(true);
    try {
      if (!url) throw new Error("Chybí REACT_APP_OPEN_DOOR_URL");
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ action: "open" })
      });
      if (!res.ok) throw new Error(await res.text());
      setMsg("✅ Dveře otevřeny.");
    } catch (e) {
      setMsg("❌ Nepodařilo se otevřít dveře.");
      console.error(e);
    } finally { setLoading(false); }
  };

  return (
    <div style={{ padding: 12 }}>
      <h3>Lock</h3>
      <p>Ovládání zámku dveří.</p>
      <button
        onClick={openDoor}
        disabled={loading}
        style={{ padding: "10px 16px", borderRadius: 8, border: 0, background: "#111827", color: "#fff", cursor: "pointer" }}
      >
        {loading ? "Otevírám…" : "Otevřít dveře"}
      </button>
      {msg && <p style={{ marginTop: 10 }}>{msg}</p>}
    </div>
  );
}
