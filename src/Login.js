import React, { useState } from "react";
import { auth } from "./firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import "./login-cube.css";

export default function Login({ onLogin = () => {} }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr(""); setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), pw);
      onLogin();
    } catch {
      setErr("Přihlášení selhalo. Zkontroluj e-mail/heslo.");
    } finally { setLoading(false); }
  };

  return (
    <div className="cube-wrap">
      <form className="form block-form" autoComplete="off" onSubmit={submit}>
        <h1 className="title">Sign In</h1>
        {err && <div className="alert">{err}</div>}

        <div className="control block-cube block-input">
          <input
            name="username"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />
          <div className="bg-top"><div className="bg-inner" /></div>
          <div className="bg-right"><div className="bg-inner" /></div>
          <div className="bg"><div className="bg-inner" /></div>
        </div>

        <div className="control block-cube block-input">
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={pw}
            onChange={(e)=>setPw(e.target.value)}
            required
          />
          <div className="bg-top"><div className="bg-inner" /></div>
          <div className="bg-right"><div className="bg-inner" /></div>
          <div className="bg"><div className="bg-inner" /></div>
        </div>

        <button className="btn block-cube block-cube-hover" type="submit" disabled={loading}>
          <div className="bg-top"><div className="bg-inner" /></div>
          <div className="bg-right"><div className="bg-inner" /></div>
          <div className="bg"><div className="bg-inner" /></div>
          <span className="text">{loading ? "Signing in…" : "Log In"}</span>
        </button>
      </form>
    </div>
  );
}
