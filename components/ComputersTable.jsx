// src/components/ComputersTable.jsx
export default function ComputersTable({ data, card, border, text, subtext, statusDot }) {
  return (
    <div style={{ background: card, border: `1px solid ${border}`, borderRadius: 12, padding: 20 }}>
      <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: text }}>
        Ordinateurs actifs
      </h3>

      {data.map((c, i) => (
        <div key={i} style={{
          display: "grid",
          gridTemplateColumns: "2fr 2fr 2fr 1fr",
          padding: "8px",
          borderTop: `1px solid ${border}`
        }}>
          <span style={{ color: text }}>
            ● {c.name}
          </span>
          <span style={{ color: subtext }}>{c.ip}</span>
          <span style={{ color: text }}>{c.user}</span>
          <span style={{ color: subtext }}>{c.lastSeen}</span>
        </div>
      ))}
    </div>
  );
}