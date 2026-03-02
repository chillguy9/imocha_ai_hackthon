import { Lightbulb, ChevronRight } from 'lucide-react';
import { rootCauses } from '../data/mockData';

const IMPACT_STYLES = {
  high:   { label: 'High Impact',   badge: 'badge-critical' },
  medium: { label: 'Medium Impact', badge: 'badge-warning'  },
  low:    { label: 'Low Impact',    badge: 'badge-info'     },
};

function ConfidenceRing({ pct, color }) {
  const r = 15;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" className="shrink-0">
      <circle cx="20" cy="20" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2.5" />
      <circle
        cx="20" cy="20" r={r} fill="none"
        stroke={color} strokeWidth="2.5"
        strokeDasharray={`${dash} ${circ - dash}`}
        strokeLinecap="round"
        transform="rotate(-90 20 20)"
      />
      <text x="20" y="24" textAnchor="middle" fontSize="8.5" fill={color} fontFamily="Outfit" fontWeight="700">
        {pct}%
      </text>
    </svg>
  );
}

function InsightCard({ item }) {
  const imp = IMPACT_STYLES[item.impact];
  return (
    <div
      className="insight-card"
      style={{
        background: item.bgColor,
        border: `1px solid ${item.color}1E`,
      }}
    >
      <div className="flex items-start gap-3">
        <ConfidenceRing pct={item.confidence} color={item.color} />
        <div className="flex-1 min-w-0">
          {/* Tags row */}
          <div className="flex items-center gap-1.5 mb-2 flex-wrap">
            <span
              className="badge"
              style={{
                background: `${item.color}14`,
                color: item.color,
                border: `1px solid ${item.color}28`,
              }}
            >
              {item.category}
            </span>
            <span className={`badge ${imp.badge}`}>{imp.label}</span>
            <span style={{ fontSize: '10.5px', color: 'var(--txt-2)', marginLeft: 'auto' }}>
              {item.tickets} tickets
            </span>
          </div>

          {/* Insight text */}
          <p style={{ fontSize: '12px', color: 'var(--txt-0)', fontWeight: 500, lineHeight: 1.5, marginBottom: '8px' }}>
            "{item.insight}"
          </p>

          {/* Suggestion */}
          <div className="flex items-center gap-1.5" style={{ color: item.color }}>
            <Lightbulb size={10} />
            <span style={{ fontSize: '11px', fontWeight: 600 }}>{item.suggestion}</span>
            <ChevronRight size={10} style={{ marginLeft: 'auto' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RootCausePanel() {
  return (
    <div className="card">
      {/* ── Header ── */}
      <div className="ch">
        <div className="ch-left">
          <div className="ch-bar" style={{ background: 'var(--violet)' }} />
          <div>
            <p className="ch-title">AI Root Cause Insights</p>
            <p className="ch-sub">Patterns detected by ML analysis · updated hourly</p>
          </div>
        </div>
        <span className="badge badge-ai">✦ AI Generated</span>
      </div>

      <div className="space-y-2.5">
        {rootCauses.map((item) => (
          <InsightCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
