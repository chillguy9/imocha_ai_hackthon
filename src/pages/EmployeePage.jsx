import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

/* ─── Mock Data ─────────────────────────────────────────────────────────────── */
const USER = { name: 'Alex Johnson', role: 'Senior Engineer', dept: 'Engineering', avatar: 'AJ' };

const INITIAL_TICKETS = [
  { id: 'HR-1041', title: 'Payroll discrepancy in November salary', category: 'Payroll',    status: 'ai-resolved',  date: 'Nov 12',  aiResolved: true  },
  { id: 'HR-1038', title: 'Request for 3 days leave in December',   category: 'Leave',      status: 'approved',     date: 'Nov 18',  aiResolved: false },
  { id: 'HR-1035', title: 'Health insurance card not received',      category: 'Benefits',   status: 'in-progress',  date: 'Dec 2',   aiResolved: false },
  { id: 'HR-1029', title: 'VPN access required for remote work',     category: 'IT Access',  status: 'pending',      date: 'Dec 8',   aiResolved: false },
];

const AI_KB = [
  { keywords: ['payroll','salary','pay','ctc','compensation'],
    answer: 'Salaries are credited on the last working day of each month. If you notice a discrepancy, it may be due to a tax adjustment or reimbursement hold. Your Form 16 reflects all deductions.', confidence: 94 },
  { keywords: ['leave','vacation','holiday','time off','pto'],
    answer: 'You have 8 days of paid leave remaining for 2025. Leave requests need 3 days advance notice. Sick leave is separate and does not require prior approval.', confidence: 91 },
  { keywords: ['insurance','health','medical','benefits','claim'],
    answer: 'Your health plan covers you and up to 2 dependents with an annual limit of ₹5 lakhs. Preventive care is fully covered. Submit claims via the Benefits portal within 30 days.', confidence: 88 },
  { keywords: ['vpn','access','laptop','software','it','password'],
    answer: 'IT access requests are provisioned within 1 business day for standard software. For VPN, raise a request with your manager\'s approval attached. Emergency access: contact IT helpdesk.', confidence: 92 },
  { keywords: ['onboard','joining','offer','letter','document'],
    answer: 'Your onboarding checklist includes: ID proof submission, bank account linking, and policy acknowledgement. All forms are available in the HR portal under Documents.', confidence: 85 },
  { keywords: ['policy','handbook','rule','hr','guideline'],
    answer: 'The latest Employee Handbook (v3.2, Jan 2025) is available in the Documents section. Key updates include the hybrid work policy and updated leave encashment rules.', confidence: 89 },
];

const CATEGORIES = [
  { id: 'Payroll',    label: 'Payroll & Salary',      icon: '💰', color: '#2563EB', bg: '#EFF6FF', border: '#BFDBFE' },
  { id: 'Leave',      label: 'Leave Request',          icon: '📅', color: '#059669', bg: '#ECFDF5', border: '#A7F3D0' },
  { id: 'Benefits',   label: 'Benefits & Insurance',   icon: '🏥', color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE' },
  { id: 'IT Access',  label: 'IT & Access',            icon: '💻', color: '#D97706', bg: '#FFFBEB', border: '#FDE68A' },
  { id: 'Onboarding', label: 'Onboarding Help',        icon: '👋', color: '#DB2777', bg: '#FDF2F8', border: '#FBCFE8' },
  { id: 'General',    label: 'HR Policy & General',    icon: '📋', color: '#0891B2', bg: '#ECFEFF', border: '#A5F3FC' },
];

const STATUS_CFG = {
  'ai-resolved':  { label: 'AI Resolved',   bg: '#ECFDF5', color: '#065F46', dot: '#10B981' },
  'approved':     { label: 'Approved',      bg: '#EFF6FF', color: '#1E40AF', dot: '#3B82F6' },
  'in-progress':  { label: 'In Progress',   bg: '#FFFBEB', color: '#92400E', dot: '#F59E0B' },
  'pending':      { label: 'Pending',       bg: '#F9FAFB', color: '#6B7280', dot: '#9CA3AF' },
};

let ticketCounter = 1041;

/* ─── Sub-components ─────────────────────────────────────────────────────────── */
function Header({ onLogout }) {
  return (
    <header
      className="sticky top-0 z-20 px-6 py-3.5 flex items-center justify-between"
      style={{
        background: 'rgba(255,255,255,0.88)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #E5E7EB',
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #2563EB, #3B82F6)' }}
        >
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
            <path d="M9 2L14.5 5.25V11.75L9 15L3.5 11.75V5.25L9 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="9" cy="8.5" r="2" fill="white" />
          </svg>
        </div>
        <span className="font-bold text-sm" style={{ color: '#111827', letterSpacing: '-0.01em' }}>iMocha</span>
        <div style={{ width: '1px', height: '16px', background: '#E5E7EB' }} />
        <span className="text-sm font-medium" style={{ color: '#6B7280' }}>Employee Portal</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <p className="text-xs font-semibold" style={{ color: '#374151' }}>{USER.name}</p>
          <p className="text-xs" style={{ color: '#9CA3AF' }}>{USER.dept}</p>
        </div>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
          style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}
        >
          {USER.avatar}
        </div>
        <button
          onClick={onLogout}
          className="text-xs font-medium px-3 py-1.5 rounded-lg transition-all"
          style={{ color: '#6B7280', border: '1px solid #E5E7EB' }}
          onMouseEnter={e => { e.currentTarget.style.background = '#F9FAFB'; e.currentTarget.style.color = '#374151'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6B7280'; }}
        >
          Sign out
        </button>
      </div>
    </header>
  );
}

function AIResolver({ onCreateTicket }) {
  const [query, setQuery]       = useState('');
  const [result, setResult]     = useState(null);
  const [searching, setSearching] = useState(false);

  function search(q) {
    if (!q.trim()) return;
    setSearching(true);
    setResult(null);
    setTimeout(() => {
      const lower = q.toLowerCase();
      const match = AI_KB.find(kb => kb.keywords.some(k => lower.includes(k)));
      setResult(match || { answer: null, confidence: 0 });
      setSearching(false);
    }, 900);
  }

  return (
    <div
      className="rounded-2xl px-6 py-5 mb-6"
      style={{ background: 'linear-gradient(135deg, #1E40AF 0%, #2563EB 60%, #3B82F6 100%)', boxShadow: '0 8px 32px rgba(37,99,235,0.22)' }}
    >
      <div className="flex items-center gap-2 mb-1">
        <span style={{ fontSize: '16px' }}>✦</span>
        <p className="text-sm font-semibold text-white">AI Quick Resolve</p>
        <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: 'rgba(255,255,255,0.15)', color: '#BFDBFE' }}>
          Powered by HR AI
        </span>
      </div>
      <p className="text-xs mb-4" style={{ color: '#BFDBFE' }}>
        Ask anything — AI resolves common queries instantly.
      </p>

      {/* Search bar */}
      <div className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && search(query)}
          placeholder="e.g. When is salary credited? How many leaves do I have?"
          className="flex-1 px-4 py-2.5 rounded-xl text-sm outline-none"
          style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: '#FFFFFF', caretColor: 'white' }}
          onFocus={e => e.target.style.background = 'rgba(255,255,255,0.18)'}
          onBlur={e => e.target.style.background = 'rgba(255,255,255,0.12)'}
        />
        <button
          onClick={() => search(query)}
          disabled={searching || !query.trim()}
          className="px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
          style={{ background: 'rgba(255,255,255,0.18)', color: 'white', border: '1px solid rgba(255,255,255,0.25)', minWidth: '80px' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.26)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
        >
          {searching ? '...' : 'Ask AI'}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="mt-4 rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.18)' }}>
          {result.answer ? (
            <>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span style={{ fontSize: '12px' }}>✅</span>
                  <span className="text-xs font-semibold text-white">AI Answer</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: 'rgba(16,185,129,0.25)', color: '#6EE7B7' }}>
                  {result.confidence}% confident
                </span>
              </div>
              <p className="text-sm leading-relaxed mb-3" style={{ color: '#DBEAFE' }}>{result.answer}</p>
              <div className="flex items-center gap-2">
                <span className="text-xs" style={{ color: '#93C5FD' }}>Still need help?</span>
                <button
                  onClick={() => onCreateTicket(query)}
                  className="text-xs font-semibold px-3 py-1 rounded-lg transition-all"
                  style={{ background: 'rgba(255,255,255,0.18)', color: 'white', border: '1px solid rgba(255,255,255,0.25)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.26)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
                >
                  Create Ticket →
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="text-sm mb-3" style={{ color: '#BFDBFE' }}>
                I couldn't find an instant answer for this. Let me route it to the HR team for you.
              </p>
              <button
                onClick={() => onCreateTicket(query)}
                className="text-xs font-semibold px-3 py-1 rounded-lg"
                style={{ background: 'rgba(255,255,255,0.18)', color: 'white', border: '1px solid rgba(255,255,255,0.25)' }}
              >
                Create HR Ticket →
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function CategoryGrid({ onSelect }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-semibold mb-3" style={{ color: '#9CA3AF', letterSpacing: '0.06em' }}>QUICK REQUESTS</p>
      <div className="grid grid-cols-3 gap-3">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className="flex flex-col items-center gap-2 py-4 px-3 rounded-xl text-center transition-all duration-150"
            style={{ background: cat.bg, border: `1px solid ${cat.border}` }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 4px 12px ${cat.color}22`; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <span style={{ fontSize: '22px', lineHeight: 1 }}>{cat.icon}</span>
            <span className="text-xs font-semibold leading-tight" style={{ color: cat.color }}>{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function TicketForm({ defaultCategory, defaultSubject, onSubmit, onCancel }) {
  const [subject,  setSubject]  = useState(defaultSubject || '');
  const [category, setCategory] = useState(defaultCategory || 'Payroll');
  const [desc,     setDesc]     = useState('');
  const [priority, setPriority] = useState('medium');
  const [errors,   setErrors]   = useState({});

  function validate() {
    const e = {};
    if (!subject.trim()) e.subject = 'Subject is required.';
    if (!desc.trim())    e.desc    = 'Please describe your issue.';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit({ subject, category, desc, priority });
  }

  const inputStyle = (err) => ({
    background: err ? '#FFF7F7' : '#F9FAFB',
    border: `1.5px solid ${err ? '#FCA5A5' : '#E5E7EB'}`,
    color: '#111827',
  });

  const focusStyle = (err) => ({
    borderColor: err ? '#F87171' : '#3B82F6',
    background: '#FFFFFF',
    boxShadow: `0 0 0 3px ${err ? 'rgba(239,68,68,0.1)' : 'rgba(59,130,246,0.1)'}`,
    outline: 'none',
  });

  const PRIORITIES = [
    { id: 'low',      label: 'Low',      color: '#059669' },
    { id: 'medium',   label: 'Medium',   color: '#D97706' },
    { id: 'high',     label: 'High',     color: '#DC2626' },
  ];

  return (
    <div
      className="rounded-2xl p-5 mb-6"
      style={{ background: '#FFFFFF', border: '1px solid #E5E7EB', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold" style={{ color: '#111827' }}>New HR Request</h3>
          <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>AI will attempt to resolve before assigning to HR</p>
        </div>
        <button onClick={onCancel} className="text-xs px-2.5 py-1 rounded-lg" style={{ color: '#6B7280', background: '#F3F4F6' }}>
          ✕ Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Subject */}
        <div>
          <label className="block text-xs font-semibold mb-1.5" style={{ color: '#374151' }}>Subject</label>
          <input
            type="text"
            value={subject}
            onChange={e => { setSubject(e.target.value); if(errors.subject) setErrors(p=>({...p,subject:''})); }}
            placeholder="Brief description of your issue"
            className="w-full px-3.5 py-2.5 rounded-xl text-sm"
            style={inputStyle(errors.subject)}
            onFocus={e => Object.assign(e.target.style, focusStyle(errors.subject))}
            onBlur={e => Object.assign(e.target.style, inputStyle(errors.subject))}
          />
          {errors.subject && <p className="mt-1 text-xs" style={{ color: '#EF4444' }}>{errors.subject}</p>}
        </div>

        {/* Category + Priority row */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: '#374151' }}>Category</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl text-sm"
              style={{ background: '#F9FAFB', border: '1.5px solid #E5E7EB', color: '#111827', outline: 'none' }}
              onFocus={e => { e.target.style.borderColor = '#3B82F6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)'; }}
              onBlur={e => { e.target.style.borderColor = '#E5E7EB'; e.target.style.boxShadow = 'none'; }}
            >
              {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: '#374151' }}>Priority</label>
            <div className="flex gap-1.5">
              {PRIORITIES.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPriority(p.id)}
                  className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all"
                  style={priority === p.id
                    ? { background: p.color, color: '#fff', border: `1.5px solid ${p.color}` }
                    : { background: '#F9FAFB', color: '#6B7280', border: '1.5px solid #E5E7EB' }
                  }
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold mb-1.5" style={{ color: '#374151' }}>Description</label>
          <textarea
            rows={3}
            value={desc}
            onChange={e => { setDesc(e.target.value); if(errors.desc) setErrors(p=>({...p,desc:''})); }}
            placeholder="Provide details so AI or HR can assist you faster..."
            className="w-full px-3.5 py-2.5 rounded-xl text-sm resize-none"
            style={inputStyle(errors.desc)}
            onFocus={e => Object.assign(e.target.style, focusStyle(errors.desc))}
            onBlur={e => Object.assign(e.target.style, inputStyle(errors.desc))}
          />
          {errors.desc && <p className="mt-1 text-xs" style={{ color: '#EF4444' }}>{errors.desc}</p>}
        </div>

        <button
          type="submit"
          className="w-full py-2.5 rounded-xl text-sm font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #2563EB, #3B82F6)', boxShadow: '0 4px 14px rgba(37,99,235,0.25)' }}
        >
          Submit Request
        </button>
      </form>
    </div>
  );
}

function TicketRow({ ticket }) {
  const cfg = STATUS_CFG[ticket.status] || STATUS_CFG.pending;
  const cat = CATEGORIES.find(c => c.id === ticket.category) || CATEGORIES[0];
  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all"
      style={{ border: '1px solid transparent' }}
      onMouseEnter={e => { e.currentTarget.style.background = '#F9FAFB'; e.currentTarget.style.borderColor = '#E5E7EB'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'transparent'; }}
    >
      <span style={{ fontSize: '16px', flexShrink: 0 }}>{cat.icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" style={{ color: '#111827' }}>{ticket.title}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs font-mono" style={{ color: '#9CA3AF' }}>{ticket.id}</span>
          <span className="text-xs" style={{ color: '#D1D5DB' }}>·</span>
          <span className="text-xs" style={{ color: '#9CA3AF' }}>{ticket.date}</span>
          {ticket.aiResolved && (
            <span className="text-xs px-1.5 py-0.5 rounded font-medium" style={{ background: '#ECFDF5', color: '#065F46' }}>✦ AI</span>
          )}
        </div>
      </div>
      <span
        className="text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 flex items-center gap-1.5"
        style={{ background: cfg.bg, color: cfg.color }}
      >
        <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: cfg.dot, display: 'inline-block', flexShrink: 0 }} />
        {cfg.label}
      </span>
    </div>
  );
}

/* ─── Main Page ──────────────────────────────────────────────────────────────── */
export default function EmployeePage() {
  const navigate = useNavigate();
  const [tickets,     setTickets]     = useState(INITIAL_TICKETS);
  const [showForm,    setShowForm]    = useState(false);
  const [formDefaults, setFormDefaults] = useState({});
  const [submitted,   setSubmitted]   = useState(null);

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const openCount     = tickets.filter(t => t.status === 'pending' || t.status === 'in-progress').length;
  const resolvedCount = tickets.filter(t => t.status === 'ai-resolved' || t.status === 'approved').length;

  function openForm(category = 'Payroll', subject = '') {
    setFormDefaults({ category, subject });
    setShowForm(true);
    setSubmitted(null);
    setTimeout(() => document.getElementById('ticket-form-anchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }

  function handleSubmit({ subject, category, desc, priority }) {
    const newTicket = {
      id:         `HR-${++ticketCounter}`,
      title:      subject,
      category,
      status:     'pending',
      date:       'Today',
      aiResolved: false,
      desc,
      priority,
    };
    setTickets(prev => [newTicket, ...prev]);
    setShowForm(false);
    setSubmitted(newTicket);
  }

  return (
    <div
      className="min-h-screen"
      style={{
        background: 'linear-gradient(160deg, #F8FAFF 0%, #EFF6FF 50%, #E0EFFE 100%)',
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      }}
    >
      {/* Dot grid */}
      <div className="fixed inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(37,99,235,0.04) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      <Header onLogout={() => navigate('/')} />

      <main className="relative max-w-3xl mx-auto px-4 py-8">

        {/* ── Welcome ── */}
        <div className="flex items-start justify-between mb-7">
          <div>
            <p className="text-xs font-medium mb-1" style={{ color: '#9CA3AF' }}>{today}</p>
            <h1 className="text-2xl font-bold" style={{ color: '#111827', letterSpacing: '-0.025em' }}>
              Good day, {USER.name.split(' ')[0]} 👋
            </h1>
            <p className="text-sm mt-1" style={{ color: '#6B7280' }}>How can HR help you today?</p>
          </div>
          <div className="hidden sm:flex gap-3">
            <div className="text-center px-4 py-2.5 rounded-xl" style={{ background: '#FFF', border: '1px solid #E5E7EB' }}>
              <p className="text-xl font-bold" style={{ color: '#2563EB', letterSpacing: '-0.02em' }}>{openCount}</p>
              <p className="text-xs" style={{ color: '#9CA3AF' }}>Open</p>
            </div>
            <div className="text-center px-4 py-2.5 rounded-xl" style={{ background: '#FFF', border: '1px solid #E5E7EB' }}>
              <p className="text-xl font-bold" style={{ color: '#059669', letterSpacing: '-0.02em' }}>{resolvedCount}</p>
              <p className="text-xs" style={{ color: '#9CA3AF' }}>Resolved</p>
            </div>
          </div>
        </div>

        {/* ── AI Resolver ── */}
        <AIResolver onCreateTicket={(q) => openForm('General', q)} />

        {/* ── Success toast ── */}
        {submitted && (
          <div
            className="flex items-start gap-3 rounded-xl px-4 py-3.5 mb-6"
            style={{ background: '#ECFDF5', border: '1px solid #A7F3D0' }}
          >
            <span className="text-lg" style={{ lineHeight: 1.3 }}>✅</span>
            <div className="flex-1">
              <p className="text-sm font-semibold" style={{ color: '#065F46' }}>Request submitted — {submitted.id}</p>
              <p className="text-xs mt-0.5" style={{ color: '#059669' }}>AI is analyzing your request. You'll be notified once it's assigned or resolved.</p>
            </div>
            <button onClick={() => setSubmitted(null)} className="text-xs" style={{ color: '#6EE7B7' }}>✕</button>
          </div>
        )}

        {/* ── Category grid ── */}
        <CategoryGrid onSelect={cat => openForm(cat)} />

        {/* ── Ticket form ── */}
        <div id="ticket-form-anchor" />
        {showForm && (
          <TicketForm
            defaultCategory={formDefaults.category}
            defaultSubject={formDefaults.subject}
            onSubmit={handleSubmit}
            onCancel={() => setShowForm(false)}
          />
        )}

        {/* ── My requests ── */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: '#FFFFFF', border: '1px solid #E5E7EB', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}
        >
          {/* Panel header */}
          <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid #F3F4F6' }}>
            <div>
              <h2 className="text-sm font-bold" style={{ color: '#111827' }}>My Requests</h2>
              <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>{tickets.length} total · {openCount} active</p>
            </div>
            {!showForm && (
              <button
                onClick={() => openForm()}
                className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl text-white transition-all"
                style={{ background: 'linear-gradient(135deg, #2563EB, #3B82F6)', boxShadow: '0 3px 10px rgba(37,99,235,0.25)' }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 5px 16px rgba(37,99,235,0.38)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = '0 3px 10px rgba(37,99,235,0.25)'}
              >
                + New Request
              </button>
            )}
          </div>

          {/* Ticket list */}
          <div className="divide-y" style={{ borderColor: '#F9FAFB' }}>
            {tickets.length === 0 ? (
              <div className="px-5 py-10 text-center">
                <p className="text-2xl mb-2">📭</p>
                <p className="text-sm font-medium" style={{ color: '#374151' }}>No requests yet</p>
                <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>Submit your first request above</p>
              </div>
            ) : (
              tickets.map(t => <TicketRow key={t.id} ticket={t} />)
            )}
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs mt-8" style={{ color: '#CBD5E1' }}>
          © 2025 iMocha · Enterprise HR Intelligence · AI resolves 94% of queries automatically
        </p>
      </main>
    </div>
  );
}
