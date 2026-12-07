import React, { useState } from 'react';
import {
  LayoutDashboard,
  Store,
  Sparkles,
  Users,
  CalendarCheck,
  RotateCcw,
  ArrowLeft,
  Menu,
  X,
  Check,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'Business Profile', icon: Store },
  { id: 'studio', label: 'AI Content Studio', icon: Sparkles },
  { id: 'segments', label: 'Customer Segments', icon: Users },
  { id: 'planner', label: 'Campaign Planner', icon: CalendarCheck },
];

export default function AppShell({ activeRoute, onNavigate, children }) {
  const { state, toast, resetDemoData } = useAppState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentNav = NAV_ITEMS.find((item) => item.id === activeRoute) || NAV_ITEMS[0];

  const handleNav = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F4F4F5] text-[#09090B] flex">
      {/* Desktop Sidebar (~19% / 240px) */}
      <aside className="hidden lg:flex lg:w-[240px] lg:shrink-0 lg:flex-col bg-[#0A0A0A] text-white border-r border-[#262626] sticky top-0 h-screen">
        <div className="px-[21px] py-[21px] border-b border-[#262626] flex items-center gap-[13px]">
          <div className="w-[26px] h-[26px] rounded-[8px] bg-white text-[#0A0A0A] flex items-center justify-center font-heading font-extrabold text-[13px] shrink-0">
            M
          </div>
          <div>
            <div className="font-heading font-bold text-[16px] leading-tight text-white">
              MarketMate AI
            </div>
            <div className="text-[10px] uppercase tracking-[0.08em] text-[#A1A1AA]">
              Executive Growth
            </div>
          </div>
        </div>

        <nav aria-label="Primary Workspace" className="flex-1 px-[13px] py-[21px] space-y-[8px]">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center gap-[13px] px-[13px] py-[10px] rounded-[8px] text-[13px] font-medium text-left cursor-pointer ${
                  isActive
                    ? 'bg-[#262626] text-white'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-[#171717]'
                }`}
              >
                <Icon className="w-[16px] h-[16px] shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Active Shop Pinned Bottom */}
        <div className="p-[13px] border-t border-[#262626]">
          <div className="rounded-[8px] bg-[#171717] border border-[#262626] p-[13px]">
            <div className="flex items-center justify-between gap-[8px] mb-[4px]">
              <span className="text-[10px] uppercase tracking-[0.08em] text-[#A1A1AA] font-semibold">
                Active Shop
              </span>
              <span className="inline-block w-[6px] h-[6px] rounded-full bg-white" />
            </div>
            <div className="text-[13px] font-semibold text-white truncate">
              {state.business.name}
            </div>
            <div className="text-[12px] text-[#A1A1AA] truncate">
              {state.business.category} · {state.business.location}
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#09090B]/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-[240px] bg-[#0A0A0A] text-white flex flex-col h-full border-r border-[#262626]">
            <div className="px-[21px] py-[21px] border-b border-[#262626] flex items-center justify-between">
              <div className="flex items-center gap-[8px]">
                <div className="w-[26px] h-[26px] rounded-[8px] bg-white text-[#0A0A0A] flex items-center justify-center font-heading font-extrabold text-[13px]">
                  M
                </div>
                <span className="font-heading font-bold text-[16px]">MarketMate AI</span>
              </div>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#A1A1AA] hover:text-white p-[4px]"
              >
                <X className="w-[16px] h-[16px]" />
              </button>
            </div>

            <nav className="flex-1 px-[13px] py-[21px] space-y-[8px]">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeRoute === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`w-full flex items-center gap-[13px] px-[13px] py-[10px] rounded-[8px] text-[13px] font-medium text-left ${
                      isActive
                        ? 'bg-[#262626] text-white'
                        : 'text-[#A1A1AA] hover:text-white hover:bg-[#171717]'
                    }`}
                  >
                    <Icon className="w-[16px] h-[16px] shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="p-[13px] border-t border-[#262626]">
              <div className="rounded-[8px] bg-[#171717] border border-[#262626] p-[13px]">
                <div className="text-[10px] uppercase tracking-[0.08em] text-[#A1A1AA] mb-[4px]">
                  Active Shop
                </div>
                <div className="text-[13px] font-semibold text-white truncate">
                  {state.business.name}
                </div>
                <div className="text-[12px] text-[#A1A1AA] truncate">
                  {state.business.category} · {state.business.location}
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white border-b border-[#E4E4E7] px-[21px] lg:px-[34px] py-[13px] flex items-center justify-between gap-[13px]">
          <div className="flex items-center gap-[13px] min-w-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-[8px] rounded-[8px] border border-[#E4E4E7] text-[#09090B] hover:bg-[#F4F4F5]"
            >
              <Menu className="w-[16px] h-[16px]" />
            </button>
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-[0.08em] text-[#71717A] font-semibold">
                {state.business.name}
              </div>
              <h1 className="font-heading font-bold text-[20px] text-[#09090B] truncate">
                {currentNav.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-[8px] sm:gap-[13px] shrink-0">
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-[8px] px-[13px] py-[8px] rounded-[8px] border border-[#E4E4E7] bg-white text-[13px] font-medium text-[#09090B] hover:bg-[#F4F4F5] cursor-pointer"
            >
              <RotateCcw className="w-[16px] h-[16px]" />
              <span className="hidden sm:inline">Reset Demo Data</span>
              <span className="sm:hidden">Reset</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="inline-flex items-center gap-[8px] px-[13px] py-[8px] rounded-[8px] bg-[#0A0A0A] text-white text-[13px] font-medium hover:bg-[#262626] cursor-pointer"
            >
              <ArrowLeft className="w-[16px] h-[16px]" />
              <span>Back to Landing</span>
            </button>
          </div>
        </header>

        <main className="flex-1 px-[21px] lg:px-[34px] py-[21px] lg:py-[34px] max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Monochrome Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[21px] right-[21px] z-50 flex items-center gap-[8px] bg-[#0A0A0A] text-white px-[16px] py-[12px] rounded-[8px] border border-[#262626] shadow-lg text-[13px] font-medium"
        >
          <Check className="w-[16px] h-[16px] shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
