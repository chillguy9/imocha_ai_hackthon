import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { Ticket, AlertTriangle, Clock, Zap, Activity, TrendingUp, TrendingDown } from 'lucide-react';
import { kpis } from '../data/mockData';
import { useTickets } from '../context/TicketContext';

const ICONS = { Ticket, AlertTriangle, Clock, Zap, Activity };

function Sparkline({ data, color, id }) {
  const chartData = data.map((v) => ({ v }));
  return (
    <ResponsiveContainer width="100%" height={44}>
      <AreaChart data={chartData} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id={`sg-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={color} stopOpacity={0.28} />
            <stop offset="100%" stopColor={color} stopOpacity={0}    />
          </linearGradient>
        </defs>
        <Area
          type="monotone" dataKey="v"
          stroke={color} strokeWidth={1.5}
          fill={`url(#sg-${id})`}
          dot={false}
          isAnimationActive animationDuration={1200}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function KPICard({ kpi, delay }) {
  const Icon = ICONS[kpi.iconName];
  const isGood = kpi.positiveDir === 'down' ? kpi.trendDir === 'down' : kpi.trendDir === 'up';
  const changeColor = isGood ? '#00D4AA' : '#FF4B4B';
  const TrendIcon = kpi.trendDir === 'up' ? TrendingUp : TrendingDown;

  return (
    <div
      className={`card overflow-hidden fade-up delay-${delay}`}
      style={{ padding: '18px 18px 14px', minHeight: '168px' }}
    >
      {/* Corner glow */}
      <div
        className="absolute -top-10 -right-10 w-36 h-36 rounded-full pointer-events-none"
        style={{ background: kpi.color, opacity: 0.055, filter: 'blur(36px)' }}
      />

      {/* Row 1: icon + trend pill */}
      <div className="flex items-center justify-between mb-3.5">
        <div
          className="w-[30px] h-[30px] rounded-[9px] flex items-center justify-center flex-shrink-0"
          style={{ background: kpi.bgColor }}
        >
          {Icon && <Icon size={14} style={{ color: kpi.color }} strokeWidth={2.2} />}
        </div>
        <div
          className="flex items-center gap-1 px-2 py-0.5 rounded-full"
          style={{
            background: isGood ? 'rgba(0,212,170,0.09)' : 'rgba(255,75,75,0.09)',
            border:     isGood ? '1px solid rgba(0,212,170,0.17)' : '1px solid rgba(255,75,75,0.17)',
            fontSize: '10.5px', fontWeight: 600, color: changeColor,
          }}
        >
          <TrendIcon size={10} strokeWidth={2.5} />
          <span>{kpi.change}</span>
        </div>
      </div>

      {/* Row 2: value */}
      <div className="flex items-end gap-1 mb-1">
        <span
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: '33px', fontWeight: 800,
            letterSpacing: '-0.03em', lineHeight: 1,
            color: '#EAF2FF',
          }}
        >
          {kpi.display}
        </span>
        {kpi.suffix && (
          <span
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: '14px', fontWeight: 600,
              color: 'var(--txt-2)', marginBottom: '2px',
            }}
          >
            {kpi.suffix}
          </span>
        )}
      </div>

      {/* Row 3: label + AI tag */}
      <div className="flex items-center gap-2 mb-3.5">
        <p style={{ fontSize: '11px', fontWeight: 500, color: 'var(--txt-2)' }}>{kpi.label}</p>
        {kpi.aiTag && (
          <span className="badge badge-ai" style={{ fontSize: '9.5px', padding: '1px 6px' }}>
            ✦ {kpi.aiTag}
          </span>
        )}
      </div>

      {/* Row 4: sparkline — bleed to edges */}
      <div style={{ margin: '0 -4px' }}>
        <Sparkline data={kpi.spark} color={kpi.color} id={kpi.id} />
      </div>
    </div>
  );
}

export default function KPISection() {
  const { activeCount } = useTickets();
  const liveKpis = kpis.map((kpi) =>
    kpi.id === 'active-tickets'
      ? { ...kpi, display: String(activeCount), spark: [...kpi.spark.slice(1), activeCount] }
      : kpi
  );

  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
      {liveKpis.map((kpi, i) => (
        <KPICard key={kpi.id} kpi={kpi} delay={i} />
      ))}
    </div>
  );
}
