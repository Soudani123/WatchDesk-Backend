// src/components/AdminsList.jsx
export default function AdminsList({ data, card, border, text, subtext, dark }) {
  return (
    <div style={{ background: card, border: `1px solid ${border}`, borderRadius: 12, padding: 20 }}>
      <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: text }}>
        Administrateurs
      </h3>

      {data.map((a, i) => (
        <div key={i} style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "8px",
          borderRadius: 8,
          background: i % 2 === 0 ? (dark ? "#0F172A" : "#F8FAFC") : "transparent"
        }}>
          <span style={{ color: text }}>{a.name}</span>
          <span style={{ color: subtext }}>{a.role}</span>
        </div>
      ))}
    </div>
  );
}