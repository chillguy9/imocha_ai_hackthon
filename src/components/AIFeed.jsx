import { useState, useEffect } from 'react';
import { X, Sparkles, ChevronRight, Plus } from 'lucide-react';
import { aiInsights } from '../data/mockData';

const URGENCY = {
  critical: { bg: 'rgba(255,75,75,0.07)',  border: 'rgba(255,75,75,0.2)',   dot: '#FF4B4B', label: 'CRITICAL',   labelColor: '#FF4B4B'  },
  warning:  { bg: 'rgba(255,176,32,0.07)', border: 'rgba(255,176,32,0.2)',  dot: '#FFB020', label: 'WARNING',    labelColor: '#FFB020'  },
  ai:       { bg: 'rgba(139,92,246,0.07)', border: 'rgba(139,92,246,0.18)', dot: '#8B5CF6', label: 'AI SUGGEST', labelColor: '#8B5CF6'  },
  success:  { bg: 'rgba(0,212,170,0.06)',  border: 'rgba(0,212,170,0.16)',  dot: '#00D4AA', label: 'RESOLVED',   labelColor: '#00D4AA'  },
  info:     { bg: 'rgba(64,144,255,0.06)', border: 'rgba(64,144,255,0.16)', dot: '#4090FF', label: 'INFO',       labelColor: '#4090FF'  },
};

function InsightCard({ item }) {
  const cfg = URGENCY[item.urgency] || URGENCY.info;
  return (
    <div
      className="p-3 rounded-[10px] transition-all duration-200 cursor-default"
      style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}
      onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
      onMouseLeave={e => e.currentTarget.style.opacity = '1'}
    >
      {/* Type + time */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: cfg.dot, boxShadow: `0 0 5px ${cfg.dot}` }} />
          <span style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.08em', color: cfg.labelColor }}>{cfg.label}</span>
        </div>
        <span style={{ fontSize: '10px', color: 'var(--txt-2)' }}>{item.time}</span>
      </div>

      {/* Icon + message */}
      <div className="flex items-start gap-2">
        <span style={{ fontSize: '14px', lineHeight: 1, marginTop: '1px', flexShrink: 0 }}>{item.icon}</span>
        <div>
          <p style={{ fontSize: '11.5px', color: 'var(--txt-0)', fontWeight: 500, lineHeight: 1.45, marginBottom: '3px' }}>
            {item.message}
          </p>
          <p style={{ fontSize: '10.5px', color: 'var(--txt-1)', lineHeight: 1.4 }}>
            {item.detail}
          </p>
        </div>
      </div>

      {/* Action */}
      {(item.urgency === 'critical' || item.urgency === 'warning') && (
        <div className="flex items-center gap-1 mt-2.5" style={{ fontSize: '10px', fontWeight: 600, color: cfg.labelColor }}>
          Take Action <ChevronRight size={9} />
        </div>
      )}
    </div>
  );
}

function LiveCounter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCount(c => c + 1), 18000);
    return () => clearInterval(id);
  }, []);
  return <span style={{ fontSize: '10px', color: 'var(--txt-2)' }}>{count > 0 ? `+${count} new` : 'Live stream'}</span>;
}

export default function AIFeed({ open, onClose, onNewTicket }) {
  if (!open) return null;
  const doubled = [...aiInsights, ...aiInsights];

  return (
    <aside
      className="fixed right-0 top-[64px] bottom-0 flex flex-col z-40"
      style={{
        width: '296px',
        background: 'rgba(5,11,22,0.98)',
        borderLeft: '1px solid var(--border-0)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* ── Header ── */}
      <div className="px-4 py-3.5 flex items-center justify-between shrink-0"
        style={{ borderBottom: '1px solid var(--border-0)' }}>
        <div>
          <div className="flex items-center gap-2">
            <div className="w-[28px] h-[28px] rounded-[8px] flex items-center justify-center"
              style={{ background: 'rgba(139,92,246,0.14)' }}>
              <Sparkles size={12} style={{ color: '#8B5CF6' }} />
            </div>
            <span style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 600, fontSize: '13px', color: 'var(--txt-0)' }}>
              AI Intelligence Feed
            </span>
          </div>
          <div className="flex items-center gap-2 mt-0.5 ml-9">
            <span className="live-dot" />
            <LiveCounter />
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-6 h-6 rounded-md flex items-center justify-center transition-colors"
          style={{ color: 'var(--txt-2)' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <X size={13} />
        </button>
      </div>

      {/* ── Summary strip ── */}
      <div className="px-4 py-2.5 flex items-center gap-2 shrink-0"
        style={{ borderBottom: '1px solid var(--border-0)' }}>
        {[
          { label: 'Breaches',    v: 2, color: 'var(--red)'    },
          { label: 'Patterns',   v: 3, color: 'var(--amber)'  },
          { label: 'Suggestions',v: 3, color: 'var(--violet)' },
          { label: 'Resolved',   v: 2, color: 'var(--teal)'   },
        ].map(s => (
          <div key={s.label} className="flex-1 text-center">
            <p style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '15px', color: s.color, lineHeight: 1 }}>{s.v}</p>
            <p style={{ fontSize: '9px', color: 'var(--txt-2)', marginTop: '2px' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── Scrolling feed ── */}
      <div className="flex-1 overflow-hidden relative">
        <div className="absolute top-0 left-0 right-0 h-6 pointer-events-none z-10"
          style={{ background: 'linear-gradient(to bottom, rgba(5,11,22,0.95), transparent)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-6 pointer-events-none z-10"
          style={{ background: 'linear-gradient(to top, rgba(5,11,22,0.95), transparent)' }} />
        <div className="feed-scroll px-4 pt-3 pb-3 space-y-2.5">
          {doubled.map((item, i) => (
            <InsightCard key={`${item.id}-${i}`} item={item} />
          ))}
        </div>
      </div>

      {/* ── Footer ── */}
      <div className="px-4 py-3 space-y-2 shrink-0" style={{ borderTop: '1px solid var(--border-0)' }}>
        <button
          onClick={onNewTicket}
          className="w-full py-2 rounded-[10px] flex items-center justify-center gap-2 transition-opacity hover:opacity-85"
          style={{ background: 'rgba(64,144,255,0.1)', border: '1px solid rgba(64,144,255,0.2)', fontSize: '12px', fontWeight: 600, color: 'var(--blue)' }}
        >
          <Plus size={13} strokeWidth={2.5} /> Create Ticket
        </button>
        <button
          className="w-full py-2 rounded-[10px] flex items-center justify-center gap-2 text-white transition-opacity hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.45), rgba(64,144,255,0.45))', border: '1px solid rgba(139,92,246,0.28)', fontSize: '12px', fontWeight: 600 }}
        >
          <Sparkles size={13} /> Ask HR AI
        </button>
      </div>
    </aside>
  );
}
