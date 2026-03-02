import { Clock, AlertOctagon, AlertTriangle, Circle, User } from 'lucide-react';
import { useTickets } from '../context/TicketContext';

const CAT_COLORS = {
  'Payroll':    '#4090FF',
  'IT Access':  '#FF4B4B',
  'Benefits':   '#FFB020',
  'Leave':      '#00D4AA',
  'Onboarding': '#8B5CF6',
};

const PRIORITY = {
  critical: { border: 'rgba(255,75,75,0.25)',   bg: 'rgba(255,75,75,0.05)',   fill: '#FF4B4B', badge: 'badge-critical', label: 'CRITICAL', Icon: AlertOctagon  },
  warning:  { border: 'rgba(255,176,32,0.25)',  bg: 'rgba(255,176,32,0.05)',  fill: '#FFB020', badge: 'badge-warning',  label: 'AT RISK',  Icon: AlertTriangle },
  normal:   { border: 'rgba(64,144,255,0.15)',  bg: 'rgba(64,144,255,0.04)', fill: '#4090FF', badge: 'badge-info',     label: 'ON TRACK', Icon: Circle        },
};

function TicketRow({ t }) {
  const cfg     = PRIORITY[t.priority] ?? PRIORITY.normal;
  const catColor = CAT_COLORS[t.category] ?? '#4090FF';

  return (
    <div
      className="p-3 rounded-[10px] transition-all duration-200 hover:translate-x-0.5 cursor-default"
      style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}
    >
      {/* Row 1: ID + category + time remaining */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <cfg.Icon size={12} style={{ color: cfg.fill, flexShrink: 0 }} strokeWidth={2} />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span style={{ fontSize: '10.5px', fontFamily: 'monospace', fontWeight: 700, color: cfg.fill }}>
                {t.id}
              </span>
              <span
                className="px-1.5 py-0.5 rounded"
                style={{ fontSize: '9.5px', fontWeight: 600, background: `${catColor}14`, color: catColor, border: `1px solid ${catColor}28` }}
              >
                {t.category}
              </span>
            </div>
            <p style={{ fontSize: '11.5px', color: 'var(--txt-0)', fontWeight: 500, lineHeight: 1.3 }} className="truncate">
              {t.title}
            </p>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="flex items-center gap-1 justify-end" style={{ color: cfg.fill }}>
            <Clock size={9} />
            <span style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '11.5px' }}>{t.timeLeft}</span>
          </div>
          <p style={{ fontSize: '9.5px', color: 'var(--txt-2)' }}>remaining</p>
        </div>
      </div>

      {/* SLA bar */}
      <div className="sla-track mb-1.5">
        <div className="sla-fill"
          style={{ width: `${t.slaUsed}%`, background: `linear-gradient(90deg,${cfg.fill}66,${cfg.fill})` }} />
      </div>

      {/* Row 3: assignee + age + badge */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1" style={{ fontSize: '10px', color: 'var(--txt-2)' }}>
          <User size={9} /><span>{t.assignee}</span>
        </div>
        <div className="flex items-center gap-2">
          <span style={{ fontSize: '9.5px', color: 'var(--txt-2)' }}>Age: {t.age}</span>
          <span className={`badge ${cfg.badge}`} style={{ fontSize: '9px', padding: '1px 6px' }}>{cfg.label}</span>
        </div>
      </div>
    </div>
  );
}

export default function SLATracker() {
  const { tickets, newTicketIds } = useTickets();
  const critical = tickets.filter(t => t.priority === 'critical').length;
  const warning  = tickets.filter(t => t.priority === 'warning').length;

  return (
    <div className="card">
      <div className="ch">
        <div className="ch-left">
          <div className="ch-bar" style={{ background: 'var(--amber)' }} />
          <div>
            <p className="ch-title">SLA Countdown Tracker</p>
            <p className="ch-sub">AI-predicted breach risk · live monitoring</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {critical > 0 && <span className="badge badge-critical">🚨 {critical} Critical</span>}
          {warning  > 0 && <span className="badge badge-warning">⚠ {warning} At Risk</span>}
        </div>
      </div>

      <div className="space-y-2 max-h-[480px] overflow-y-auto pr-0.5">
        {tickets.map((t) => (
          <div key={t.id} className={newTicketIds.has(t.id) ? 'relative' : ''}>
            {newTicketIds.has(t.id) && (
              <span
                className="absolute -top-1.5 -right-1 z-10 rounded px-1.5 py-0.5"
                style={{ fontSize: '9px', fontWeight: 700, background: 'var(--teal)', color: '#040C1A' }}
              >
                NEW
              </span>
            )}
            <TicketRow t={t} />
          </div>
        ))}
      </div>
    </div>
  );
}
