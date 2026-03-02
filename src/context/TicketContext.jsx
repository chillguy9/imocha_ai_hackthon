import { createContext, useContext, useState, useCallback } from 'react';
import { slaTickets } from '../data/mockData';

const TicketContext = createContext(null);

const PRIORITY_MAP = {
  low:      'normal',
  medium:   'normal',
  high:     'warning',
  critical: 'critical',
};

const SLA_TIME_MAP = {
  low:      '47h 00m',
  medium:   '23h 00m',
  high:     '7h 00m',
  critical: '3h 00m',
};

let ticketCounter = 2860;

export function TicketProvider({ children }) {
  const [tickets, setTickets]         = useState(slaTickets);
  const [activeCount, setActiveCount] = useState(247);
  const [toast, setToast]             = useState(null);
  const [newTicketIds, setNewTicketIds] = useState(new Set());

  const addTicket = useCallback((formData) => {
    const id = `HR-${++ticketCounter}`;
    const newTicket = {
      id,
      title:    formData.title,
      category: formData.category,
      priority: PRIORITY_MAP[formData.priority] ?? 'normal',
      timeLeft: SLA_TIME_MAP[formData.priority] ?? '24h 00m',
      slaUsed:  0,
      assignee: formData.reporter?.trim() || 'Unassigned',
      age:      'Just now',
      isNew:    true,
    };

    setTickets(prev => [newTicket, ...prev]);
    setActiveCount(prev => prev + 1);
    setNewTicketIds(prev => new Set([...prev, id]));

    setToast({ id: Date.now(), ticketId: id, title: formData.title, category: formData.category });
    setTimeout(() => setToast(null), 5000);

    return id;
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  return (
    <TicketContext.Provider value={{ tickets, activeCount, addTicket, toast, dismissToast, newTicketIds }}>
      {children}
    </TicketContext.Provider>
  );
}

export const useTickets = () => {
  const ctx = useContext(TicketContext);
  if (!ctx) throw new Error('useTickets must be used within <TicketProvider>');
  return ctx;
};
