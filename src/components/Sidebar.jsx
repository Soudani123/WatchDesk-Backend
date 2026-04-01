// src/components/Sidebar.jsx
export default function Sidebar({ nav, activeNav, setActiveNav, dark, text, subtext, border }) {
  return (
    <aside style={{ width: 260, background: dark ? "#1E293B" : "#FFFFFF", borderRight: `1px solid ${border}`, display: "flex", flexDirection: "column", position: "fixed", top: 0, bottom: 0, left: 0, zIndex: 10 }}>
      <div style={{ padding: "20px 20px 16px", borderBottom: `1px solid ${border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #2563EB, #1D4ED8)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontSize: 18, fontWeight: 700 }}>W</span>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: text }}>WatchDesk</div>
            <div style={{ fontSize: 12, color: subtext }}>Console Admin</div>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: "12px 12px", overflowY: "auto" }}>
        {["PRINCIPAL", "SUPER ADMIN"].map(group => (
          <div key={group} style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: subtext, letterSpacing: "0.08em", padding: "8px 8px 4px", textTransform: "uppercase" }}>{group}</div>
            {nav.filter(n => n.group === group).map(n => (
              <button key={n.label} onClick={() => setActiveNav(n.label)}
                style={{
                  display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "9px 10px", borderRadius: 8, border: "none", cursor: "pointer", marginBottom: 2,
                  background: activeNav === n.label ? "#EFF6FF" : "transparent",
                  color: activeNav === n.label ? "#2563EB" : text,
                  fontWeight: activeNav === n.label ? 600 : 400,
                  fontSize: 14, textAlign: "left",
                }}>
                <span style={{ fontSize: 16, width: 20, textAlign: "center" }}>{n.icon}</span>
                <span style={{ flex: 1 }}>{n.label}</span>
                {n.badge && (
                  <span style={{ background: n.label === "Incidents" ? "#EF4444" : "#2563EB", color: "#fff", borderRadius: 99, padding: "1px 7px", fontSize: 11, fontWeight: 700 }}>{n.badge}</span>
                )}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div style={{ padding: "16px 20px", borderTop: `1px solid ${border}`, display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, #2563EB, #7C3AED)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", fontSize: 13 }}>SA</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: text }}>Super Admin</div>
          <div style={{ fontSize: 11, color: "#2563EB", fontWeight: 500 }}>Super Administrateur</div>
        </div>
      </div>
    </aside>
  );
}