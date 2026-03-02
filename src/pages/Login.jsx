import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleToggle from '../components/RoleToggle';

const ROLE_META = {
  employee: {
    hint: 'Submit and track your requests with AI assistance.',
    emailPlaceholder: 'you@company.com',
    cta: 'Login as Employee',
  },
  hr: {
    hint: 'Manage workforce insights and intelligent ticket resolution.',
    emailPlaceholder: 'hr@company.com',
    cta: 'Login to Dashboard',
  },
};

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole]         = useState('employee');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors]     = useState({});
  const [loading, setLoading]   = useState(false);

  const meta = ROLE_META[role];

  function validate() {
    const e = {};
    if (!email.trim())    e.email    = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email address.';
    if (!password.trim()) e.password = 'Password is required.';
    else if (password.length < 4) e.password = 'Password must be at least 4 characters.';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate(role === 'hr' ? '/dashboard' : '/employee');
    }, 900);
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
      style={{
        background: 'linear-gradient(145deg, #FFFFFF 0%, #EFF6FF 55%, #DBEAFE 100%)',
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      }}
    >
      {/* Subtle grid texture */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(rgba(37,99,235,0.045) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Card */}
      <div
        className="relative w-full max-w-md rounded-2xl px-8 py-9"
        style={{
          background: '#FFFFFF',
          border: '1px solid #E5E7EB',
          boxShadow:
            '0 4px 6px -1px rgba(0,0,0,0.05), 0 16px 48px rgba(37,99,235,0.07)',
        }}
      >
        {/* Logo */}
        <div className="text-center mb-7">
          <div className="inline-flex items-center gap-2 mb-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #2563EB, #3B82F6)' }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M9 2L14.5 5.25V11.75L9 15L3.5 11.75V5.25L9 2Z"
                  stroke="white" strokeWidth="1.5" strokeLinejoin="round"
                />
                <circle cx="9" cy="8.5" r="2" fill="white" />
              </svg>
            </div>
            <span
              className="text-xl font-bold tracking-tight"
              style={{ color: '#111827', letterSpacing: '-0.02em' }}
            >
              iMocha
            </span>
          </div>
          <p className="text-sm" style={{ color: '#6B7280', letterSpacing: '0.01em' }}>
            AI-Driven HR Experience Platform
          </p>
        </div>

        {/* Divider */}
        <div className="mb-6" style={{ height: '1px', background: '#F3F4F6' }} />

        {/* Role toggle */}
        <div className="mb-6">
          <p className="text-xs font-semibold mb-2" style={{ color: '#9CA3AF', letterSpacing: '0.06em' }}>
            SELECT YOUR ROLE
          </p>
          <RoleToggle role={role} onChange={r => { setRole(r); setErrors({}); }} />
        </div>

        {/* Helper text */}
        <div
          className="flex items-start gap-2.5 mb-6 px-3.5 py-3 rounded-xl"
          style={{ background: '#EFF6FF', border: '1px solid #BFDBFE' }}
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" style={{ flexShrink: 0, marginTop: '1px' }}>
            <circle cx="7.5" cy="7.5" r="6.5" stroke="#3B82F6" strokeWidth="1.4" />
            <rect x="7" y="6.5" width="1" height="4" rx="0.5" fill="#3B82F6" />
            <rect x="7" y="4.5" width="1" height="1" rx="0.5" fill="#3B82F6" />
          </svg>
          <p className="text-sm leading-relaxed" style={{ color: '#1D4ED8' }}>
            {meta.hint}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>
              Work Email
            </label>
            <input
              type="email"
              value={email}
              onChange={e => { setEmail(e.target.value); if (errors.email) setErrors(p => ({ ...p, email: '' })); }}
              placeholder={meta.emailPlaceholder}
              className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all duration-150"
              style={{
                background: errors.email ? '#FFF7F7' : '#F9FAFB',
                border: `1.5px solid ${errors.email ? '#FCA5A5' : '#E5E7EB'}`,
                color: '#111827',
                boxShadow: errors.email ? 'none' : undefined,
              }}
              onFocus={e => {
                e.target.style.borderColor = errors.email ? '#F87171' : '#3B82F6';
                e.target.style.background  = '#FFFFFF';
                e.target.style.boxShadow   = `0 0 0 3px ${errors.email ? 'rgba(239,68,68,0.1)' : 'rgba(59,130,246,0.1)'}`;
              }}
              onBlur={e => {
                e.target.style.borderColor = errors.email ? '#FCA5A5' : '#E5E7EB';
                e.target.style.background  = errors.email ? '#FFF7F7' : '#F9FAFB';
                e.target.style.boxShadow   = 'none';
              }}
            />
            {errors.email && (
              <p className="mt-1 text-xs" style={{ color: '#EF4444' }}>{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm font-medium" style={{ color: '#374151' }}>
                Password
              </label>
              <button
                type="button"
                className="text-xs font-medium transition-colors"
                style={{ color: '#3B82F6' }}
                onMouseEnter={e => e.target.style.color = '#1D4ED8'}
                onMouseLeave={e => e.target.style.color = '#3B82F6'}
              >
                Forgot password?
              </button>
            </div>
            <input
              type="password"
              value={password}
              onChange={e => { setPassword(e.target.value); if (errors.password) setErrors(p => ({ ...p, password: '' })); }}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all duration-150"
              style={{
                background: errors.password ? '#FFF7F7' : '#F9FAFB',
                border: `1.5px solid ${errors.password ? '#FCA5A5' : '#E5E7EB'}`,
                color: '#111827',
              }}
              onFocus={e => {
                e.target.style.borderColor = errors.password ? '#F87171' : '#3B82F6';
                e.target.style.background  = '#FFFFFF';
                e.target.style.boxShadow   = `0 0 0 3px ${errors.password ? 'rgba(239,68,68,0.1)' : 'rgba(59,130,246,0.1)'}`;
              }}
              onBlur={e => {
                e.target.style.borderColor = errors.password ? '#FCA5A5' : '#E5E7EB';
                e.target.style.background  = errors.password ? '#FFF7F7' : '#F9FAFB';
                e.target.style.boxShadow   = 'none';
              }}
            />
            {errors.password && (
              <p className="mt-1 text-xs" style={{ color: '#EF4444' }}>{errors.password}</p>
            )}
          </div>

          {/* Login button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 mt-2"
            style={{
              background: loading
                ? 'linear-gradient(135deg, #93C5FD, #6EA8FE)'
                : 'linear-gradient(135deg, #2563EB, #3B82F6)',
              boxShadow: loading ? 'none' : '0 4px 14px rgba(37,99,235,0.28)',
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
            onMouseEnter={e => { if (!loading) e.target.style.boxShadow = '0 6px 20px rgba(37,99,235,0.38)'; }}
            onMouseLeave={e => { if (!loading) e.target.style.boxShadow = '0 4px 14px rgba(37,99,235,0.28)'; }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="5.5" stroke="white" strokeWidth="1.5" strokeDasharray="22 8" />
                </svg>
                Authenticating…
              </span>
            ) : (
              meta.cta
            )}
          </button>
        </form>

        {/* SSO divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1" style={{ height: '1px', background: '#F3F4F6' }} />
          <span className="text-xs" style={{ color: '#D1D5DB' }}>or</span>
          <div className="flex-1" style={{ height: '1px', background: '#F3F4F6' }} />
        </div>

        {/* SSO button */}
        <button
          type="button"
          className="w-full py-2.5 rounded-xl text-sm font-medium transition-all duration-150 flex items-center justify-center gap-2"
          style={{
            background: 'transparent',
            border: '1.5px solid #E5E7EB',
            color: '#374151',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = '#D1D5DB';
            e.currentTarget.style.background  = '#F9FAFB';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = '#E5E7EB';
            e.currentTarget.style.background  = 'transparent';
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="2" y="2" width="5.5" height="5.5" rx="1" fill="#4285F4" />
            <rect x="8.5" y="2" width="5.5" height="5.5" rx="1" fill="#EA4335" />
            <rect x="2" y="8.5" width="5.5" height="5.5" rx="1" fill="#34A853" />
            <rect x="8.5" y="8.5" width="5.5" height="5.5" rx="1" fill="#FBBC05" />
          </svg>
          Continue with SSO
        </button>

        {/* Footer note */}
        <p className="text-center text-xs mt-6 leading-relaxed" style={{ color: '#9CA3AF' }}>
          AI will attempt to resolve requests before creating tickets.
        </p>
      </div>

      {/* Below-card caption */}
      <p className="mt-6 text-xs" style={{ color: '#9CA3AF' }}>
        © 2025 iMocha · Enterprise HR Intelligence
      </p>
    </div>
  );
}
