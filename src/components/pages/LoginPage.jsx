// src/components/pages/LoginPage.jsx
import { useState } from "react";
import { Input, Button, useToast } from "../ui";

export default function LoginPage({ onLogin, v }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name,       setName]       = useState("");
  const [email,      setEmail]      = useState("");
  const [password,   setPassword]   = useState("");
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState("");
  const toast = useToast();

  const switchMode = () => {
    setIsRegister((p) => !p);
    setError("");
    // Always clear all fields when switching modes
    setName("");
    setEmail("");
    setPassword("");
  };

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      setError("Email and password are required."); return;
    }
    if (isRegister && !name.trim()) {
      setError("Please enter your full name."); return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters."); return;
    }

    setLoading(true); setError("");
    // Simulate network request
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);

    const displayName = isRegister
      ? name.trim()
      : email.split("@")[0].replace(/[^a-zA-Z\s]/g, " ").trim() || "User";

    toast(isRegister ? `Account created! Welcome, ${displayName} 🎉` : `Welcome back, ${displayName}!`);

    // isNew = true  → brand new account, completely empty state
    // isNew = false → returning user, loads demo data
    onLogin({ name: displayName, email: email.trim(), isNew: isRegister });
  };

  const handleKey = (e) => { if (e.key === "Enter") handleSubmit(); };

  return (
    <div style={{
      minHeight:"100vh", background:v.bg,
      display:"flex", alignItems:"center", justifyContent:"center",
      fontFamily:"Outfit,sans-serif", padding:16,
    }}>
      <div style={{ width:"100%", maxWidth:400 }}>
        {/* Brand */}
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <h1 style={{ fontFamily:"Lora,serif", fontSize:38, color:v.textPrimary, letterSpacing:"-1px" }}>
            Le<span style={{ color:v.accent }}>d</span>ger
          </h1>
          <p style={{ color:v.textMuted, fontSize:12, marginTop:6, letterSpacing:"0.8px", textTransform:"uppercase" }}>
            Personal Finance Tracker
          </p>
        </div>

        {/* Card */}
        <div style={{
          background:v.bgCard, border:`1px solid ${v.border}`, borderRadius:20,
          padding:36, boxShadow:v.shadow, animation:"fadeIn 0.4s ease",
        }}>
          <h2 style={{ fontFamily:"Lora,serif", fontSize:22, marginBottom:6, color:v.textPrimary }}>
            {isRegister ? "Create Account" : "Sign In"}
          </h2>
          <p style={{ color:v.textMuted, fontSize:13, marginBottom:28 }}>
            {isRegister
              ? "Start tracking your finances today"
              : "Welcome back — sign in to continue"}
          </p>

          {isRegister && (
            <Input
              label="Full Name"
              value={name}
              onChange={setName}
              placeholder="Your full name"
              v={v}
            />
          )}

          <Input
            label="Email Address"
            value={email}
            onChange={setEmail}
            type="email"
            placeholder="you@example.com"
            v={v}
          />

          <div onKeyDown={handleKey}>
            <Input
              label="Password"
              value={password}
              onChange={setPassword}
              type="password"
              placeholder="At least 6 characters"
              v={v}
            />
          </div>

          {error && (
            <p style={{ color:v.red, fontSize:12.5, marginBottom:14, marginTop:-8, fontWeight:500 }}>
              ⚠ {error}
            </p>
          )}

          <Button onClick={handleSubmit} disabled={loading} v={v}
            style={{ width:"100%", marginBottom:18, padding:"13px", fontSize:15 }}>
            {loading ? "Please wait…" : isRegister ? "Create Account" : "Sign In"}
          </Button>

          <div style={{ textAlign:"center" }}>
            <button onClick={switchMode} style={{
              background:"none", border:"none", cursor:"pointer",
              color:v.accent, fontFamily:"Outfit,sans-serif", fontSize:13, fontWeight:500,
            }}>
              {isRegister
                ? "Already have an account? Sign in"
                : "Don't have an account? Register"}
            </button>
          </div>
        </div>

        <p style={{ textAlign:"center", color:v.textMuted, fontSize:12, marginTop:20 }}>
          Tip: sign in (not register) to load demo data
        </p>
      </div>
    </div>
  );
}
