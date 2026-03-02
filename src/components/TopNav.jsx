import { useState } from 'react';
import { Search, Bell, Sparkles, ChevronDown, Brain, Command, Plus } from 'lucide-react';

const NAV_TABS = ['Overview', 'Analytics', 'Employees', 'Automations'];

export default function TopNav({ onToggleAI, aiOpen, onNewTicket }) {
  const [activeTab, setActiveTab] = useState(0);
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6"
      style={{
        height: '64px',
        background: 'linear-gradient(90deg, rgba(5,13,28,0.98) 0%, rgba(9,20,34,0.98) 100%)',
        borderBottom: '1px solid rgba(64,144,255,0.1)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      {/* ── Logo ────────────────────────────────────────────── */}
      <div className="flex items-center gap-3 shrink-0">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #4090FF 0%, #00D4AA 100%)', boxShadow: '0 0 18px rgba(64,144,255,0.35)' }}
        >
          <Brain size={17} color="white" strokeWidth={2.2} />
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-display font-bold text-[17px] text-[#E2EEFF] tracking-tight">iMocha</span>
          <span className="text-[10px] text-[#3F5A7A] font-medium tracking-widest uppercase">HR Intelligence</span>
        </div>
        <div className="w-px h-6 bg-[rgba(64,144,255,0.15)] mx-2" />
        {/* Nav tabs */}
        <div className="flex items-center gap-0.5">
          {NAV_TABS.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className="px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-200"
              style={{
                color: activeTab === i ? '#4090FF' : '#5A7A9C',
                background: activeTab === i ? 'rgba(64,144,255,0.1)' : 'transparent',
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* ── Right controls ───────────────────────────────────── */}
      <div className="flex items-center gap-2.5">
        {/* Search */}
        <div
          className="relative flex items-center transition-all duration-300"
          style={{ width: searchFocused ? '280px' : '220px' }}
        >
          <Search size={13} className="absolute left-3 pointer-events-none" style={{ color: '#3F5A7A' }} />
          <input
            type="text"
            placeholder="Search tickets, employees…"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="w-full pl-8 pr-8 py-2 text-[13px] rounded-lg transition-all duration-300"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: `1px solid ${searchFocused ? 'rgba(64,144,255,0.4)' : 'rgba(64,144,255,0.1)'}`,
              color: '#C4D9F7',
              outline: 'none',
              caretColor: '#4090FF',
            }}
          />
          <div
            className="absolute right-3 flex items-center gap-0.5 pointer-events-none"
            style={{ color: '#3F5A7A', fontSize: '10px' }}
          >
            <Command size={10} />
            <span>K</span>
          </div>
        </div>

        {/* Notification bell */}
        <button
          className="relative w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(64,144,255,0.08)' }}
        >
          <Bell size={16} style={{ color: '#5A7A9C' }} />
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
            style={{ background: '#FF4B4B', boxShadow: '0 0 8px #FF4B4B' }}
          />
        </button>

        {/* New Ticket */}
        <button
          onClick={onNewTicket}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #4090FF 0%, #00D4AA 100%)',
            boxShadow: '0 0 16px rgba(64,144,255,0.28)',
          }}
        >
          <Plus size={14} strokeWidth={2.5} />
          New Ticket
        </button>

        {/* Ask HR AI */}
        <button
          onClick={onToggleAI}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-semibold text-white transition-all duration-200"
          style={{
            background: aiOpen
              ? 'rgba(139,92,246,0.15)'
              : 'linear-gradient(135deg, #8B5CF6 0%, #4090FF 100%)',
            border: aiOpen ? '1px solid rgba(139,92,246,0.4)' : '1px solid transparent',
            boxShadow: aiOpen ? 'none' : '0 0 20px rgba(139,92,246,0.3)',
            color: aiOpen ? '#8B5CF6' : 'white',
          }}
        >
          <Sparkles size={14} />
          {aiOpen ? 'Hide AI Feed' : 'Ask HR AI'}
        </button>

        {/* Avatar */}
        <button className="flex items-center gap-2 pl-1">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #4090FF, #8B5CF6)' }}
          >
            KR
          </div>
          <div className="text-left hidden xl:block">
            <div className="text-[12px] text-[#C4D9F7] font-medium leading-tight">Karan R.</div>
            <div className="text-[10px] text-[#3F5A7A]">HR Admin</div>
          </div>
          <ChevronDown size={12} style={{ color: '#3F5A7A' }} />
        </button>
      </div>
    </nav>
  );
}
