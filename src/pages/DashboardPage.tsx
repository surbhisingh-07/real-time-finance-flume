import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowUpDown,
  BarChart3,
  CheckCircle2,
  Clock,
  IndianRupee,
  Pause,
  Play,
  PlusCircle,
  RotateCcw,
  Search,
  Server,
  XCircle,
} from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { MiniFlumePipeline } from '../components/MiniFlumePipeline';
import { StatusBadge, TypeBadge } from '../components/StatusBadge';
import { useSimulation } from '../context/SimulationContext';
import { formatINR } from '../data/projectData';
import type { TransactionStatus, TransactionType } from '../types/transaction';

type SortField = 'timestamp' | 'amount';
type SortOrder = 'desc' | 'asc';

export const DashboardPage: React.FC = () => {
  const {
    transactions,
    kpis,
    isStreaming,
    toggleStreaming,
    resetToBaseline,
    channelEvents,
    channelCapacity,
    setActivePage,
  } = useSimulation();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | TransactionStatus>('ALL');
  const [typeFilter, setTypeFilter] = useState<'ALL' | TransactionType>('ALL');
  const [sortField, setSortField] = useState<SortField>('timestamp');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const filteredTransactions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = transactions.filter((t) => {
      const matchesQuery =
        !q ||
        t.id.toLowerCase().includes(q) ||
        t.customerId.toLowerCase().includes(q) ||
        t.type.toLowerCase().includes(q) ||
        t.status.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'ALL' || t.status === statusFilter;
      const matchesType = typeFilter === 'ALL' || t.type === typeFilter;
      return matchesQuery && matchesStatus && matchesType;
    });

    return [...list].sort((a, b) => {
      if (sortField === 'amount') {
        return sortOrder === 'asc' ? a.amount - b.amount : b.amount - a.amount;
      }
      // timestamp / insertion order using TXN numeric suffix fallback
      const cmp = a.timestamp.localeCompare(b.timestamp) || a.id.localeCompare(b.id);
      return sortOrder === 'asc' ? cmp : -cmp;
    });
  }, [transactions, searchQuery, statusFilter, typeFilter, sortField, sortOrder]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder((o) => (o === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const utilizationPct = Math.min(100, Math.round((channelEvents / channelCapacity) * 100));

  const kpiCards = [
    {
      label: 'Total Transactions',
      value: kpis.totalTransactions,
      formatter: (v: number) => v.toLocaleString('en-IN'),
      icon: Activity,
      accent: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/25',
      sub: 'Events ingested',
    },
    {
      label: 'Total Transaction Amount',
      value: kpis.totalAmount,
      formatter: formatINR,
      icon: IndianRupee,
      accent: 'text-blue-400 bg-blue-500/10 border-blue-500/25',
      sub: 'Cumulative volume',
    },
    {
      label: 'Average Transaction Amount',
      value: kpis.averageAmount,
      formatter: formatINR,
      icon: BarChart3,
      accent: 'text-sky-400 bg-sky-500/10 border-sky-500/25',
      sub: 'Mean ticket size',
    },
    {
      label: 'Successful Transactions',
      value: kpis.successCount,
      formatter: (v: number) => v.toLocaleString('en-IN'),
      icon: CheckCircle2,
      accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
      sub: `${kpis.totalTransactions ? Math.round((kpis.successCount / kpis.totalTransactions) * 100) : 0}% completion`,
    },
    {
      label: 'Failed Transactions',
      value: kpis.failedCount,
      formatter: (v: number) => v.toLocaleString('en-IN'),
      icon: XCircle,
      accent: 'text-rose-400 bg-rose-500/10 border-rose-500/25',
      sub: 'Declined / error events',
    },
    {
      label: 'Pending Transactions',
      value: kpis.pendingCount,
      formatter: (v: number) => v.toLocaleString('en-IN'),
      icon: Clock,
      accent: 'text-amber-400 bg-amber-500/10 border-amber-500/25',
      sub: 'Awaiting settlement',
    },
  ];

  const healthItems = [
    { name: 'Apache Flume', status: 'Running', ok: true },
    { name: 'Exec Source', status: 'Connected', ok: true },
    { name: 'Memory Channel', status: 'Active', ok: true },
    { name: 'Logger Sink', status: 'Connected', ok: true },
    {
      name: 'Transaction Generator',
      status: isStreaming ? 'Streaming' : 'Paused',
      ok: isStreaming,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl font-bold text-white sm:text-2xl">Live Transaction Monitor</h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              SYSTEM ONLINE
            </span>
            <span className="rounded border border-slate-700 bg-slate-800/80 px-2 py-0.5 font-mono text-[10px] text-slate-300">
              Academic Simulation / Prototype
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {isStreaming
              ? 'Real-time stream active — simulated transactions arriving every 1.6s'
              : 'Stream paused — baseline or manual simulation mode'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={toggleStreaming}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
              isStreaming
                ? 'border border-amber-500/35 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
                : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:brightness-110'
            }`}
          >
            {isStreaming ? (
              <>
                <Pause className="h-3.5 w-3.5" /> Pause Stream
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" /> Resume Stream
              </>
            )}
          </button>

          <button
            onClick={() => setActivePage('simulator')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20"
          >
            <PlusCircle className="h-3.5 w-3.5" /> Add Transaction
          </button>

          <button
            onClick={resetToBaseline}
            title="Reset to exact 5 sample records (₹1,43,700)"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300 hover:border-slate-600 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Baseline (5)
          </button>
        </div>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="glass-panel glass-panel-hover rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-400">{kpi.label}</span>
                <div className={`rounded-lg border p-1.5 ${kpi.accent}`}>
                  <Icon className="h-3.5 w-3.5" />
                </div>
              </div>
              <div className="mt-2.5 text-xl font-bold tracking-tight text-white">
                <AnimatedCounter value={kpi.value} formatter={kpi.formatter} />
              </div>
              <p className="mt-1 font-mono text-[10px] text-slate-500">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Live Pipeline Animation Strip */}
      <MiniFlumePipeline />

      {/* Main Split: Transaction Table (8 cols) + System Health Panel (4 cols) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Live Transaction Table */}
        <div className="glass-panel flex flex-col rounded-2xl lg:col-span-8">
          <div className="border-b border-slate-800/80 p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-semibold text-white">Real-Time Transaction Stream</h2>
                <p className="text-xs text-slate-400">
                  Showing {filteredTransactions.length} of {transactions.length} simulated records
                </p>
              </div>
              <button
                onClick={() => setActivePage('analytics')}
                className="self-start rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300 hover:bg-blue-500/20 sm:self-auto"
              >
                Open Full Analytics →
              </button>
            </div>

            {/* Search & Filters */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-12">
              <div className="relative sm:col-span-5">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search TXN ID or Customer..."
                  className="w-full rounded-lg border border-slate-700/80 bg-slate-900/80 py-2 pr-3 pl-8 text-xs text-slate-100 placeholder-slate-500 focus:border-cyan-500/60 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'ALL' | TransactionStatus)}
                  className="w-full rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-2 text-xs text-slate-200 focus:border-cyan-500/60 focus:outline-none"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="SUCCESS">SUCCESS</option>
                  <option value="FAILED">FAILED</option>
                  <option value="PENDING">PENDING</option>
                </select>
              </div>

              <div className="sm:col-span-4">
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as 'ALL' | TransactionType)}
                  className="w-full rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-2 text-xs text-slate-200 focus:border-cyan-500/60 focus:outline-none"
                >
                  <option value="ALL">All Types</option>
                  <option value="UPI">UPI</option>
                  <option value="TRANSFER">TRANSFER</option>
                  <option value="CARD">CARD</option>
                  <option value="ATM">ATM</option>
                  <option value="MOBILE BANKING">MOBILE BANKING</option>
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/50 font-mono text-[11px] uppercase text-slate-400">
                  <th className="px-4 py-3">Transaction ID</th>
                  <th className="px-4 py-3">Customer ID</th>
                  <th className="px-4 py-3">
                    <button
                      onClick={() => toggleSort('amount')}
                      className="inline-flex items-center gap-1 hover:text-cyan-300"
                    >
                      Amount
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3">
                    <button
                      onClick={() => toggleSort('timestamp')}
                      className="inline-flex items-center gap-1 hover:text-cyan-300"
                    >
                      Timestamp
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                <AnimatePresence initial={false}>
                  {filteredTransactions.map((txn) => (
                    <motion.tr
                      key={txn.id}
                      initial={{ opacity: 0, backgroundColor: 'rgba(34, 211, 238, 0.14)' }}
                      animate={{ opacity: 1, backgroundColor: 'rgba(15, 23, 42, 0)' }}
                      transition={{ duration: 0.45 }}
                      className="hover:bg-slate-900/50"
                    >
                      <td className="px-4 py-3 font-mono font-semibold text-cyan-300">{txn.id}</td>
                      <td className="px-4 py-3 font-mono text-slate-300">{txn.customerId}</td>
                      <td className="px-4 py-3 font-mono font-semibold text-white">
                        {formatINR(txn.amount)}
                      </td>
                      <td className="px-4 py-3 font-mono text-slate-400">{txn.timestamp}</td>
                      <td className="px-4 py-3">
                        <TypeBadge type={txn.type} />
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={txn.status} />
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
                {filteredTransactions.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-xs text-slate-500">
                      No simulated transactions match the current filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Health Panel */}
        <div className="glass-panel flex flex-col justify-between rounded-2xl p-5 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Server className="h-4 w-4 text-cyan-400" />
                <h2 className="text-sm font-semibold text-white">Pipeline Health</h2>
              </div>
              <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                SIMULATED METRICS
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {healthItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-900/60 px-3.5 py-2.5"
                >
                  <span className="text-xs font-medium text-slate-200">{item.name}</span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold ${
                      item.ok ? 'text-emerald-400' : 'text-amber-400'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        item.ok ? 'bg-emerald-400' : 'bg-amber-400'
                      }`}
                    />
                    {item.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Simulated Channel Utilization */}
            <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-300">Channel Utilization</span>
                <span className="font-mono text-cyan-300">
                  {channelEvents} / {channelCapacity} events
                </span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                  animate={{ width: `${Math.max(2, utilizationPct)}%` }}
                  transition={{ duration: 0.35 }}
                />
              </div>
              <p className="mt-2 text-[11px] text-slate-500">
                Simulated Memory Channel buffer (`c1.capacity = 1000`, `transactionCapacity = 100`).
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-blue-500/20 bg-blue-500/5 p-3 text-[11px] text-slate-400">
            <span className="font-semibold text-blue-300">Note:</span> Metrics represent simulated
            prototype telemetry in the browser without requiring a live Flume daemon.
          </div>
        </div>
      </div>
    </div>
  );
};
