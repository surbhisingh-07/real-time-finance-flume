import React from 'react';
import { AlertCircle, ArrowRight, Compass, Rocket, ShieldAlert } from 'lucide-react';
import { FUTURE_ROADMAP, LIMITATIONS } from '../data/projectData';

export const FutureWorkPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      {/* Current Prototype Limitations */}
      <section className="glass-panel rounded-2xl border border-rose-500/25 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-5 w-5 text-rose-400" />
            <h1 className="text-2xl font-bold text-white">Current Prototype Limitations</h1>
          </div>
          <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 font-mono text-[11px] text-slate-300">
            Transparent Scope Disclosure
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {LIMITATIONS.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 p-4"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Future Work Roadmap */}
      <section>
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-cyan-400">
              <Compass className="h-4 w-4" />
              <span className="font-mono text-xs font-semibold uppercase tracking-widest">
                Evolution Roadmap
              </span>
            </div>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Future Work & Production Scaling
            </h2>
          </div>
          <span className="text-xs text-amber-300">
            Phases 2–6 are Proposed Extensions — Not Implemented in Current Prototype
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FUTURE_ROADMAP.map((phase) => {
            const isImplemented = phase.status === 'Implemented';
            return (
              <div
                key={phase.phase}
                className={`glass-panel glass-panel-hover rounded-2xl p-5 ${
                  isImplemented
                    ? 'border-emerald-500/40 bg-emerald-950/10'
                    : 'border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-cyan-400">{phase.phase}</span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                      isImplemented
                        ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                        : 'border-amber-500/35 bg-amber-500/10 text-amber-300'
                    }`}
                  >
                    {phase.status}
                  </span>
                </div>

                <h3 className="mt-3 flex items-center gap-2 text-lg font-semibold text-white">
                  <Rocket
                    className={`h-4 w-4 ${
                      isImplemented ? 'text-emerald-400' : 'text-blue-400'
                    }`}
                  />
                  {phase.title}
                </h3>

                <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                  <ArrowRight className="h-3 w-3 text-slate-500" />
                  {phase.pipeline}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-400">{phase.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
