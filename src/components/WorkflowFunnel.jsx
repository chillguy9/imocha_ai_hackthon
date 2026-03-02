import { Sparkles } from 'lucide-react';
import { workflowStages } from '../data/mockData';

function Arrow({ pct, color }) {
  return (
    <div className="flex flex-col items-center justify-center gap-0.5 shrink-0 pt-3">
      <svg width="28" height="16" viewBox="0 0 28 16" fill="none">
        <defs>
          <linearGradient id={`ag-${String(pct).replace('%','')}`} x1="0" y1="0" x2="1" y2="0">
            <stop stopColor={color} stopOpacity="0.3" />
            <stop offset="1" stopColor={color} stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <path
          d="M0 8 L19 8 M13 3 L24 8 L13 13"
          stroke={`url(#ag-${String(pct).replace('%','')})`}
          strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
        />
      </svg>
      <span style={{ fontSize: '9px', fontWeight: 700, color: `${color}bb`, fontFamily: 'Outfit' }}>
        {pct}
      </span>
    </div>
  );
}

function StageBox({ stage }) {
  return (
    <div className="funnel-bar flex flex-col items-center text-center flex-1 min-w-0">
      <div
        className="w-full rounded-[10px] flex flex-col items-center gap-1"
        style={{ background: `${stage.color}0E`, border: `1px solid ${stage.color}26`, padding: '10px 8px' }}
      >
        <span style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '22px', letterSpacing: '-0.03em', lineHeight: 1, color: stage.color }}>
          {stage.count.toLocaleString()}
        </span>
        <span style={{ fontSize: '9.5px', fontWeight: 600, color: 'var(--txt-1)' }}>{stage.name}</span>
        {stage.name === 'AI Classified' && (
          <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded mt-0.5"
            style={{ background: 'rgba(139,92,246,0.14)', color: '#8B5CF6', fontSize: '9px', fontWeight: 600 }}>
            <Sparkles size={8} /><span>Auto</span>
          </div>
        )}
      </div>
      <div className="w-full mt-2 px-0.5">
        <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)' }}>
          <div className="h-full rounded-full"
            style={{ width: `${stage.pct}%`, background: `linear-gradient(90deg,${stage.color}55,${stage.color})`, transition: 'width 1.4s ease' }} />
        </div>
        <p style={{ fontSize: '9px', color: 'var(--txt-2)', marginTop: '3px' }}>{stage.pct}%</p>
      </div>
    </div>
  );
}

export default function WorkflowFunnel() {
  return (
    <div className="card">
      <div className="ch">
        <div className="ch-left">
          <div className="ch-bar" style={{ background: 'var(--blue)' }} />
          <div>
            <p className="ch-title">AI Workflow Funnel</p>
            <p className="ch-sub">End-to-end ticket journey with AI classification</p>
          </div>
        </div>
        <span className="badge badge-ai">✦ AI-Assisted</span>
      </div>

      <div className="flex items-start gap-1">
        {workflowStages.map((stage, i) => (
          <div key={stage.name} className="contents">
            <StageBox stage={stage} />
            {i < workflowStages.length - 1 && (
              <Arrow pct={workflowStages[i + 1].dropLabel} color={workflowStages[i + 1].color} />
            )}
          </div>
        ))}
      </div>

      <div className="flex items-start gap-2.5 mt-5 p-3 rounded-xl"
        style={{ background: 'rgba(0,212,170,0.05)', border: '1px solid rgba(0,212,170,0.12)' }}>
        <Sparkles size={12} style={{ color: 'var(--teal)', flexShrink: 0, marginTop: '1px' }} />
        <p style={{ fontSize: '11.5px', color: 'var(--txt-1)', lineHeight: 1.5 }}>
          <span style={{ color: 'var(--teal)', fontWeight: 600 }}>98% of tickets auto-classified</span>
          {' '}— saving ~4.8 manual triage hours per day.{' '}
          <span style={{ color: 'var(--amber)', fontWeight: 600 }}>61.8% end-to-end resolution rate.</span>
        </p>
      </div>
    </div>
  );
}
