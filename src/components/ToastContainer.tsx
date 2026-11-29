import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useSimulation();

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const icon =
            toast.status === 'SUCCESS' ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            ) : toast.status === 'FAILED' ? (
              <XCircle className="h-4 w-4 text-rose-400" />
            ) : toast.status === 'PENDING' || toast.status === 'WARNING' ? (
              <AlertTriangle className="h-4 w-4 text-amber-400" />
            ) : (
              <Info className="h-4 w-4 text-cyan-400" />
            );

          const accentBorder =
            toast.status === 'SUCCESS'
              ? 'border-emerald-500/30'
              : toast.status === 'FAILED'
                ? 'border-rose-500/30'
                : toast.status === 'PENDING' || toast.status === 'WARNING'
                  ? 'border-amber-500/30'
                  : 'border-cyan-500/30';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 32, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              className={`pointer-events-auto glass-panel flex items-start gap-3 rounded-xl border p-3.5 shadow-2xl ${accentBorder}`}
            >
              <div className="mt-0.5 shrink-0">{icon}</div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-100">{toast.title}</p>
                <p className="mt-0.5 truncate font-mono text-[11px] text-slate-400">
                  {toast.subtitle}
                </p>
              </div>
              <button
                onClick={() => dismissToast(toast.id)}
                className="rounded p-0.5 text-slate-500 hover:bg-slate-800 hover:text-slate-200"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
