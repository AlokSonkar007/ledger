// src/components/layout/Sidebar.jsx
const NAV = [
  { id:"dashboard",    label:"Dashboard",    icon:"⊞" },
  { id:"transactions", label:"Transactions", icon:"↕" },
  { id:"budget",       label:"Budget",       icon:"◎" },
  { id:"savings",      label:"Savings",      icon:"❤" },
  { id:"market",       label:"Markets",      icon:"📈" },
  { id:"settings",     label:"Settings",     icon:"⚙" },
];

export default function Sidebar({ page, setPage, user, onLogout, dark, toggleDark, v }) {
  return (
    <aside style={{
      width:230, background:v.bgSidebar, borderRight:`1px solid ${v.border}`,
      position:"fixed", top:0, left:0, bottom:0,
      display:"flex", flexDirection:"column", padding:"28px 0",
      zIndex:100, transition:"background 0.3s",
    }}>
      {/* Logo */}
      <div style={{ padding:"0 22px 24px", borderBottom:`1px solid ${v.border}`, marginBottom:18 }}>
        <h1 style={{ fontFamily:"Lora,serif", fontSize:22, color:v.textPrimary, letterSpacing:"-0.5px" }}>
          Le<span style={{ color:v.accent }}>d</span>ger
        </h1>
        <p style={{ fontSize:10, color:v.textMuted, marginTop:2, letterSpacing:"0.8px", textTransform:"uppercase" }}>
          Personal Finance
        </p>
      </div>

      {/* Nav */}
      <nav style={{ padding:"0 12px", flex:1, overflowY:"auto" }}>
        <p style={{ fontSize:10, fontWeight:600, letterSpacing:"1px", textTransform:"uppercase",
          color:v.textMuted, padding:"0 10px", marginBottom:8 }}>Menu</p>
        {NAV.map((item) => (
          <button key={item.id} onClick={() => setPage(item.id)} style={{
            display:"flex", alignItems:"center", gap:10, width:"100%",
            padding:"10px 12px", borderRadius:10, border:"none", cursor:"pointer",
            background:  page===item.id ? v.accentLight : "transparent",
            color:       page===item.id ? v.accent      : v.textSecondary,
            fontFamily:  "Outfit,sans-serif", fontSize:13.5,
            fontWeight:  page===item.id ? 600 : 400,
            marginBottom:2, textAlign:"left", transition:"all 0.15s",
          }}>
            <span style={{ fontSize:16 }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ padding:"16px 12px 0", borderTop:`1px solid ${v.border}` }}>
        <div style={{ padding:"10px 12px", marginBottom:10 }}>
          <div style={{ fontSize:13.5, fontWeight:600, color:v.textPrimary }}>{user.name}</div>
          <div style={{ fontSize:11, color:v.textMuted, marginTop:2 }}>{user.email}</div>
        </div>
        <button onClick={toggleDark} style={{
          display:"flex", alignItems:"center", justifyContent:"space-between",
          width:"100%", padding:"10px 12px", borderRadius:10, border:"none",
          background:v.accentLight, cursor:"pointer",
          fontFamily:"Outfit,sans-serif", fontSize:13, color:v.textSecondary, marginBottom:8,
        }}>
          <span>{dark ? "☀ Light Mode" : "☾ Dark Mode"}</span>
          <div style={{ width:36, height:20, background:dark?v.accent:v.border, borderRadius:10, position:"relative", transition:"background 0.2s" }}>
            <div style={{ width:14, height:14, background:"#fff", borderRadius:"50%",
              position:"absolute", top:3, left:dark?19:3, transition:"left 0.2s",
              boxShadow:"0 1px 3px rgba(0,0,0,0.2)" }} />
          </div>
        </button>
        <button onClick={onLogout} style={{
          width:"100%", padding:"10px 12px", borderRadius:10,
          border:`1px solid ${v.border}`, background:"transparent",
          cursor:"pointer", fontFamily:"Outfit,sans-serif",
          fontSize:13, color:v.red, textAlign:"left",
        }}>
          ↩ Sign Out
        </button>
      </div>
    </aside>
  );
}
