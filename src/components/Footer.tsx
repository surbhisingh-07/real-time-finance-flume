import React from 'react';
import { TEAM_INFO } from '../data/projectData';
import { useSimulation } from '../context/SimulationContext';

export const Footer: React.FC = () => {
  const { setActivePage } = useSimulation();

  return (
    <footer className="mt-16 border-t border-slate-800/80 bg-[#050912]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold text-slate-200">
            BankPulse — Academic Simulation / Prototype
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {TEAM_INFO.projectTitle} · {TEAM_INFO.university}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <button onClick={() => setActivePage('dashboard')} className="hover:text-cyan-300">
            Live Monitor
          </button>
          <button onClick={() => setActivePage('architecture')} className="hover:text-cyan-300">
            Flume Architecture
          </button>
          <button onClick={() => setActivePage('future-work')} className="hover:text-cyan-300">
            Future Roadmap
          </button>
          <button onClick={() => setActivePage('about')} className="hover:text-cyan-300">
            Team & Guide
          </button>
        </div>
      </div>
    </footer>
  );
};
