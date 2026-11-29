import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Cpu, FileText, Layers, Terminal } from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';

export const MiniFlumePipeline: React.FC = () => {
  const { packets } = useSimulation();

  const stages = [
    { key: 'source', label: 'Exec Source', sub: 'tail -F transactions.log', icon: FileText },
    { key: 'channel', label: 'Memory Channel', sub: 'cap: 1000 | txn: 100', icon: Layers },
    { key: 'sink', label: 'Logger Sink', sub: 'console delivery', icon: Terminal },
    { key: 'analysis', label: 'Python Analysis', sub: 'KPI aggregation', icon: Cpu },
  ] as const;

  return (
    <div className="glass-panel rounded-2xl p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            Live Flume Pipeline Flow (Simulated Prototype)
          </h3>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          {packets.length > 0 ? `${packets.length} active event(s) in transit` : 'Awaiting next event'}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          const activePackets = packets.filter((p) => p.stage === stage.key);
          const isActive = activePackets.length > 0;

          return (
            <div key={stage.key} className="relative flex items-center">
              <div
                className={`w-full rounded-xl border p-3 transition-all duration-300 ${
                  isActive
                    ? 'border-cyan-400/50 bg-cyan-500/10 shadow-[0_0_20px_-6px_rgba(34,211,238,0.45)]'
                    : 'border-slate-800 bg-slate-900/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${isActive ? 'text-cyan-300' : 'text-blue-400'}`} />
                    <span className="text-xs font-semibold text-white">{stage.label}</span>
                  </div>
                  <AnimatePresence>
                    {activePackets.map((pkt) => (
                      <motion.span
                        key={pkt.id}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                        className="rounded-full bg-cyan-400/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-300 border border-cyan-400/40"
                      >
                        {pkt.txnId}
                      </motion.span>
                    ))}
                  </AnimatePresence>
                </div>
                <p className="mt-1 font-mono text-[11px] text-slate-400">{stage.sub}</p>
              </div>
              {idx < stages.length - 1 && (
                <ArrowRight className="mx-1 hidden h-4 w-4 shrink-0 text-slate-600 md:block" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
