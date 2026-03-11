// src/components/pages/SettingsPage.jsx
import { useState } from "react";
import { Card, Input, Select, Button, useToast } from "../ui";
import { CURRENCY_OPTIONS, CURRENCY_SYMBOLS } from "../../hooks/useCurrency";

export default function SettingsPage({ user, onUpdateUser, dark, toggleDark, currency, onCurrencyChange, ratesLoaded, v }) {
  const [name,     setName]     = useState(user.name);
  const [email,    setEmail]    = useState(user.email);
  const [language, setLanguage] = useState("English");
  const toast = useToast();

  return (
    <div style={{ animation:"fadeIn 0.3s ease" }}>
      <div style={{ fontFamily:"Lora,serif", fontSize:26, color:v.textPrimary, marginBottom:6 }}>Settings</div>
      <div style={{ color:v.textMuted, fontSize:13, marginBottom:28 }}>Manage your account and preferences</div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        {/* Profile */}
        <Card v={v} hover={false}>
          <div style={{ fontFamily:"Lora,serif", fontSize:17, color:v.textPrimary, marginBottom:22 }}>Profile</div>
          <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:24 }}>
            <div style={{
              width:60, height:60, borderRadius:"50%", background:v.accentLight,
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:24, fontFamily:"Lora,serif", fontWeight:700, color:v.accent,
              border:`2px solid ${v.accent}`,
            }}>
              {name[0]?.toUpperCase() || "U"}
            </div>
            <div>
              <div style={{ fontSize:16, fontWeight:700, color:v.textPrimary }}>{name}</div>
              <div style={{ fontSize:12, color:v.textMuted, marginTop:2 }}>{email}</div>
            </div>
          </div>
          <Input label="Full Name"     value={name}  onChange={setName}  v={v} />
          <Input label="Email Address" value={email} onChange={setEmail} type="email" v={v} />
          <Button onClick={() => { onUpdateUser({ name, email }); toast("Profile saved ✓"); }} v={v}>
            Save Profile
          </Button>
        </Card>

        {/* Preferences */}
        <Card v={v} hover={false}>
          <div style={{ fontFamily:"Lora,serif", fontSize:17, color:v.textPrimary, marginBottom:22 }}>Preferences</div>

          {/* Currency selector */}
          <div style={{ marginBottom:20 }}>
            <label style={{ display:"block", fontSize:11, fontWeight:600, letterSpacing:"0.7px",
              textTransform:"uppercase", color:v.textMuted, marginBottom:10 }}>
              Display Currency
            </label>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {CURRENCY_OPTIONS.map((c) => (
                <button key={c} onClick={() => { onCurrencyChange(c); toast(`Currency set to ${c} ${CURRENCY_SYMBOLS[c]}`); }} style={{
                  padding:"8px 16px", borderRadius:10, cursor:"pointer",
                  fontFamily:"Outfit,sans-serif", fontSize:13.5, fontWeight:600,
                  border:`2px solid ${currency === c ? v.accent : v.border}`,
                  background: currency === c ? v.accentLight : "transparent",
                  color:       currency === c ? v.accent       : v.textSecondary,
                  transition:"all 0.15s",
                }}>
                  {CURRENCY_SYMBOLS[c]} {c}
                </button>
              ))}
            </div>
            {!ratesLoaded && (
              <p style={{ fontSize:11, color:v.textMuted, marginTop:8 }}>⟳ Fetching live exchange rates…</p>
            )}
            {ratesLoaded && (
              <p style={{ fontSize:11, color:v.green, marginTop:8 }}>● Live rates loaded — all amounts will convert instantly</p>
            )}
          </div>

          <Select label="Language" value={language} onChange={setLanguage}
            options={["English","Spanish","French","German","Japanese"]} v={v} />

          <div style={{
            display:"flex", alignItems:"center", justifyContent:"space-between",
            padding:"14px 0", borderTop:`1px solid ${v.border}`, marginTop:8, marginBottom:18,
          }}>
            <div>
              <div style={{ fontSize:14, fontWeight:500, color:v.textPrimary }}>Dark Mode</div>
              <div style={{ fontSize:12, color:v.textMuted, marginTop:2 }}>Toggle appearance theme</div>
            </div>
            <div onClick={toggleDark} style={{
              width:44, height:24, borderRadius:12, cursor:"pointer", position:"relative",
              background: dark ? v.accent : v.border, transition:"background 0.2s",
            }}>
              <div style={{
                width:18, height:18, background:"#fff", borderRadius:"50%",
                position:"absolute", top:3, left: dark ? 23 : 3,
                transition:"left 0.2s", boxShadow:"0 1px 3px rgba(0,0,0,0.2)",
              }} />
            </div>
          </div>

          <Button onClick={() => toast("Preferences saved ✓")} v={v}>Save Preferences</Button>
        </Card>
      </div>
    </div>
  );
}
