import { useEffect, useState } from 'react';
import { CheckCircle, X } from 'lucide-react';
import { useTickets } from '../context/TicketContext';

export default function Toast() {
  const { toast, dismissToast } = useTickets();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (toast) {
      // small delay so CSS animation triggers
      requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
    }
  }, [toast]);

  if (!toast) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-[80] flex items-start gap-3 p-4 rounded-2xl"
      style={{
        background: 'linear-gradient(135deg, #0D1B2E, #091420)',
        border: '1px solid rgba(0,212,170,0.3)',
        boxShadow: '0 16px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,212,170,0.08)',
        maxWidth: '340px',
        minWidth: '280px',
        transform: visible ? 'translateX(0) scale(1)' : 'translateX(24px) scale(0.97)',
        opacity: visible ? 1 : 0,
        transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1), opacity 0.25s ease',
      }}
    >
      {/* Icon */}
      <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: 'rgba(0,212,170,0.12)' }}>
        <CheckCircle size={18} style={{ color: '#00D4AA' }} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-[13px] text-[#E2EEFF] mb-0.5">Ticket submitted successfully</p>
        <div className="flex items-center gap-2">
          <span
            className="font-display font-bold text-[12px] px-2 py-0.5 rounded"
            style={{ background: 'rgba(0,212,170,0.12)', color: '#00D4AA' }}
          >
            {toast.ticketId}
          </span>
          <span className="text-[11px] text-[#5A7A9C] truncate">{toast.title}</span>
        </div>
        <p className="text-[11px] text-[#3F5A7A] mt-1">
          AI-classified → {toast.category} · SLA timer started
        </p>

        {/* Progress bar */}
        <div className="mt-2.5 h-0.5 rounded-full overflow-hidden" style={{ background: 'rgba(0,212,170,0.12)' }}>
          <div
            className="h-full rounded-full"
            style={{
              background: '#00D4AA',
              animation: 'toastProgress 5s linear forwards',
            }}
          />
        </div>
      </div>

      {/* Close */}
      <button
        onClick={dismissToast}
        className="w-5 h-5 rounded flex items-center justify-center shrink-0 transition-colors hover:bg-[rgba(255,255,255,0.06)]"
      >
        <X size={12} style={{ color: '#3F5A7A' }} />
      </button>

      <style>{`
        @keyframes toastProgress {
          from { width: 100%; }
          to   { width: 0%; }
        }
      `}</style>
    </div>
  );
}
