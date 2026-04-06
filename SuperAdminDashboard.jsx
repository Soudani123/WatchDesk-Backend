import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import KpiCard from "./components/KpiCard";
import Banner from "./components/Banner";
import HealthCard from "./components/HealthCard";
import IncidentsList from "./components/IncidentsList";
import AdminsList from "./components/AdminsList";
import ComputersTable from "./components/ComputersTable";

export default function SuperAdminDashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [dark, setDark] = useState(false);

  // ✅ NAV
  const nav = [
    { label: "Dashboard", icon: "⊞", badge: null, group: "PRINCIPAL" },
    { label: "Ordinateurs", icon: "🖥", badge: 142, group: "PRINCIPAL" },
    { label: "Incidents", icon: "△", badge: 7, group: "PRINCIPAL" },
    { label: "Administrateurs", icon: "👤", group: "SUPER ADMIN" },
  ];

  // ✅ MOCK DATA
const mockIncidents = [
  { id: 1, severity: "Élevée", pc: "PC-COMPTA-04", desc: "Disque critique", time: "09:14", status: "Nouveau" },
  { id: 2, severity: "Élevée", pc: "SRV-DEV-01", desc: "CPU 98 %", time: "08:52", status: "En cours" },
  { id: 3, severity: "Moyenne", pc: "PC-RH-12", desc: "RAM insuffisante", time: "08:30", status: "En cours" },
  { id: 4, severity: "Moyenne", pc: "PC-MKT-07", desc: "Mise à jour échouée", time: "07:45", status: "Nouveau" },
  { id: 5, severity: "Faible", pc: "PC-DIR-02", desc: "Antivirus expiré", time: "Hier", status: "Résolu" },
];

const mockAdmins = [
  { name: "Ahmed Ben Ali", role: "Admin", initials: "AB" },
  { name: "Sara Mrad", role: "Admin", initials: "SM" },
  { name: "Karim Dridi", role: "Admin", initials: "KD" },
  { name: "Ines Zouari", role: "Lecture", initials: "IZ" },
];

const mockComputers = [
  { name: "PC-COMPTA-01", ip: "192.168.1.21", user: "m.ben_salah", lastSeen: "Il y a 2 min", status: "online" },
  { name: "PC-DIR-05", ip: "192.168.1.45", user: "a.trabelsi", lastSeen: "Il y a 5 min", status: "online" },
  { name: "PC-RH-12", ip: "192.168.1.87", user: "s.mansouri", lastSeen: "Il y a 8 min", status: "warning" },
  { name: "SRV-DEV-01", ip: "192.168.2.10", user: "k.hamdi", lastSeen: "Il y a 11 min", status: "online" },
  { name: "PC-MKT-07", ip: "192.168.1.103", user: "i.chaabane", lastSeen: "Il y a 22 min", status: "offline" },
];

const severityColors = {
  Élevée: { bg: "#FEE2E2", text: "#DC2626", border: "#FECACA" },
  Moyenne: { bg: "#FEF9C3", text: "#D97706", border: "#FDE68A" },
  Faible: { bg: "#F0FDF4", text: "#16A34A", border: "#BBF7D0" },
};

const statusColors = {
  Nouveau: { bg: "#EFF6FF", text: "#2563EB" },
  "En cours": { bg: "#FFF7ED", text: "#EA580C" },
  Résolu: { bg: "#F0FDF4", text: "#16A34A" },
};

const statusDot = {
  online: "#22C55E",
  warning: "#F59E0B",
  offline: "#EF4444",
};

  // 🎨 COLORS
  const bg = dark ? "#0F172A" : "#F8FAFC";
  const card = dark ? "#1E293B" : "#FFFFFF";
  const text = dark ? "#F1F5F9" : "#1E293B";
  const subtext = dark ? "#94A3B8" : "#64748B";
  const border = dark ? "#334155" : "#E2E8F0";
  
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: bg, color: text }}>
      
      <Sidebar nav={nav} activeNav={activeNav} setActiveNav={setActiveNav} dark={dark} text={text} subtext={subtext} border={border} />

      <main style={{ marginLeft: 260, flex: 1 }}>
        <Topbar dark={dark} setDark={setDark} card={card} border={border} text={text} subtext={subtext} />

        <div style={{ padding: "24px 32px" }}>

          {/* ✅ Banner */}
          <Banner dark={dark} />

          {/* ✅ KPI */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
            <KpiCard icon="🖥" label="Total ordinateurs" value="248" sub="+12" subColor="#16A34A" iconBg="#EFF6FF" iconColor="#2563EB" card={card} border={border} text={text} subtext={subtext} />
          </div>

          {/* ✅ Health */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
            <HealthCard count={10} label="OK" sub="Aucune alerte" color="#16A34A" bg="#F0FDF4" border2="#BBF7D0" dot="#22C55E" />
          </div>

          {/* ✅ Incidents */}
          <IncidentsList data={mockIncidents} dark={dark} card={card} border={border} text={text} subtext={subtext} severityColors={severityColors} statusColors={statusColors} />

          {/* ✅ Admins */}
          <AdminsList data={mockAdmins} card={card} border={border} text={text} subtext={subtext} dark={dark} />

          {/* ✅ Computers */}
          <ComputersTable data={mockComputers} card={card} border={border} text={text} subtext={subtext} statusDot={statusDot} />

        </div>
      </main>
    </div>
  );
}