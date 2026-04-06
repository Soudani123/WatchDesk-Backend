// src/components/Topbar.jsx
export default function Topbar({ dark, setDark, card, border, text, subtext }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", background: card, borderBottom: `1px solid ${border}`, position: "sticky", top: 0, zIndex: 9 }}>
      <h1 style={{ fontSize: 20, fontWeight: 700, color: text, margin: 0 }}>Dashboard</h1>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 14, color: subtext }}>
  {new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })}
</span>
        <button onClick={() => setDark(!dark)} style={{ background: dark ? "#334155" : "#F1F5F9", border: "none", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 13, color: text }}>{dark ? "☀️ Clair" : "🌙 Sombre"}</button>
        <div style={{ width: 36, height: 36, background: card, border: `1px solid ${border}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 18, position: "relative" }}>
          🔔
          <span style={{ position: "absolute", top: 5, right: 5, width: 8, height: 8, background: "#EF4444", borderRadius: "50%", border: "2px solid white" }}></span>
        </div>
        <div style={{ width: 36, height: 36, background: card, border: `1px solid ${border}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 18 }}>❓</div>
        <div style={{ width: 36, height: 36, background: "#2563EB", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 18 }}>
          <span style={{ color: "#fff" }}>→</span>
        </div>
      </div>
    </div>
  );
}