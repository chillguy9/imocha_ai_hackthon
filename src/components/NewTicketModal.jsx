import { useState, useEffect, useRef } from 'react';
import { X, Ticket, ChevronDown, AlertOctagon, AlertTriangle, Info, ArrowRight, Loader } from 'lucide-react';
import { useTickets } from '../context/TicketContext';

const CATEGORIES = [
  { value: 'Payroll',    label: 'Payroll & Compensation', icon: '💰', color: '#4090FF' },
  { value: 'Leave',      label: 'Leave & Attendance',     icon: '🗓',  color: '#00D4AA' },
  { value: 'Onboarding', label: 'Onboarding',             icon: '🚀', color: '#8B5CF6' },
  { value: 'Benefits',   label: 'Benefits',               icon: '🎁', color: '#FFB020' },
  { value: 'IT Access',  label: 'IT Access & Tools',      icon: '🔐', color: '#FF4B4B' },
];

const PRIORITIES = [
  { value: 'low',      label: 'Low',      desc: 'Non-urgent, informational',   color: '#4090FF',  Icon: Info          },
  { value: 'medium',   label: 'Medium',   desc: 'Standard SLA (24h)',          color: '#00D4AA',  Icon: Info          },
  { value: 'high',     label: 'High',     desc: 'Needs resolution within 8h',  color: '#FFB020',  Icon: AlertTriangle },
  { value: 'critical', label: 'Critical', desc: 'Immediate attention required', color: '#FF4B4B', Icon: AlertOctagon  },
];

const EMPTY = { title: '', category: '', priority: 'medium', description: '', reporter: '', affected: '' };

function Field({ label, required, error, children }) {
  return (
    <div>
      <label className="block text-[11px] font-semibold text-[#7B9ABF] uppercase tracking-wider mb-1.5">
        {label} {required && <span style={{ color: '#FF4B4B' }}>*</span>}
      </label>
      {children}
      {error && <p className="text-[#FF4B4B] text-[11px] mt-1">{error}</p>}
    </div>
  );
}

function Input({ value, onChange, placeholder, ...rest }) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-3.5 py-2.5 rounded-xl text-[13px] text-[#C4D9F7] placeholder-[#2E4560] transition-all outline-none"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(64,144,255,0.14)',
      }}
      onFocus={e => { e.target.style.borderColor = 'rgba(64,144,255,0.45)'; e.target.style.boxShadow = '0 0 0 3px rgba(64,144,255,0.07)'; }}
      onBlur={e  => { e.target.style.borderColor = 'rgba(64,144,255,0.14)'; e.target.style.boxShadow = 'none'; }}
      {...rest}
    />
  );
}

function CategorySelect({ value, onChange, error }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  const selected = CATEGORIES.find(c => c.value === value);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className="w-full px-3.5 py-2.5 rounded-xl text-[13px] flex items-center justify-between transition-all"
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: `1px solid ${error ? 'rgba(255,75,75,0.5)' : open ? 'rgba(64,144,255,0.45)' : 'rgba(64,144,255,0.14)'}`,
          color: selected ? '#C4D9F7' : '#2E4560',
          boxShadow: open ? '0 0 0 3px rgba(64,144,255,0.07)' : 'none',
        }}
      >
        {selected ? (
          <div className="flex items-center gap-2">
            <span>{selected.icon}</span>
            <span style={{ color: selected.color }}>{selected.label}</span>
          </div>
        ) : (
          <span>Select a category…</span>
        )}
        <ChevronDown size={14} style={{ color: '#3F5A7A', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
      </button>

      {open && (
        <div
          className="absolute left-0 right-0 top-full mt-1.5 rounded-xl overflow-hidden z-50"
          style={{ background: '#0D1B2E', border: '1px solid rgba(64,144,255,0.2)', boxShadow: '0 16px 48px rgba(0,0,0,0.6)' }}
        >
          {CATEGORIES.map(c => (
            <button
              key={c.value}
              type="button"
              onClick={() => { onChange(c.value); setOpen(false); }}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-left transition-colors"
              style={{
                background: value === c.value ? `${c.color}15` : 'transparent',
                color: value === c.value ? c.color : '#7B9ABF',
              }}
              onMouseEnter={e => e.currentTarget.style.background = `${c.color}10`}
              onMouseLeave={e => e.currentTarget.style.background = value === c.value ? `${c.color}15` : 'transparent'}
            >
              <span className="text-base">{c.icon}</span>
              <span className="font-medium">{c.label}</span>
              {value === c.value && <span className="ml-auto text-[10px]">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function PriorityPicker({ value, onChange }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {PRIORITIES.map(p => {
        const active = value === p.value;
        return (
          <button
            key={p.value}
            type="button"
            onClick={() => onChange(p.value)}
            className="relative p-2.5 rounded-xl text-center transition-all"
            style={{
              background: active ? `${p.color}18` : 'rgba(255,255,255,0.02)',
              border: `1px solid ${active ? p.color + '44' : 'rgba(64,144,255,0.1)'}`,
              transform: active ? 'scale(1.02)' : 'scale(1)',
            }}
          >
            <p.Icon size={14} style={{ color: p.color, margin: '0 auto 4px' }} />
            <p className="text-[11px] font-semibold" style={{ color: active ? p.color : '#5A7A9C' }}>
              {p.label}
            </p>
          </button>
        );
      })}
    </div>
  );
}

export default function NewTicketModal({ open, onClose }) {
  const { addTicket } = useTickets();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const h = (e) => { if (e.key === 'Escape') handleClose(); };
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, [open]);

  // Reset when reopened
  useEffect(() => {
    if (open) { setForm(EMPTY); setErrors({}); setSubmitting(false); setSubmitted(false); setTicketId(''); }
  }, [open]);

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.title.trim() || form.title.trim().length < 5) e.title = 'Title must be at least 5 characters';
    if (!form.category) e.category = 'Please select a category';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSubmitting(true);
    await new Promise(r => setTimeout(r, 900)); // simulate async

    const id = addTicket(form);
    setTicketId(id);
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => { setForm(EMPTY); setErrors({}); setSubmitted(false); setSubmitting(false); }, 300);
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[60]"
        style={{ background: 'rgba(2,7,18,0.78)', backdropFilter: 'blur(6px)' }}
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-[70] flex items-center justify-center p-4"
        style={{ pointerEvents: 'none' }}
      >
        <div
          className="w-full relative"
          style={{
            maxWidth: '540px',
            background: 'linear-gradient(160deg, #0D1B2E 0%, #091420 100%)',
            border: '1px solid rgba(64,144,255,0.18)',
            borderRadius: '20px',
            boxShadow: '0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(64,144,255,0.06)',
            pointerEvents: 'all',
            animation: 'modalIn 0.25s cubic-bezier(0.34,1.56,0.64,1) forwards',
          }}
        >
          <style>{`
            @keyframes modalIn {
              from { opacity: 0; transform: scale(0.94) translateY(-8px); }
              to   { opacity: 1; transform: scale(1)    translateY(0);     }
            }
            @keyframes checkIn {
              from { opacity: 0; transform: scale(0.6); }
              to   { opacity: 1; transform: scale(1); }
            }
          `}</style>

          {/* ─── Success state ───────────────────────────────── */}
          {submitted ? (
            <div className="p-10 flex flex-col items-center text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
                style={{ background: 'rgba(0,212,170,0.12)', border: '2px solid rgba(0,212,170,0.3)', animation: 'checkIn 0.4s ease' }}
              >
                <span style={{ fontSize: '28px' }}>✅</span>
              </div>
              <h2 className="font-display font-bold text-[22px] text-[#E2EEFF] mb-2">
                Ticket Created!
              </h2>
              <p className="text-[#5A7A9C] text-[14px] mb-1">
                Your ticket has been submitted and AI-classified
              </p>
              <div
                className="px-4 py-2 rounded-full font-display font-bold text-[15px] my-4"
                style={{ background: 'rgba(0,212,170,0.1)', color: '#00D4AA', border: '1px solid rgba(0,212,170,0.25)' }}
              >
                {ticketId}
              </div>
              <p className="text-[#3F5A7A] text-[12px] mb-7">
                Visible in SLA Tracker · SLA timer has started
              </p>
              <button
                onClick={handleClose}
                className="px-8 py-2.5 rounded-xl font-semibold text-[13px] text-white transition-opacity hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #4090FF, #00D4AA)' }}
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: '1px solid rgba(64,144,255,0.1)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(64,144,255,0.12)' }}>
                    <Ticket size={16} style={{ color: '#4090FF' }} />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-[16px] text-[#E2EEFF]">Create HR Ticket</h2>
                    <p className="text-[11px] text-[#3F5A7A]">AI will auto-classify and route this ticket</p>
                  </div>
                </div>
                <button
                  type="button" onClick={handleClose}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-[rgba(255,255,255,0.06)]"
                >
                  <X size={15} style={{ color: '#5A7A9C' }} />
                </button>
              </div>

              {/* Body */}
              <div className="px-6 py-5 space-y-5">
                {/* Title */}
                <Field label="Subject" required error={errors.title}>
                  <Input
                    value={form.title}
                    onChange={set('title')}
                    placeholder="e.g. Salary not updated for March cycle"
                    style={{ borderColor: errors.title ? 'rgba(255,75,75,0.5)' : undefined }}
                  />
                </Field>

                {/* Category + Priority */}
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Category" required error={errors.category}>
                    <CategorySelect value={form.category} onChange={v => setForm(f => ({ ...f, category: v }))} error={errors.category} />
                  </Field>
                  <Field label="Description (optional)">
                    <Input
                      value={form.description}
                      onChange={set('description')}
                      placeholder="Add more context…"
                    />
                  </Field>
                </div>

                {/* Priority */}
                <Field label="Priority">
                  <PriorityPicker value={form.priority} onChange={v => setForm(f => ({ ...f, priority: v }))} />
                </Field>

                {/* Reporter + Affected */}
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Reported By">
                    <Input value={form.reporter} onChange={set('reporter')} placeholder="Your name" />
                  </Field>
                  <Field label="Affected Employee">
                    <Input value={form.affected} onChange={set('affected')} placeholder="Employee name (if different)" />
                  </Field>
                </div>

                {/* AI preview strip */}
                {form.category && (
                  <div
                    className="flex items-start gap-2.5 p-3 rounded-xl text-[12px]"
                    style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.18)' }}
                  >
                    <span style={{ fontSize: '14px', marginTop: '1px' }}>🧠</span>
                    <p className="text-[#7B9ABF] leading-snug">
                      <span className="text-[#8B5CF6] font-semibold">AI will route this to:</span>
                      {' '}the {form.category} HR team and apply SLA rules for{' '}
                      <span style={{ color: PRIORITIES.find(p => p.value === form.priority)?.color }}>
                        {form.priority} priority
                      </span>.
                    </p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div
                className="flex items-center justify-between px-6 py-4"
                style={{ borderTop: '1px solid rgba(64,144,255,0.1)' }}
              >
                <button
                  type="button" onClick={handleClose}
                  className="px-5 py-2 rounded-xl text-[13px] font-medium text-[#5A7A9C] transition-colors hover:text-[#C4D9F7] hover:bg-[rgba(255,255,255,0.04)]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-[13px] font-semibold text-white transition-all hover:opacity-90 disabled:opacity-60"
                  style={{ background: 'linear-gradient(135deg, #4090FF, #00D4AA)', boxShadow: '0 4px 16px rgba(64,144,255,0.3)' }}
                >
                  {submitting ? (
                    <>
                      <Loader size={14} className="animate-spin" />
                      Submitting…
                    </>
                  ) : (
                    <>
                      <Ticket size={14} />
                      Submit Ticket
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
