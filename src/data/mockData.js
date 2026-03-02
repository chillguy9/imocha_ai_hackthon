// ─── Deterministic pseudo-random (consistent across renders) ──────────────────
const pr = (seed) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

// ─── 30-day ticket trend ───────────────────────────────────────────────────────
export const ticketTrend = Array.from({ length: 30 }, (_, i) => {
  const d = new Date('2026-01-23');
  d.setDate(d.getDate() + i);
  const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const base = 185 + Math.sin(i * 0.35) * 28;
  const noise = (pr(i) - 0.5) * 32;
  const total = Math.max(110, Math.round(base + noise));
  const resolved = Math.max(70, Math.round(total * (0.58 + pr(i + 100) * 0.18)));
  return { date: label, total, resolved };
});

// ─── KPI cards ────────────────────────────────────────────────────────────────
export const kpis = [
  {
    id: 'active-tickets',
    label: 'Active HR Tickets',
    value: 247,
    display: '247',
    change: '+12',
    changeSuffix: ' this week',
    trendDir: 'up',
    positiveDir: 'down',   // lower is better
    color: '#4090FF',
    bgColor: 'rgba(64,144,255,0.1)',
    iconName: 'Ticket',
    spark: [158, 174, 198, 218, 209, 232, 247],
  },
  {
    id: 'sla-risk',
    label: 'SLA Risk Alerts',
    value: 18,
    display: '18',
    change: '−5',
    changeSuffix: ' vs last week',
    trendDir: 'down',
    positiveDir: 'down',
    color: '#FFB020',
    bgColor: 'rgba(255,176,32,0.1)',
    iconName: 'AlertTriangle',
    spark: [26, 29, 24, 21, 23, 21, 18],
    aiTag: 'AI Predicted',
  },
  {
    id: 'resolution-time',
    label: 'Avg Resolution Time',
    value: '4.2h',
    display: '4.2',
    suffix: 'h',
    change: '−0.8h',
    changeSuffix: ' improvement',
    trendDir: 'down',
    positiveDir: 'down',
    color: '#00D4AA',
    bgColor: 'rgba(0,212,170,0.1)',
    iconName: 'Clock',
    spark: [6.4, 5.9, 5.6, 5.2, 4.9, 4.6, 4.2],
  },
  {
    id: 'deflection-rate',
    label: 'Ticket Deflection Rate',
    value: 68,
    display: '68',
    suffix: '%',
    change: '+8%',
    changeSuffix: ' improvement',
    trendDir: 'up',
    positiveDir: 'up',
    color: '#8B5CF6',
    bgColor: 'rgba(139,92,246,0.1)',
    iconName: 'Zap',
    spark: [51, 54, 57, 60, 62, 65, 68],
    aiTag: 'Auto-resolved',
  },
  {
    id: 'op-load',
    label: 'HR Operational Load',
    value: 6.4,
    display: '6.4',
    suffix: '/10',
    change: '−0.3',
    changeSuffix: ' pts this month',
    trendDir: 'down',
    positiveDir: 'down',
    color: '#FF4B4B',
    bgColor: 'rgba(255,75,75,0.1)',
    iconName: 'Activity',
    spark: [7.9, 7.6, 7.3, 7.0, 6.8, 6.6, 6.4],
    aiTag: 'AI Score',
  },
];

// ─── Category distribution ─────────────────────────────────────────────────────
export const categories = [
  { name: 'Payroll & Compensation', value: 82, color: '#4090FF',  icon: '💰', pct: 33 },
  { name: 'Leave & Attendance',     value: 67, color: '#00D4AA',  icon: '🗓',  pct: 27 },
  { name: 'Onboarding',             value: 54, color: '#8B5CF6',  icon: '🚀', pct: 22 },
  { name: 'Benefits',               value: 28, color: '#FFB020',  icon: '🎁', pct: 11 },
  { name: 'IT Access & Tools',      value: 16, color: '#FF4B4B',  icon: '🔐', pct: 6  },
];

// ─── Root cause insights ───────────────────────────────────────────────────────
export const rootCauses = [
  {
    id: 1,
    insight: '38% of all queries stem from onboarding documentation gaps',
    category: 'Onboarding',
    confidence: 92,
    impact: 'high',
    tickets: 54,
    suggestion: 'Deploy self-service onboarding knowledge portal',
    color: '#8B5CF6',
    bgColor: 'rgba(139,92,246,0.08)',
  },
  {
    id: 2,
    insight: 'Repeated payroll access confusion detected among new joiners (< 90 days)',
    category: 'Payroll',
    confidence: 87,
    impact: 'high',
    tickets: 38,
    suggestion: 'Automate payslip access provisioning on Day-1',
    color: '#4090FF',
    bgColor: 'rgba(64,144,255,0.08)',
  },
  {
    id: 3,
    insight: 'Leave policy queries spike 340% every quarter-end (pattern confirmed)',
    category: 'Leave',
    confidence: 95,
    impact: 'medium',
    tickets: 31,
    suggestion: 'Create contextual chatbot for leave policy FAQs',
    color: '#00D4AA',
    bgColor: 'rgba(0,212,170,0.08)',
  },
  {
    id: 4,
    insight: 'Benefits enrollment deadline reminders absent — confusion detected',
    category: 'Benefits',
    confidence: 78,
    impact: 'medium',
    tickets: 19,
    suggestion: 'Automate 30 / 14 / 7-day enrollment reminder sequences',
    color: '#FFB020',
    bgColor: 'rgba(255,176,32,0.08)',
  },
];

// ─── SLA at-risk tickets ───────────────────────────────────────────────────────
export const slaTickets = [
  { id: 'HR-2847', title: 'Salary revision not reflected in portal', category: 'Payroll',    priority: 'critical', timeLeft: '43 min', slaUsed: 96, assignee: 'Priya M.',    age: '4d 19h' },
  { id: 'HR-2851', title: 'New joiner system access still pending',  category: 'IT Access',   priority: 'critical', timeLeft: '1h 12m', slaUsed: 88, assignee: 'Rahul K.',    age: '2d 23h' },
  { id: 'HR-2839', title: 'Medical claim reimbursement review',       category: 'Benefits',    priority: 'warning',  timeLeft: '3h 45m', slaUsed: 72, assignee: 'Anita S.',    age: '3d 15h' },
  { id: 'HR-2856', title: 'WFH policy interpretation query',          category: 'Leave',       priority: 'warning',  timeLeft: '5h 20m', slaUsed: 61, assignee: 'Unassigned',  age: '1d 18h' },
  { id: 'HR-2831', title: 'Offer letter not received by candidate',   category: 'Onboarding',  priority: 'normal',   timeLeft: '11h 30m',slaUsed: 38, assignee: 'Deepa R.',    age: '5h 42m' },
  { id: 'HR-2858', title: 'PF account transfer request follow-up',    category: 'Payroll',     priority: 'normal',   timeLeft: '18h 00m',slaUsed: 22, assignee: 'Suresh N.',   age: '2h 15m' },
];

// ─── Workflow funnel ───────────────────────────────────────────────────────────
export const workflowStages = [
  { name: 'New',           count: 400, color: '#4090FF',  pct: 100,  dropLabel: null },
  { name: 'AI Classified', count: 392, color: '#8B5CF6',  pct: 98.0, dropLabel: '98%' },
  { name: 'Assigned',      count: 318, color: '#00D4AA',  pct: 80.5, dropLabel: '81%' },
  { name: 'In Progress',   count: 274, color: '#FFB020',  pct: 68.5, dropLabel: '69%' },
  { name: 'Resolved',      count: 247, color: '#00D4AA',  pct: 61.8, dropLabel: '62%' },
];

// ─── Automation opportunities ──────────────────────────────────────────────────
export const automationOps = [
  {
    id: 1,
    icon: '💳',
    title: 'Self-Service Payslip Module',
    desc: 'Allow employees to download payslips directly without raising a ticket',
    potential: 82,
    reduction: '38% fewer payroll tickets',
    status: 'ready',
    statusLabel: 'Ready to Deploy',
    category: 'Payroll',
    color: '#4090FF',
  },
  {
    id: 2,
    icon: '✉️',
    title: 'Onboarding Email Sequence',
    desc: 'Automate 5-step onboarding communication with documentation links',
    potential: 74,
    reduction: '61% fewer onboarding queries',
    status: 'ready',
    statusLabel: 'Ready to Deploy',
    category: 'Onboarding',
    color: '#8B5CF6',
  },
  {
    id: 3,
    icon: '🤖',
    title: 'Leave Policy FAQ Chatbot',
    desc: 'Deploy conversational AI to handle leave balance and policy questions',
    potential: 68,
    reduction: '52% fewer leave tickets',
    status: 'review',
    statusLabel: 'In Review',
    category: 'Leave',
    color: '#00D4AA',
  },
  {
    id: 4,
    icon: '🔔',
    title: 'Benefits Enrollment Reminders',
    desc: 'Send automated alerts 30, 14, and 7 days before enrollment deadlines',
    potential: 55,
    reduction: '44% fewer benefits queries',
    status: 'planned',
    statusLabel: 'Planned',
    category: 'Benefits',
    color: '#FFB020',
  },
];

// ─── Channel usage ─────────────────────────────────────────────────────────────
export const channels = [
  { name: 'Self-Service Portal', value: 45, color: '#4090FF' },
  { name: 'Email',               value: 32, color: '#8B5CF6' },
  { name: 'Chat',                value: 23, color: '#00D4AA' },
];

// ─── Top questions ─────────────────────────────────────────────────────────────
export const topQuestions = [
  { q: 'How do I download my payslip?',            count: 94, trend: 'down',   cat: 'Payroll'  },
  { q: 'What is the WFH / hybrid work policy?',    count: 78, trend: 'up',     cat: 'Leave'    },
  { q: 'How to apply for compensatory leave?',     count: 65, trend: 'stable', cat: 'Leave'    },
  { q: 'When is the next performance appraisal?',  count: 52, trend: 'up',     cat: 'General'  },
  { q: 'How to submit medical reimbursement?',     count: 43, trend: 'down',   cat: 'Benefits' },
];

// ─── Sentiment data ────────────────────────────────────────────────────────────
export const sentiment = {
  positive: 52,
  neutral: 31,
  frustrated: 17,
  trend: 'improving',
  changeVsLast: +4,
};

// ─── Self-service ──────────────────────────────────────────────────────────────
export const selfService = { rate: 68, target: 80, lastWeek: 61 };

// ─── Live AI insights feed ─────────────────────────────────────────────────────
export const aiInsights = [
  {
    id: 1, type: 'breach', urgency: 'critical',
    icon: '🚨',
    message: 'Predicted SLA breach — HR-2847 in 43 mins',
    detail: '94% breach probability based on ticket aging & workload',
    time: '2 min ago',
  },
  {
    id: 2, type: 'pattern', urgency: 'warning',
    icon: '🔄',
    message: '28 identical payslip queries this week',
    detail: 'Repetitive manual work detected — self-service module recommended',
    time: '8 min ago',
  },
  {
    id: 3, type: 'automation', urgency: 'ai',
    icon: '⚡',
    message: 'Leave FAQ chatbot could deflect 52% of tickets',
    detail: 'High-confidence automation opportunity identified',
    time: '15 min ago',
  },
  {
    id: 4, type: 'friction', urgency: 'warning',
    icon: '📊',
    message: 'Workforce friction in Engineering — leave policy confusion',
    detail: '12 tickets from same department within 48h window',
    time: '22 min ago',
  },
  {
    id: 5, type: 'resolved', urgency: 'success',
    icon: '✅',
    message: '14 tickets auto-resolved via portal today',
    detail: 'Deflection rate improved +3% this session',
    time: '31 min ago',
  },
  {
    id: 6, type: 'breach', urgency: 'critical',
    icon: '🚨',
    message: 'HR-2851 escalation probability: 88%',
    detail: 'Unassigned for 23h — immediate assignment needed',
    time: '35 min ago',
  },
  {
    id: 7, type: 'pattern', urgency: 'warning',
    icon: '🔍',
    message: 'Benefits queries spiked +340% vs last week',
    detail: 'Enrollment deadline approaching — proactive outreach suggested',
    time: '48 min ago',
  },
  {
    id: 8, type: 'automation', urgency: 'ai',
    icon: '🤖',
    message: 'AI classified 98% of new tickets accurately',
    detail: 'Routing efficiency at all-time high this month',
    time: '1h ago',
  },
  {
    id: 9, type: 'friction', urgency: 'warning',
    icon: '📡',
    message: 'After-hours HR queries up 22% this week',
    detail: 'Consider deploying 24/7 AI assistant for basic queries',
    time: '1h 15m ago',
  },
  {
    id: 10, type: 'resolved', urgency: 'success',
    icon: '🎯',
    message: 'Onboarding email sequence saved 6 tickets today',
    detail: 'Automation ROI: 3.8x this week',
    time: '1h 40m ago',
  },
];
