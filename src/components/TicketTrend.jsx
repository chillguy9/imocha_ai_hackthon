import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import { TrendingDown } from 'lucide-react';
import { ticketTrend } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: 'rgba(8,18,32,0.97)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '10px',
        padding: '10px 14px',
        boxShadow: '0 12px 40px rgba(0,0,0,0.6)',
      }}
    >
      <p style={{ fontSize: '10.5px', color: 'var(--txt-2)', marginBottom: '8px', fontWeight: 600 }}>{label}</p>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '13px', color: '#EAF2FF' }}>{p.value}</span>
          <span style={{ fontSize: '11px', color: 'var(--txt-1)' }}>{p.name}</span>
        </div>
      ))}
    </div>
  );
};

const tickFormatter = (val, idx) => (idx % 4 === 0 ? val : '');

export default function TicketTrend() {
  const last = ticketTrend[ticketTrend.length - 1];
  const prev = ticketTrend[ticketTrend.length - 8];
  const delta = last.resolved - prev.resolved;

  return (
    <div className="card">
      {/* ── Header ── */}
      <div className="ch">
        <div className="ch-left">
          <div className="ch-bar" style={{ background: 'var(--blue)' }} />
          <div>
            <p className="ch-title">Ticket Volume — Last 30 Days</p>
            <p className="ch-sub">New intake vs. resolutions per day</p>
          </div>
        </div>
        <div
          className="flex items-center gap-1.5 px-3 py-1 rounded-full"
          style={{ background: 'rgba(0,212,170,0.08)', border: '1px solid rgba(0,212,170,0.15)', fontSize: '11px', fontWeight: 600, color: 'var(--teal)' }}
        >
          <TrendingDown size={11} strokeWidth={2.5} />
          Trend improving
        </div>
      </div>

      {/* ── Summary stats ── */}
      <div className="flex items-center gap-5 mb-5">
        <div>
          <span
            style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '24px', letterSpacing: '-0.03em', color: '#EAF2FF' }}
          >{last.total}</span>
          <span style={{ fontSize: '11px', color: 'var(--txt-2)', marginLeft: '6px' }}>new today</span>
        </div>
        <div style={{ width: '1px', height: '20px', background: 'var(--border-0)' }} />
        <div>
          <span
            style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '24px', letterSpacing: '-0.03em', color: 'var(--teal)' }}
          >{last.resolved}</span>
          <span style={{ fontSize: '11px', color: 'var(--txt-2)', marginLeft: '6px' }}>resolved</span>
        </div>
        <div style={{ width: '1px', height: '20px', background: 'var(--border-0)' }} />
        <div className="flex items-center gap-1.5" style={{ color: 'var(--teal)' }}>
          <TrendingDown size={13} />
          <span style={{ fontSize: '11.5px', fontWeight: 600 }}>+{delta} resolutions vs week ago</span>
        </div>
      </div>

      {/* ── Chart ── */}
      <ResponsiveContainer width="100%" height={190}>
        <AreaChart data={ticketTrend} margin={{ top: 5, right: 4, left: -24, bottom: 0 }}>
          <defs>
            <linearGradient id="gTotal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#4090FF" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#4090FF" stopOpacity={0}    />
            </linearGradient>
            <linearGradient id="gResolved" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#00D4AA" stopOpacity={0.18} />
              <stop offset="100%" stopColor="#00D4AA" stopOpacity={0}    />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="date" tickFormatter={tickFormatter}
            stroke="transparent" tickLine={false}
            tick={{ fill: 'var(--txt-2)', fontSize: 10, fontFamily: 'Plus Jakarta Sans' }}
          />
          <YAxis
            stroke="transparent" tickLine={false} axisLine={false}
            tick={{ fill: 'var(--txt-2)', fontSize: 10, fontFamily: 'Plus Jakarta Sans' }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.07)', strokeWidth: 1 }} />

          <Area type="monotone" dataKey="total"    name="New Tickets"
            stroke="#4090FF" strokeWidth={1.8} fill="url(#gTotal)"
            dot={false} activeDot={{ r: 3.5, fill: '#4090FF', strokeWidth: 0 }} />
          <Area type="monotone" dataKey="resolved" name="Resolved"
            stroke="#00D4AA" strokeWidth={1.8} fill="url(#gResolved)"
            dot={false} activeDot={{ r: 3.5, fill: '#00D4AA', strokeWidth: 0 }} />
        </AreaChart>
      </ResponsiveContainer>

      {/* ── Legend ── */}
      <div className="flex items-center gap-5 mt-3 pt-3" style={{ borderTop: '1px solid var(--border-0)' }}>
        {[{ color: '#4090FF', label: 'New Tickets' }, { color: '#00D4AA', label: 'Resolved' }].map(l => (
          <div key={l.label} className="flex items-center gap-1.5">
            <div className="w-2.5 h-0.5 rounded-full" style={{ background: l.color }} />
            <span style={{ fontSize: '11px', color: 'var(--txt-1)' }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
