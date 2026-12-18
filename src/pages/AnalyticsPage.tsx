import React, { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, Cpu, Pause, Play, TrendingUp } from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { formatINR } from '../data/projectData';
import type { TransactionType } from '../types/transaction';

const STATUS_COLORS: Record<string, string> = {
  Successful: '#10b981',
  Failed: '#f43f5e',
  Pending: '#f59e0b',
};

const TYPE_COLORS = ['#06b6d4', '#3b82f6', '#6366f1', '#0ea5e9', '#38bdf8'];

export const AnalyticsPage: React.FC = () => {
  const { transactions, kpis, malformedLogs, isStreaming, toggleStreaming } = useSimulation();

  // Chart 1: Real-Time Transaction Stream (Volume & Cumulative over arriving transactions)
  const volumeStreamData = useMemo(() => {
    let runningSum = 0;
    return transactions.slice(-18).map((t, idx) => {
      runningSum += t.amount;
      return {
        label: t.id,
        time: t.timestamp,
        amount: t.amount,
        cumulative: runningSum,
        eventIndex: idx + 1,
      };
    });
  }, [transactions]);

  // Chart 2: Transaction Status Donut
  const statusData = useMemo(
    () => [
      { name: 'Successful', value: kpis.successCount },
      { name: 'Failed', value: kpis.failedCount },
      { name: 'Pending', value: kpis.pendingCount },
    ],
    [kpis]
  );

  // Chart 3: Transaction Amount per Transaction
  const amountBarData = useMemo(
    () =>
      transactions.slice(-12).map((t) => ({
        id: t.id,
        amount: t.amount,
        status: t.status,
      })),
    [transactions]
  );

  // Chart 4: Transaction Type Distribution
  const typeDistributionData = useMemo(() => {
    const allTypes: TransactionType[] = ['UPI', 'CARD', 'ATM', 'TRANSFER', 'MOBILE BANKING'];
    return allTypes.map((type) => {
      const matching = transactions.filter((t) => t.type === type);
      return {
        type: type === 'MOBILE BANKING' ? 'MOBILE' : type,
        fullType: type,
        count: matching.length,
        volume: matching.reduce((s, t) => s + t.amount, 0),
      };
    });
  }, [transactions]);

  const peakTransaction = useMemo(() => {
    if (transactions.length === 0) return null;
    return transactions.reduce((max, t) => (t.amount > max.amount ? t : max), transactions[0]);
  }, [transactions]);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <BarChart3 className="h-5 w-5 text-cyan-400" />
            <h1 className="text-xl font-bold text-white sm:text-2xl">
              Transaction Analytics & Python Summary
            </h1>
            <span className="rounded border border-slate-700 bg-slate-800/80 px-2 py-0.5 font-mono text-[10px] text-slate-300">
              Simulated Data
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Interactive charts update automatically as simulated events flow through the Flume pipeline.
          </p>
        </div>
        <button
          onClick={toggleStreaming}
          className={`inline-flex items-center gap-1.5 self-start rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:self-auto ${
            isStreaming
              ? 'border border-amber-500/35 bg-amber-500/15 text-amber-300'
              : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white'
          }`}
        >
          {isStreaming ? (
            <>
              <Pause className="h-3.5 w-3.5" /> Pause Live Updates
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" /> Start Live Updates
            </>
          )}
        </button>
      </div>

      {/* Python Analysis Summary Strip */}
      <div className="glass-panel rounded-2xl border border-cyan-500/20 p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
          <Cpu className="h-4 w-4" />
          Simulated Python Analysis Output
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <p className="text-[11px] text-slate-400">Valid Records Parsed</p>
            <p className="mt-1 text-base font-bold text-white">{kpis.totalTransactions}</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <p className="text-[11px] text-slate-400">Total Volume</p>
            <p className="mt-1 text-base font-bold text-cyan-300">{formatINR(kpis.totalAmount)}</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <p className="text-[11px] text-slate-400">Highest Transaction</p>
            <p className="mt-1 text-base font-bold text-emerald-400">
              {peakTransaction ? `${peakTransaction.id} (${formatINR(peakTransaction.amount)})` : '—'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <p className="text-[11px] text-slate-400">Malformed Ignored</p>
            <p className="mt-1 text-base font-bold text-amber-400">{malformedLogs.length}</p>
          </div>
        </div>
      </div>

      {/* 4 Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Chart 1 — Transaction Volume Line Chart */}
        <div className="glass-panel rounded-2xl p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">Real-Time Transaction Stream</h2>
              <p className="text-xs text-slate-400">Transaction amount trajectory over recent arrivals</p>
            </div>
            <TrendingUp className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={volumeStreamData} margin={{ top: 10, right: 14, left: 4, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                  formatter={(value: number) => [formatINR(value), 'Amount']}
                />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#22d3ee"
                  strokeWidth={2.5}
                  dot={{ r: 3.5, fill: '#3b82f6', stroke: '#22d3ee', strokeWidth: 1.5 }}
                  activeDot={{ r: 5.5 }}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2 — Transaction Status Donut Chart */}
        <div className="glass-panel rounded-2xl p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">Transaction Status Distribution</h2>
              <p className="text-xs text-slate-400">Successful vs Failed vs Pending events</p>
            </div>
            <span className="font-mono text-xs text-slate-400">
              {kpis.successCount}S / {kpis.failedCount}F / {kpis.pendingCount}P
            </span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="48%"
                  innerRadius={62}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                  isAnimationActive={false}
                >
                  {statusData.map((entry) => (
                    <Cell key={entry.name} fill={STATUS_COLORS[entry.name]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3 — Transaction Amount Bar Chart */}
        <div className="glass-panel rounded-2xl p-5">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-white">Transaction Amount</h2>
            <p className="text-xs text-slate-400">Amount comparison for each recent transaction</p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={amountBarData} margin={{ top: 10, right: 14, left: 4, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="id" stroke="#94a3b8" fontSize={11} />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                  formatter={(value: number) => [formatINR(value), 'Amount']}
                />
                <Bar dataKey="amount" radius={[6, 6, 0, 0]} isAnimationActive={false}>
                  {amountBarData.map((entry) => {
                    const fill =
                      entry.status === 'SUCCESS'
                        ? '#10b981'
                        : entry.status === 'FAILED'
                          ? '#f43f5e'
                          : '#f59e0b';
                    return <Cell key={entry.id} fill={fill} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4 — Transaction Type Distribution */}
        <div className="glass-panel rounded-2xl p-5">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-white">Transaction Type Breakdown</h2>
            <p className="text-xs text-slate-400">UPI, CARD, ATM, TRANSFER, and MOBILE BANKING</p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={typeDistributionData}
                margin={{ top: 10, right: 14, left: 4, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="type" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                  formatter={(value: number, name: string) =>
                    name === 'count' ? [`${value} txns`, 'Count'] : [formatINR(value), 'Volume']
                  }
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} isAnimationActive={false}>
                  {typeDistributionData.map((entry, idx) => (
                    <Cell key={entry.type} fill={TYPE_COLORS[idx % TYPE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
