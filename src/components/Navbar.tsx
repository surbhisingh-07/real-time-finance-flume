import React, { useState } from 'react';
import { Activity, Menu, X } from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import type { PageId } from '../types/transaction';

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'simulator', label: 'Simulator' },
  { id: 'testing', label: 'Testing' },
  { id: 'future-work', label: 'Future Work' },
  { id: 'about', label: 'About' },
];

export const Navbar: React.FC = () => {
  const { activePage, setActivePage, isStreaming, toggleStreaming } = useSimulation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: PageId) => {
    setActivePage(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#060B16]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-90"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/30 bg-gradient-to-br from-blue-600/25 to-cyan-500/20 shadow-inner">
            <Activity className="h-5 w-5 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-white">BankPulse</span>
              <span className="hidden rounded border border-cyan-500/30 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-cyan-300 sm:inline-block">
                PROTOTYPE
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Apache Flume Telemetry</p>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'border border-blue-500/30 bg-blue-500/15 text-cyan-300 shadow-sm'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={toggleStreaming}
            title="Click to toggle simulated live stream"
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[11px] font-semibold transition-all ${
              isStreaming
                ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                : 'border-amber-500/35 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
            }`}
          >
            <span className="relative flex h-2 w-2">
              {isStreaming && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              )}
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  isStreaming ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
            </span>
            <span>{isStreaming ? 'LIVE STREAM' : 'STREAM PAUSED'}</span>
          </button>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-300 hover:border-slate-700 hover:text-white lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#070D1A]/95 px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                    active
                      ? 'border border-blue-500/30 bg-blue-500/15 text-cyan-300'
                      : 'text-slate-300 hover:bg-slate-800/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
