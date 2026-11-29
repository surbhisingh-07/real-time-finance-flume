import React from 'react';
import type { TransactionStatus, TransactionType } from '../types/transaction';

export const StatusBadge: React.FC<{ status: TransactionStatus }> = ({ status }) => {
  const styles: Record<TransactionStatus, string> = {
    SUCCESS: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    FAILED: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
    PENDING: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  };

  const dotColors: Record<TransactionStatus, string> = {
    SUCCESS: 'bg-emerald-400',
    FAILED: 'bg-rose-400',
    PENDING: 'bg-amber-400',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide ${styles[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotColors[status]}`} />
      {status}
    </span>
  );
};

export const TypeBadge: React.FC<{ type: TransactionType }> = ({ type }) => {
  const styles: Record<TransactionType, string> = {
    UPI: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25',
    TRANSFER: 'bg-blue-500/10 text-blue-300 border-blue-500/25',
    CARD: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25',
    ATM: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
    'MOBILE BANKING': 'bg-sky-500/10 text-sky-300 border-sky-500/25',
  };

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${styles[type]}`}
    >
      {type}
    </span>
  );
};
