import React, { useState } from 'react';
import {
  AlertTriangle,
  Pause,
  Play,
  PlusCircle,
  Terminal,
  Zap,
} from 'lucide-react';
import { MiniFlumePipeline } from '../components/MiniFlumePipeline';
import { StatusBadge, TypeBadge } from '../components/StatusBadge';
import { useSimulation } from '../context/SimulationContext';
import { formatINR } from '../data/projectData';
import type { TransactionStatus, TransactionType } from '../types/transaction';

export const SimulatorPage: React.FC = () => {
  const {
    generateManualTransaction,
    injectMalformedRecord,
    isStreaming,
    toggleStreaming,
    transactions,
    sinkLogs,
    setActivePage,
  } = useSimulation();

  const [customerId, setCustomerId] = useState('CUST106');
  const [amount, setAmount] = useState('8500');
  const [type, setType] = useState<TransactionType>('UPI');
  const [status, setStatus] = useState<TransactionStatus>('SUCCESS');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const parsedAmount = Number(amount) || 2500;
    generateManualTransaction({
      customerId,
      amount: parsedAmount,
      type,
      status,
    });

    // Auto-increment default Customer ID suggestion for convenience
    const match = customerId.match(/\d+/);
    if (match) {
      const nextNum = parseInt(match[0], 10) + 1;
      setCustomerId(`CUST${nextNum}`);
    }

    window.setTimeout(() => setIsSubmitting(false), 260);
  };

  const recentTxns = [...transactions].slice(-5).reverse();

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Zap className="h-5 w-5 text-cyan-400" />
            <h1 className="text-xl font-bold text-white sm:text-2xl">Transaction Simulator</h1>
            <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
              Interactive Generator
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Generate manual transactions or trigger automated 1.6s streaming to watch the Flume pipeline, KPIs, and charts update live.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={toggleStreaming}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
              isStreaming
                ? 'border border-amber-500/35 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
                : 'bg-gradient-to-r from-emerald-600 to-cyan-600 text-white hover:brightness-110'
            }`}
          >
            {isStreaming ? (
              <>
                <Pause className="h-4 w-4" /> Pause Auto Stream
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" /> Start Auto Stream
              </>
            )}
          </button>

          <button
            onClick={() => setActivePage('dashboard')}
            className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white"
          >
            View Live Dashboard →
          </button>
        </div>
      </div>

      {/* Live Pipeline Visualizer */}
      <MiniFlumePipeline />

      {/* Main Grid: Form + Live Logs */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Manual Generator Form */}
        <form
          onSubmit={handleGenerate}
          className="glass-panel rounded-2xl p-5 sm:p-6 lg:col-span-5"
        >
          <h2 className="text-base font-semibold text-white">Manual Transaction Event</h2>
          <p className="mt-1 text-xs text-slate-400">
            Simulates Python Generator appending a record to <code className="text-cyan-300">transactions.log</code>
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Customer ID
              </label>
              <input
                type="text"
                required
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
                placeholder="CUST106"
                className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 font-mono text-xs text-white focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Amount (INR ₹)
              </label>
              <input
                type="number"
                min={1}
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="8500"
                className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 font-mono text-xs text-white focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Transaction Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as TransactionType)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2.5 text-xs text-white focus:border-cyan-500 focus:outline-none"
                >
                  <option value="UPI">UPI</option>
                  <option value="CARD">CARD</option>
                  <option value="ATM">ATM</option>
                  <option value="TRANSFER">TRANSFER</option>
                  <option value="MOBILE BANKING">MOBILE</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TransactionStatus)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2.5 text-xs text-white focus:border-cyan-500 focus:outline-none"
                >
                  <option value="SUCCESS">SUCCESS</option>
                  <option value="FAILED">FAILED</option>
                  <option value="PENDING">PENDING</option>
                </select>
              </div>
            </div>

            <div className="pt-2 space-y-2.5">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:brightness-110 disabled:opacity-70"
              >
                <PlusCircle className="h-4 w-4" />
                {isSubmitting ? 'Ingesting into Flume...' : 'Generate Transaction'}
              </button>

              <button
                type="button"
                onClick={injectMalformedRecord}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-xs font-medium text-amber-300 hover:bg-amber-500/20"
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                Inject Malformed Record (Test TC4)
              </button>
            </div>
          </div>
        </form>

        {/* Live Logs & Recent Feed */}
        <div className="space-y-6 lg:col-span-7">
          {/* Logger Sink Console */}
          <div className="glass-panel rounded-2xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-emerald-400" />
                <h2 className="text-sm font-semibold text-white">
                  Simulated Flume Logger Sink Output
                </h2>
              </div>
              <span className="font-mono text-[10px] text-slate-400">sink.k1 (console)</span>
            </div>

            <div className="h-48 overflow-y-auto rounded-xl border border-slate-800 bg-[#040812] p-3 font-mono text-[11px] leading-relaxed">
              {sinkLogs.slice(-8).map((line, i) => (
                <div
                  key={`${i}-${line.slice(0, 20)}`}
                  className={
                    line.startsWith('WARN') ? 'text-amber-400' : 'text-emerald-300/90'
                  }
                >
                  {line}
                </div>
              ))}
            </div>
          </div>

          {/* Latest Generated Transactions */}
          <div className="glass-panel rounded-2xl p-5">
            <h2 className="mb-3 text-sm font-semibold text-white">Latest Events in Stream</h2>
            <div className="space-y-2">
              {recentTxns.map((t) => (
                <div
                  key={t.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-slate-900/60 px-3.5 py-2.5 text-xs"
                >
                  <div className="flex items-center gap-3 font-mono">
                    <span className="font-semibold text-cyan-300">{t.id}</span>
                    <span className="text-slate-400">{t.customerId}</span>
                    <span className="font-semibold text-white">{formatINR(t.amount)}</span>
                    <span className="text-slate-500">{t.timestamp}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TypeBadge type={t.type} />
                    <StatusBadge status={t.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
