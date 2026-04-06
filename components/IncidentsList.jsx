// src/components/IncidentsList.jsx
export default function IncidentsList({ data, dark, card, border, text, subtext, severityColors, statusColors }) {
  return (
    <div style={{ background: card, border: `1px solid ${border}`, borderRadius: 12, padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: text }}>Incidents récents</h3>
      </div>

      {data.map(inc => (
        <div key={inc.id} style={{
          display: "flex",
          gap: 10,
          padding: "8px",
          borderRadius: 8,
          background: dark ? "#0F172A" : "#F8FAFC"
        }}>
          <span style={{
            fontSize: 11,
            padding: "3px 8px",
            borderRadius: 6,
            background: severityColors[inc.severity].bg,
            color: severityColors[inc.severity].text
          }}>
            {inc.severity}
          </span>

          <span style={{ flex: 1, fontSize: 13, color: text }}>
            {inc.pc} — {inc.desc}
          </span>

          <span style={{ fontSize: 12, color: subtext }}>{inc.time}</span>

          <span style={{
            fontSize: 11,
            padding: "3px 8px",
            borderRadius: 6,
            background: statusColors[inc.status].bg,
            color: statusColors[inc.status].text
          }}>
            {inc.status}
          </span>
        </div>
      ))}
    </div>
  );
}