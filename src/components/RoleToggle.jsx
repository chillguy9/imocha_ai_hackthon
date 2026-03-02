export default function RoleToggle({ role, onChange }) {
  return (
    <div
      className="flex rounded-xl p-1"
      style={{ background: '#F1F5F9', border: '1px solid #E2E8F0' }}
    >
      <button
        type="button"
        onClick={() => onChange('employee')}
        className="flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all duration-200"
        style={
          role === 'employee'
            ? {
                background: '#FFFFFF',
                color: '#1D4ED8',
                boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
              }
            : { color: '#64748B' }
        }
      >
        I'm an Employee
      </button>
      <button
        type="button"
        onClick={() => onChange('hr')}
        className="flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all duration-200"
        style={
          role === 'hr'
            ? {
                background: '#FFFFFF',
                color: '#1D4ED8',
                boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
              }
            : { color: '#64748B' }
        }
      >
        I'm HR
      </button>
    </div>
  );
}
