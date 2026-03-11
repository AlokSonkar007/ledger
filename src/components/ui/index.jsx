// src/components/ui/index.jsx
import { useState, useEffect, createContext, useContext } from "react";

// ── Toast ────────────────────────────────────────────────────────────────────
const ToastCtx = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = (msg, type = "success") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3200);
  };

  const BG = { success: "#3A8C6A", error: "#C05040", info: "#3A6C9E", warning: "#C8906A" };

  return (
    <ToastCtx.Provider value={addToast}>
      {children}
      <div style={{ position:"fixed", bottom:24, right:24, zIndex:9999, display:"flex", flexDirection:"column", gap:10 }}>
        {toasts.map((t) => (
          <div key={t.id} style={{
            padding:"12px 20px", borderRadius:12, fontFamily:"Outfit,sans-serif",
            fontSize:13.5, fontWeight:500, background:BG[t.type]||BG.success,
            color:"#fff", boxShadow:"0 4px 20px rgba(0,0,0,0.2)",
            animation:"slideInRight 0.3s ease",
          }}>
            {t.msg}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export const useToast = () => useContext(ToastCtx);

// ── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, style: s, v, hover = true }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: v.bgCard, border:`1px solid ${v.border}`, borderRadius:16,
        padding:24, transition:"transform 0.2s, box-shadow 0.2s",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        boxShadow: hovered ? "0 8px 24px rgba(0,0,0,0.12)" : v.shadow,
        ...s,
      }}
    >
      {children}
    </div>
  );
}

// ── Button ────────────────────────────────────────────────────────────────────
export function Button({ children, onClick, variant="primary", disabled, style:s, v, size="md" }) {
  const [hovered, setHovered] = useState(false);
  const pad  = size === "sm" ? "6px 14px" : size === "lg" ? "13px 26px" : "10px 20px";
  const font = size === "sm" ? 12.5       : size === "lg" ? 15           : 13.5;

  const bgMap = {
    primary: v.accent,
    outline: "transparent",
    danger:  v.red,
    ghost:   "transparent",
  };
  const colorMap = {
    primary: "#fff",
    outline: v.textSecondary,
    danger:  "#fff",
    ghost:   v.textSecondary,
  };
  const borderMap = {
    primary: "none",
    outline: `1px solid ${v.border}`,
    danger:  "none",
    ghost:   "none",
  };
  const hoverBgMap = {
    primary: v.accentDark,
    outline: v.accentLight,
    danger:  "#A04030",
    ghost:   v.accentLight,
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding:pad, borderRadius:10, border:borderMap[variant],
        background: hovered && !disabled ? hoverBgMap[variant] : bgMap[variant],
        color: variant==="outline" && hovered ? v.textPrimary : colorMap[variant],
        fontFamily:"Outfit,sans-serif", fontSize:font, fontWeight:600,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.65 : 1,
        transition:"all 0.15s", ...s,
      }}
    >
      {children}
    </button>
  );
}

// ── Input ─────────────────────────────────────────────────────────────────────
export function Input({ label, value, onChange, type="text", placeholder, min, step, style:s, v }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom:16, ...s }}>
      {label && (
        <label style={{ display:"block", fontSize:11, fontWeight:600, letterSpacing:"0.7px",
          textTransform:"uppercase", color:v.textMuted, marginBottom:7 }}>
          {label}
        </label>
      )}
      <input
        type={type} value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder} min={min} step={step}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width:"100%", padding:"11px 14px",
          border:`1px solid ${focused ? v.accent : v.border}`,
          borderRadius:10, background:v.bg, color:v.textPrimary,
          fontFamily:"Outfit,sans-serif", fontSize:14, outline:"none",
          transition:"border-color 0.15s",
        }}
      />
    </div>
  );
}

// ── Select ────────────────────────────────────────────────────────────────────
export function Select({ label, value, onChange, options, style:s, v }) {
  return (
    <div style={{ marginBottom:16, ...s }}>
      {label && (
        <label style={{ display:"block", fontSize:11, fontWeight:600, letterSpacing:"0.7px",
          textTransform:"uppercase", color:v.textMuted, marginBottom:7 }}>
          {label}
        </label>
      )}
      <select
        value={value} onChange={(e) => onChange(e.target.value)}
        style={{
          width:"100%", padding:"11px 14px", border:`1px solid ${v.border}`,
          borderRadius:10, background:v.bg, color:v.textPrimary,
          fontFamily:"Outfit,sans-serif", fontSize:14, outline:"none", cursor:"pointer",
        }}
      >
        {options.map((o) => (
          <option key={o.value||o} value={o.value||o}>{o.label||o}</option>
        ))}
      </select>
    </div>
  );
}

// ── Modal ─────────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, v, maxWidth=460 }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position:"fixed", inset:0, background:"rgba(0,0,0,0.5)",
        backdropFilter:"blur(6px)", zIndex:1000,
        display:"flex", alignItems:"center", justifyContent:"center", padding:16,
      }}
    >
      <div style={{
        background:v.bgCard, border:`1px solid ${v.border}`, borderRadius:20,
        padding:32, width:"100%", maxWidth, boxShadow:"0 24px 60px rgba(0,0,0,0.25)",
        animation:"fadeIn 0.2s ease", fontFamily:"Outfit,sans-serif",
        maxHeight:"90vh", overflowY:"auto",
      }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
          <h3 style={{ fontFamily:"Lora,serif", fontSize:20, color:v.textPrimary }}>{title}</h3>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer",
            fontSize:22, color:v.textMuted, lineHeight:1 }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ── StatCard ──────────────────────────────────────────────────────────────────
export function StatCard({ label, value, sub, subColor, icon, iconBg, v }) {
  return (
    <Card v={v}>
      <div style={{ width:36, height:36, borderRadius:10, background:iconBg,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:18, marginBottom:14 }}>
        {icon}
      </div>
      <div style={{ fontSize:11, fontWeight:600, letterSpacing:"0.8px",
        textTransform:"uppercase", color:v.textMuted, marginBottom:8 }}>
        {label}
      </div>
      <div style={{ fontFamily:"Lora,serif", fontSize:24, fontWeight:600,
        letterSpacing:"-1px", color:v.textPrimary, marginBottom:8 }}>
        {value}
      </div>
      <div style={{ fontSize:12, color:subColor, fontWeight:500 }}>{sub}</div>
    </Card>
  );
}

// ── ProgressBar ───────────────────────────────────────────────────────────────
export function ProgressBar({ value, max, color, height=6 }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div style={{ height, background:"#E6E2DA", borderRadius:height/2, overflow:"hidden" }}>
      <div style={{ height:"100%", width:`${pct}%`, background:color,
        borderRadius:height/2, transition:"width 1s ease" }} />
    </div>
  );
}

// ── TypeToggle ────────────────────────────────────────────────────────────────
export function TypeToggle({ value, onChange, v }) {
  return (
    <div style={{ display:"flex", gap:8, marginBottom:20 }}>
      {["expense","income"].map((type) => (
        <button key={type} onClick={() => onChange(type)} style={{
          flex:1, padding:11, borderRadius:10, cursor:"pointer",
          fontFamily:"Outfit,sans-serif", fontSize:13.5, fontWeight:600,
          textTransform:"capitalize", transition:"all 0.15s",
          border:`1px solid ${value===type ? (type==="income" ? v.green : v.red) : v.border}`,
          background: value===type ? (type==="income" ? v.greenLight : v.redLight) : "transparent",
          color: value===type ? (type==="income" ? v.green : v.red) : v.textSecondary,
        }}>
          {type}
        </button>
      ))}
    </div>
  );
}

// ── EmptyState ────────────────────────────────────────────────────────────────
export function EmptyState({ icon="📭", title, subtitle, action, v }) {
  return (
    <div style={{ textAlign:"center", padding:"48px 0", color:v.textMuted }}>
      <div style={{ fontSize:44, marginBottom:14 }}>{icon}</div>
      <div style={{ fontSize:15, fontWeight:600, color:v.textSecondary, marginBottom:6 }}>{title}</div>
      {subtitle && <div style={{ fontSize:13, marginBottom:16 }}>{subtitle}</div>}
      {action}
    </div>
  );
}
