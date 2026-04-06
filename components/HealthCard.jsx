// src/components/HealthCard.jsx
export default function HealthCard({ count, label, sub, color, bg, border2, dot }) {
  return (
    <div style={{ background: bg, border: `1.5px solid ${border2}`, borderRadius: 12, padding: "24px 20px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: dot }}></div>
        <span style={{ fontSize: 13, color: color, fontWeight: 600 }}>{label}</span>
      </div>
      <div style={{ fontSize: 38, fontWeight: 800, color: color }}>{count}</div>
      <div style={{ fontSize: 12, color: color, opacity: 0.8 }}>{sub}</div>
    </div>
  );
}