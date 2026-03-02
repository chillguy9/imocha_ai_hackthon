import { useState } from 'react';
import { Zap, ChevronRight, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { automationOps } from '../data/mockData';

const STATUS_CFG = {
  ready:   { label: 'Ready to Deploy', badge: 'badge-success', Icon: CheckCircle },
  review:  { label: 'In Review',       badge: 'badge-warning', Icon: Clock       },
  planned: { label: 'Planned',         badge: 'badge-info',    Icon: AlertCircle },
};

function PotentialBar({ value, color }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex-1 h-[5px] rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <div className="h-full rounded-full"
          style={{ width: `${value}%`, background: `linear-gradient(90deg,${color}55,${color})`, transition: 'width 1.1s ease' }} />
      </div>
      <span style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '12px', color, width: '30px', textAlign: 'right' }}>
        {value}%
      </span>
    </div>
  );
}

function AutomationCard({ item }) {
  const [hovered, setHovered] = useState(false);
  const st = STATUS_CFG[item.status];

  return (
    <div
      className="automation-card p-3.5 rounded-[10px] cursor-default"
      style={{
        background: hovered ? `${item.color}0C` : 'rgba(255,255,255,0.02)',
        border: `1px solid ${hovered ? item.color + '2E' : 'var(--border-0)'}`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-[10px] flex items-center justify-center text-base shrink-0"
          style={{ background: `${item.color}14` }}>
          {item.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <p style={{ fontWeight: 600, fontSize: '12.5px', color: 'var(--txt-0)', lineHeight: 1.3 }}>{item.title}</p>
            <span className={`badge ${st.badge} shrink-0`}>{st.label}</span>
          </div>
          <p style={{ fontSize: '11px', color: 'var(--txt-1)', marginBottom: '10px', lineHeight: 1.5 }}>{item.desc}</p>

          <div className="mb-1.5">
            <div className="flex items-center justify-between mb-1.5">
              <span style={{ fontSize: '10px', color: 'var(--txt-2)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Automation Potential
              </span>
              <span style={{ fontSize: '10.5px', color: item.color, fontWeight: 600 }}>{item.reduction}</span>
            </div>
            <PotentialBar value={item.potential} color={item.color} />
          </div>

          {hovered && (
            <button className="flex items-center gap-1 mt-2" style={{ fontSize: '11px', fontWeight: 600, color: item.color }}>
              Configure Automation <ChevronRight size={11} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AutomationPanel() {
  return (
    <div className="card">
      <div className="ch">
        <div className="ch-left">
          <div className="ch-bar" style={{ background: 'var(--blue)' }} />
          <div>
            <p className="ch-title">Automation Opportunities</p>
            <p className="ch-sub">AI-recommended workflows to reduce HR operational load</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
          style={{ background: 'rgba(64,144,255,0.08)', border: '1px solid rgba(64,144,255,0.15)', fontSize: '11px', fontWeight: 600, color: 'var(--blue)' }}>
          <Zap size={10} /><span>4 ready</span>
        </div>
      </div>

      <div className="space-y-2.5">
        {automationOps.map((item) => (
          <AutomationCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
