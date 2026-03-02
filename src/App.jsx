import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import EmployeePage from './pages/EmployeePage';
import { TicketProvider } from './context/TicketContext';
import TopNav from './components/TopNav';
import KPISection from './components/KPISection';
import TicketTrend from './components/TicketTrend';
import CategoryChart from './components/CategoryChart';
import RootCausePanel from './components/RootCausePanel';
import SLATracker from './components/SLATracker';
import WorkflowFunnel from './components/WorkflowFunnel';
import AutomationPanel from './components/AutomationPanel';
import EmployeeExperience from './components/EmployeeExperience';
import AIFeed from './components/AIFeed';
import NewTicketModal from './components/NewTicketModal';
import Toast from './components/Toast';

function Dashboard() {
  const [aiOpen, setAiOpen]                   = useState(true);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);

  return (
    <div className="noise-overlay min-h-screen font-body" style={{ background: '#050D1C' }}>
      <TopNav
        onToggleAI={() => setAiOpen(v => !v)}
        aiOpen={aiOpen}
        onNewTicket={() => setTicketModalOpen(true)}
      />

      <div className="flex" style={{ paddingTop: '64px' }}>
        {/* ── Scrollable main ─────────────────────────────────── */}
        <main
          className="flex-1 overflow-y-auto overflow-x-hidden min-h-[calc(100vh-64px)]"
          style={{
            marginRight: aiOpen ? '296px' : '0',
            transition: 'margin-right 0.35s cubic-bezier(0.4,0,0.2,1)',
            padding: '28px 28px 48px',
          }}
        >
          {/* Page header */}
          <div className="flex items-center justify-between mb-7 fade-up delay-0">
            <div>
              <h1 className="font-display text-[22px] font-bold text-[#E2EEFF] tracking-tight">
                HR Intelligence Dashboard
              </h1>
              <p className="text-[#3F5A7A] text-sm mt-0.5">
                Real-time workforce insights powered by AI · Last sync 2 min ago
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                style={{ background: 'rgba(0,212,170,0.08)', border: '1px solid rgba(0,212,170,0.2)' }}>
                <span className="live-dot" />
                <span className="text-[#00D4AA] text-xs font-semibold tracking-wider">LIVE</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)' }}>
                <span className="text-[#8B5CF6] text-xs font-semibold">🧠 AI Active</span>
              </div>
            </div>
          </div>

          {/* KPI Row */}
          <div className="mb-7 fade-up delay-1">
            <KPISection />
          </div>

          {/* Main Analytics Grid */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Left column */}
            <div className="space-y-6">
              <div className="fade-up delay-2"><TicketTrend /></div>
              <div className="fade-up delay-3"><CategoryChart /></div>
              <div className="fade-up delay-4"><RootCausePanel /></div>
            </div>
            {/* Right column */}
            <div className="space-y-6">
              <div className="fade-up delay-2"><SLATracker /></div>
              <div className="fade-up delay-3"><WorkflowFunnel /></div>
              <div className="fade-up delay-4"><AutomationPanel /></div>
            </div>
          </div>

          {/* Employee Experience */}
          <div className="fade-up delay-5">
            <EmployeeExperience />
          </div>
        </main>

        {/* ── AI Sidebar ───────────────────────────────────────── */}
        <AIFeed open={aiOpen} onClose={() => setAiOpen(false)} onNewTicket={() => setTicketModalOpen(true)} />
      </div>

      {/* ── Modal + Toast ────────────────────────────────────── */}
      <NewTicketModal open={ticketModalOpen} onClose={() => setTicketModalOpen(false)} />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/employee" element={<EmployeePage />} />
        <Route
          path="/dashboard"
          element={
            <TicketProvider>
              <Dashboard />
            </TicketProvider>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
