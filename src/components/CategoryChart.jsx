import { useState } from 'react';
import { BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { categories } from '../data/mockData';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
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
      <div className="flex items-center gap-1.5 mb-1">
        <span>{d.icon}</span>
        <span style={{ fontWeight: 600, fontSize: '12.5px', color: d.color }}>{d.name}</span>
      </div>
      <p style={{ fontSize: '11px', color: 'var(--txt-1)' }}>{d.value} tickets · {d.pct}% of total</p>
    </div>
  );
};

export default function CategoryChart() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const total = categories.reduce((s, c) => s + c.value, 0);

  return (
    <div className="card">
      {/* ── Header ── */}
      <div className="ch">
        <div className="ch-left">
          <div className="ch-bar" style={{ background: 'var(--teal)' }} />
          <div>
            <p className="ch-title">Ticket Category Distribution</p>
            <p className="ch-sub">{total} active tickets · broken down by HR domain</p>
          </div>
        </div>
      </div>

      {/* ── Horizontal bar chart ── */}
      <ResponsiveContainer width="100%" height={155}>
        <BarChart
          data={categories}
          layout="vertical"
          margin={{ top: 0, right: 8, left: 0, bottom: 0 }}
          barSize={9}
        >
          <XAxis type="number" hide />
          <YAxis
            type="category" dataKey="name" width={148}
            tick={{ fill: 'var(--txt-1)', fontSize: 11, fontFamily: 'Plus Jakarta Sans' }}
            tickLine={false} axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={false} />
          <Bar dataKey="value" radius={[0, 5, 5, 0]}
            onMouseEnter={(_, i) => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {categories.map((c, i) => (
              <Cell
                key={c.name}
                fill={c.color}
                fillOpacity={hoveredIdx === null || hoveredIdx === i ? 1 : 0.35}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* ── Divider ── */}
      <div style={{ height: '1px', background: 'var(--border-0)', margin: '14px 0' }} />

      {/* ── Legend pills ── */}
      <div className="flex flex-wrap gap-2">
        {categories.map((c, i) => (
          <div
            key={c.name}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full cursor-default transition-all"
            style={{
              background: hoveredIdx === i ? `${c.color}1A` : 'rgba(255,255,255,0.03)',
              border: `1px solid ${hoveredIdx === i ? c.color + '40' : 'var(--border-0)'}`,
              fontSize: '11px', fontWeight: 500,
              color: hoveredIdx === i ? c.color : 'var(--txt-1)',
            }}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <span>{c.icon}</span>
            <span>{c.name}</span>
            <span
              style={{
                fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '11.5px', marginLeft: '2px',
                color: hoveredIdx === i ? c.color : 'var(--txt-0)',
              }}
            >
              {c.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
