import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import KpiCard from "./components/KpiCard";

// ton mockIncidents, mockComputers, mockAdmins, severityColors, statusColors, statusDot ici

export default function SuperAdminDashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [dark, setDark] = useState(false);

  const nav = [ /* ton nav ici */ ];

  const bg = dark ? "#0F172A" : "#F8FAFC";
  const card = dark ? "#1E293B" : "#FFFFFF";
  const text = dark ? "#F1F5F9" : "#1E293B";
  const subtext = dark ? "#94A3B8" : "#64748B";
  const border = dark ? "#334155" : "#E2E8F0";

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: bg, fontFamily: "'DM Sans', 'Segoe UI', sans-serif", color: text }}>
      <Sidebar nav={nav} activeNav={activeNav} setActiveNav={setActiveNav} dark={dark} text={text} subtext={subtext} border={border} />
      <main style={{ marginLeft: 260, flex: 1, padding: "0 0 40px" }}>
        <Topbar dark={dark} setDark={setDark} card={card} border={border} text={text} subtext={subtext} />
        {/* KPI Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
          <KpiCard icon="🖥" label="Total ordinateurs" value="248" sub="+12 ce mois" subColor="#16A34A" iconBg="#EFF6FF" iconColor="#2563EB" card={card} border={border} text={text} subtext={subtext} />
          <KpiCard icon="⏱" label="En ligne" value="203" sub="81.8 %" subColor="#16A34A" iconBg="#F0FDF4" iconColor="#16A34A" card={card} border={border} text={text} subtext={subtext} />
          <KpiCard icon="🚫" label="Hors ligne" value="45" sub="dont 8 prolongés" subColor="#64748B" iconBg="#F8FAFC" iconColor="#94A3B8" card={card} border={border} text={text} subtext={subtext} />
          <KpiCard icon="△" label="Incidents actifs" value="7" sub="3 critiques" subColor="#DC2626" iconBg="#FEF2F2" iconColor="#EF4444" card={card} border={border} text={text} subtext={subtext} />
        </div>
        {/* le reste de ton code... */}
      </main>
    </div>
  );
}