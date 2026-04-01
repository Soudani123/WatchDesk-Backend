// src/components/KpiCard.jsx
export default function KpiCard({ icon, label, value, sub, subColor, iconBg, iconColor, card, border, text, subtext }) {
  return (
    <div style={{ background: card, border: `1px solid ${border}`, borderRadius: 12, padding: "20px 20px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <div style={{ width: 36, height: 36, background: iconBg, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
          <span style={{ color: iconColor }}>{icon}</span>
        </div>
        <span style={{ fontSize: 13, color: subtext }}>{label}</span>
      </div>
      <div style={{ fontSize: 32, fontWeight: 700, color: text, lineHeight: 1.1 }}>{value}</div>
      <div style={{ fontSize: 12, color: subColor, marginTop: 4, fontWeight: 500 }}>{sub}</div>
    </div>
  );
}