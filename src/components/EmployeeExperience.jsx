import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Minus, MessageCircle, Globe, Mail } from 'lucide-react';
import { channels, sentiment, selfService, topQuestions } from '../data/mockData';

/* ─── Channel Usage ───────────────────────────────────────────────────────────── */
const CHANNEL_ICONS = { 'Self-Service Portal': Globe, Email: Mail, Chat: MessageCircle };

const ChTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div style={{ background: 'rgba(8,18,32,0.97)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '10px 14px', boxShadow: '0 12px 40px rgba(0,0,0,0.6)' }}>
      <p style={{ fontWeight: 600, fontSize: '12px', color: d.color }}>{d.name}</p>
      <p style={{ fontSize: '11px', color: 'var(--txt-1)' }}>{d.value}% of interactions</p>
    </div>
  );
};

function ChannelUsage() {
  return (
    <div className="card flex-1">
      <div className="ch-left mb-4">
        <div className="ch-bar" style={{ background: 'var(--blue)' }} />
        <div>
          <p className="ch-title">Channel Usage</p>
          <p className="ch-sub">How employees reach HR</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div style={{ width: 100, height: 100, flexShrink: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={channels} cx="50%" cy="50%" innerRadius={28} outerRadius={46} paddingAngle={3} dataKey="value" stroke="none">
                {channels.map(c => <Cell key={c.name} fill={c.color} />)}
              </Pie>
              <Tooltip content={<ChTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-col gap-2.5">
          {channels.map(c => {
            const Icon = CHANNEL_ICONS[c.name] || Globe;
            return (
              <div key={c.name} className="flex items-center gap-2">
                <div className="w-[26px] h-[26px] rounded-[7px] flex items-center justify-center" style={{ background: `${c.color}14` }}>
                  <Icon size={12} style={{ color: c.color }} />
                </div>
                <div>
                  <p style={{ fontSize: '10.5px', color: 'var(--txt-1)', fontWeight: 500 }}>{c.name}</p>
                  <p style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '14px', color: c.color, lineHeight: 1.1 }}>{c.value}%</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─── Self-service gauge ──────────────────────────────────────────────────────── */
function SelfServiceGauge() {
  const { rate, target, lastWeek } = selfService;
  const r = 50;
  const circ = Math.PI * r;
  const progress = (rate / 100) * circ;

  return (
    <div className="card flex-1">
      <div className="ch-left mb-4">
        <div className="ch-bar" style={{ background: 'var(--teal)' }} />
        <div>
          <p className="ch-title">Self-Service Success</p>
          <p className="ch-sub">Resolved without HR involvement</p>
        </div>
      </div>
      <div className="flex flex-col items-center">
        <svg width="136" height="76" viewBox="0 0 136 76">
          <path d="M 12 68 A 54 54 0 0 1 124 68" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="9" strokeLinecap="round" />
          <path d="M 12 68 A 54 54 0 0 1 124 68" fill="none" stroke="rgba(0,212,170,0.12)" strokeWidth="9"
            strokeDasharray={`${(target / 100) * circ} ${circ}`} strokeLinecap="round" />
          <path d="M 12 68 A 54 54 0 0 1 124 68" fill="none" stroke="url(#gaugeGrad)" strokeWidth="9"
            strokeDasharray={`${progress} ${circ}`} strokeLinecap="round" />
          <defs>
            <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop stopColor="#4090FF" /><stop offset="1" stopColor="#00D4AA" />
            </linearGradient>
          </defs>
          <text x="68" y="60" textAnchor="middle" fontSize="20" fontFamily="Outfit" fontWeight="800" fill="#EAF2FF">{rate}%</text>
        </svg>
        <div className="flex items-center gap-4 mt-2">
          <div className="text-center">
            <p style={{ fontSize: '10px', color: 'var(--txt-2)' }}>Target</p>
            <p style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '13px', color: 'var(--teal)' }}>{target}%</p>
          </div>
          <div style={{ width: '1px', height: '20px', background: 'var(--border-0)' }} />
          <div className="text-center">
            <p style={{ fontSize: '10px', color: 'var(--txt-2)' }}>vs Last Week</p>
            <p style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '13px', color: 'var(--teal)' }}>+{rate - lastWeek}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Sentiment ───────────────────────────────────────────────────────────────── */
function SentimentPanel() {
  const { positive, neutral, frustrated, changeVsLast } = sentiment;
  const bars = [
    { label: 'Positive',   emoji: '😊', value: positive,   color: 'var(--teal)'  },
    { label: 'Neutral',    emoji: '😐', value: neutral,    color: 'var(--blue)'  },
    { label: 'Frustrated', emoji: '😤', value: frustrated, color: 'var(--red)'   },
  ];

  return (
    <div className="card flex-1">
      <div className="flex items-start justify-between mb-4">
        <div className="ch-left">
          <div className="ch-bar" style={{ background: 'var(--teal)' }} />
          <div>
            <p className="ch-title">Employee Sentiment</p>
            <p className="ch-sub">+{changeVsLast}% vs last month</p>
          </div>
        </div>
        <span className="badge badge-success">↑ Improving</span>
      </div>

      <div className="space-y-4">
        {bars.map(b => (
          <div key={b.label}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                <span style={{ fontSize: '15px' }}>{b.emoji}</span>
                <span style={{ fontSize: '11.5px', color: 'var(--txt-1)', fontWeight: 500 }}>{b.label}</span>
              </div>
              <span style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '14px', color: b.color }}>{b.value}%</span>
            </div>
            <div className="h-[6px] rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
              <div className="h-full rounded-full" style={{ width: `${b.value}%`, background: b.color, transition: 'width 1.2s ease' }} />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1.5 mt-4 pt-3" style={{ borderTop: '1px solid var(--border-0)', color: 'var(--teal)', fontSize: '11px', fontWeight: 500 }}>
        <TrendingUp size={12} /><span>Frustration down 8 pts YoY</span>
      </div>
    </div>
  );
}

/* ─── Top questions ───────────────────────────────────────────────────────────── */
const TREND_CFG = {
  up:     { Icon: TrendingUp,   color: 'var(--red)'   },
  down:   { Icon: TrendingDown, color: 'var(--teal)'  },
  stable: { Icon: Minus,        color: 'var(--txt-2)' },
};
const CAT_COLORS = { Payroll: '#4090FF', Leave: '#00D4AA', Benefits: '#FFB020', General: '#8B5CF6' };

function TopQuestionsPanel() {
  return (
    <div className="card flex-[1.35]">
      <div className="flex items-start justify-between mb-4">
        <div className="ch-left">
          <div className="ch-bar" style={{ background: 'var(--violet)' }} />
          <div>
            <p className="ch-title">Most Asked Questions</p>
            <p className="ch-sub">Auto-classified from all channels</p>
          </div>
        </div>
        <span className="badge badge-ai">✦ AI-Learned</span>
      </div>

      <div className="space-y-1">
        {topQuestions.map((item, i) => {
          const tc = TREND_CFG[item.trend];
          const catColor = CAT_COLORS[item.cat] || 'var(--txt-1)';
          return (
            <div
              key={i}
              className="flex items-center gap-2.5 px-2.5 py-2 rounded-[8px] transition-colors cursor-default"
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.025)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <span style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '17px', color: 'rgba(255,255,255,0.06)', width: '18px', flexShrink: 0 }}>
                {i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p style={{ fontSize: '12px', color: 'var(--txt-0)', fontWeight: 500, marginBottom: '2px' }} className="truncate">{item.q}</p>
                <span style={{ fontSize: '9.5px', fontWeight: 600, color: catColor, background: `${catColor}14`, padding: '1px 6px', borderRadius: '4px' }}>
                  {item.cat}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '13px', color: 'var(--txt-0)' }}>{item.count}</span>
                <tc.Icon size={11} style={{ color: tc.color }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Section ─────────────────────────────────────────────────────────────────── */
export default function EmployeeExperience() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <div style={{ width: '3px', height: '18px', borderRadius: '99px', background: 'linear-gradient(180deg,var(--blue),var(--teal))', flexShrink: 0 }} />
        <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '15px', color: 'var(--txt-0)', letterSpacing: '-0.01em' }}>
          Employee Experience Intelligence
        </h2>
        <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, rgba(64,144,255,0.12), transparent)' }} />
        <span className="badge badge-ai">✦ AI-Powered</span>
      </div>
      <div className="flex gap-4">
        <ChannelUsage />
        <SelfServiceGauge />
        <SentimentPanel />
        <TopQuestionsPanel />
      </div>
    </div>
  );
}
