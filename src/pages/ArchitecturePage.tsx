import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Cpu,
  Database,
  FileCode2,
  FileText,
  Layers,
  Play,
  Radio,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { FLUME_CONFIG_TEXT } from '../data/projectData';

const LIFECYCLE_STEPS = [
  { id: 'STARTING', label: 'Flume Agent Starting...' },
  { id: 'SOURCE_CONNECTED', label: 'Source Connected' },
  { id: 'CHANNEL_READY', label: 'Channel Ready' },
  { id: 'SINK_CONNECTED', label: 'Logger Sink Connected' },
  { id: 'STREAMING_ACTIVE', label: 'Streaming Active' },
] as const;

export const ArchitecturePage: React.FC = () => {
  const {
    packets,
    triggerPacketAnimation,
    flumeLifecycle,
    startFlumeAgentSimulation,
    transactions,
    sinkLogs,
    kpis,
  } = useSimulation();
  const [copied, setCopied] = useState(false);

  const handleCopyConfig = () => {
    navigator.clipboard.writeText(FLUME_CONFIG_TEXT).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const latestTxn = transactions[transactions.length - 1];

  const lifecycleIndex = LIFECYCLE_STEPS.findIndex((s) => s.id === flumeLifecycle);

  const ingestionFlowSteps = [
    {
      step: 'Step 1',
      title: 'Python Generator',
      desc: 'Generates financial transaction records with ID, customer, amount, type & status.',
      preview: latestTxn
        ? `emit(${latestTxn.id}, ${latestTxn.customerId}, ₹${latestTxn.amount})`
        : 'emit(TXN001...)',
      icon: FileCode2,
    },
    {
      step: 'Step 2',
      title: 'transactions.log',
      desc: 'New CSV/log records are appended continuously every 1–2 seconds.',
      preview: latestTxn ? latestTxn.rawLogLine : 'TXN001,CUST101,2500,...',
      icon: FileText,
    },
    {
      step: 'Step 3',
      title: 'Exec Source',
      desc: 'Watches transactions.log via tail -F and converts newly appended lines into Flume events.',
      preview: 'tail -F transactions.log → Event[headers={}, body=...]',
      icon: Radio,
    },
    {
      step: 'Step 4',
      title: 'Memory Channel',
      desc: 'Temporarily buffers events in RAM (Capacity: 1000, Transaction Capacity: 100).',
      preview: 'Buffer queue: FIFO in-memory channel c1',
      icon: Layers,
    },
    {
      step: 'Step 5',
      title: 'Logger Sink',
      desc: 'Polls channel c1 and prints received events to the console logger output.',
      preview: sinkLogs[sinkLogs.length - 1] || 'INFO sink.LoggerSink: Event logged',
      icon: Terminal,
    },
    {
      step: 'Step 6',
      title: 'Python Analysis',
      desc: 'Parses ingested records, skips malformed rows, and summarizes KPIs & totals.',
      preview: `Total: ₹${kpis.totalAmount.toLocaleString('en-IN')} (${kpis.totalTransactions} txns)`,
      icon: Cpu,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Title */}
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-white sm:text-3xl">Apache Flume Architecture</h1>
            <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
              IMPLEMENTED PROTOTYPE
            </span>
          </div>
          <p className="mt-1.5 text-sm text-slate-400">
            Interactive visualization of the actual prototype: Exec Source → Memory Channel → Logger Sink
          </p>
        </div>

        <button
          onClick={() =>
            triggerPacketAnimation(
              latestTxn?.id || 'TXN_TEST',
              'Manual Test Packet',
              latestTxn?.status || 'SUCCESS'
            )
          }
          className="inline-flex items-center gap-2 self-start rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 hover:brightness-110 sm:self-auto"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          Animate Packet Flow
        </button>
      </div>

      {/* Animated Architecture Diagram */}
      <section className="glass-panel rounded-2xl p-6">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Column 1: Data Sources */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 lg:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
              Data Sources
            </p>
            <div className="mt-3 space-y-2 text-xs">
              {['Bank Transactions', 'Payment Logs', 'Customer Activity', 'Banking Applications'].map(
                (src, idx) => (
                  <React.Fragment key={src}>
                    <div className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-slate-200">
                      {src}
                    </div>
                    {idx < 3 && (
                      <div className="flex justify-center">
                        <ArrowDown className="h-3 w-3 text-slate-600" />
                      </div>
                    )}
                  </React.Fragment>
                )
              )}
            </div>
          </div>

          <div className="flex justify-center lg:col-span-1">
            <ArrowRight className="hidden h-6 w-6 text-cyan-400 lg:block" />
            <ArrowDown className="h-6 w-6 text-cyan-400 lg:hidden" />
          </div>

          {/* Column 2: Apache Flume Core */}
          <div className="rounded-2xl border border-blue-500/35 bg-blue-950/20 p-5 lg:col-span-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-300">
                Apache Flume Agent (a1)
              </span>
              <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                Source → Channel → Sink
              </span>
            </div>

            <div className="space-y-3">
              {/* Exec Source */}
              <div
                className={`rounded-xl border p-3.5 transition-all ${
                  packets.some((p) => p.stage === 'source')
                    ? 'border-cyan-400 bg-cyan-500/15 shadow-[0_0_24px_-6px_rgba(34,211,238,0.6)]'
                    : 'border-slate-700/80 bg-slate-900/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">Exec Source (s1)</span>
                  <AnimatePresence>
                    {packets
                      .filter((p) => p.stage === 'source')
                      .map((p) => (
                        <motion.span
                          key={p.id}
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.7, opacity: 0 }}
                          className="rounded-full bg-cyan-400 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-950"
                        >
                          {p.txnId}
                        </motion.span>
                      ))}
                  </AnimatePresence>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Watches the transaction log and converts newly appended lines into Flume events.
                </p>
                <code className="mt-2 block rounded bg-slate-950 px-2.5 py-1.5 font-mono text-[11px] text-cyan-300">
                  tail -F transactions.log
                </code>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="h-4 w-4 text-cyan-400" />
              </div>

              {/* Memory Channel */}
              <div
                className={`rounded-xl border p-3.5 transition-all ${
                  packets.some((p) => p.stage === 'channel')
                    ? 'border-blue-400 bg-blue-500/15 shadow-[0_0_24px_-6px_rgba(59,130,246,0.6)]'
                    : 'border-slate-700/80 bg-slate-900/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">Memory Channel (c1)</span>
                  <AnimatePresence>
                    {packets
                      .filter((p) => p.stage === 'channel')
                      .map((p) => (
                        <motion.span
                          key={p.id}
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.7, opacity: 0 }}
                          className="rounded-full bg-blue-400 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-950"
                        >
                          {p.txnId}
                        </motion.span>
                      ))}
                  </AnimatePresence>
                </div>
                <div className="mt-2 flex flex-wrap gap-2 font-mono text-[11px]">
                  <span className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 text-slate-300">
                    Capacity: 1000
                  </span>
                  <span className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 text-slate-300">
                    Transaction Capacity: 100
                  </span>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="h-4 w-4 text-cyan-400" />
              </div>

              {/* Logger Sink */}
              <div
                className={`rounded-xl border p-3.5 transition-all ${
                  packets.some((p) => p.stage === 'sink')
                    ? 'border-emerald-400 bg-emerald-500/15 shadow-[0_0_24px_-6px_rgba(16,185,129,0.6)]'
                    : 'border-slate-700/80 bg-slate-900/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">Logger Sink (k1)</span>
                  <AnimatePresence>
                    {packets
                      .filter((p) => p.stage === 'sink')
                      .map((p) => (
                        <motion.span
                          key={p.id}
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.7, opacity: 0 }}
                          className="rounded-full bg-emerald-400 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-950"
                        >
                          {p.txnId}
                        </motion.span>
                      ))}
                  </AnimatePresence>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Delivers ingested events to the console.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-1">
            <ArrowRight className="hidden h-6 w-6 text-cyan-400 lg:block" />
            <ArrowDown className="h-6 w-6 text-cyan-400 lg:hidden" />
          </div>

          {/* Column 3: Transaction Analysis */}
          <div
            className={`rounded-2xl border p-4 transition-all lg:col-span-2 ${
              packets.some((p) => p.stage === 'analysis')
                ? 'border-emerald-400 bg-emerald-500/15 shadow-[0_0_24px_-6px_rgba(16,185,129,0.5)]'
                : 'border-slate-800 bg-slate-900/70'
            }`}
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              Analysis
            </p>
            <div className="mt-3 flex items-center gap-2">
              <Cpu className="h-5 w-5 text-emerald-400" />
              <span className="text-sm font-semibold text-white">Transaction Analysis</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">Python Analysis Script</p>
            <div className="mt-3 rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 font-mono text-[11px] text-slate-300">
              Txns: {kpis.totalTransactions}
              <br />
              Sum: ₹{kpis.totalAmount.toLocaleString('en-IN')}
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Ingestion Flow */}
      <section>
        <div className="mb-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            End-to-End Walkthrough
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white">6-Step Ingestion Flow</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ingestionFlowSteps.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="glass-panel glass-panel-hover rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-blue-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-blue-300">
                    {item.step}
                  </span>
                  <Icon className="h-4 w-4 text-cyan-400" />
                </div>
                <h3 className="mt-3 text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                <div className="mt-3 truncate rounded-lg border border-slate-800 bg-slate-950/90 px-3 py-2 font-mono text-[11px] text-cyan-300">
                  {item.preview}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Flume Configuration & Simulated Agent Starter */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="glass-panel rounded-2xl p-5 sm:p-6 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-white">Flume Agent Configuration</h2>
              <p className="text-xs text-slate-400">Actual prototype configuration (`flume.conf`)</p>
            </div>
            <button
              onClick={handleCopyConfig}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy Config'}
            </button>
          </div>

          <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-[#040812] p-4 font-mono text-xs leading-relaxed text-cyan-300">
            <code>{FLUME_CONFIG_TEXT}</code>
          </pre>
        </div>

        <div className="glass-panel flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Agent Lifecycle Simulator</h2>
              <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                FRONTEND SIMULATION
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Simulates the initialization sequence of Flume agent <code className="text-cyan-300">a1</code> in the browser.
            </p>

            <div className="mt-4 space-y-2">
              {LIFECYCLE_STEPS.map((stage, idx) => {
                const completed = lifecycleIndex >= idx;
                const active = lifecycleIndex === idx;
                return (
                  <div
                    key={stage.id}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 font-mono text-xs transition-all ${
                      completed
                        ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                        : 'border-slate-800 bg-slate-900/60 text-slate-500'
                    }`}
                  >
                    <span>{stage.label}</span>
                    {completed ? (
                      <span className="flex items-center gap-1 text-[10px]">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            active ? 'bg-emerald-400 animate-ping' : 'bg-emerald-400'
                          }`}
                        />
                        OK
                      </span>
                    ) : (
                      <span className="text-[10px]">WAIT</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={startFlumeAgentSimulation}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110"
          >
            <Server className="h-4 w-4" />
            Start Flume Agent (Simulated)
          </button>
        </div>
      </section>

      {/* Proposed Extended Architecture */}
      <section className="glass-panel rounded-2xl border border-amber-500/30 bg-amber-950/10 p-6">
        <div className="flex flex-col justify-between gap-3 border-b border-amber-500/20 pb-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-400" />
              <h2 className="text-xl font-bold text-white">PROPOSED FUTURE ARCHITECTURE</h2>
            </div>
            <p className="mt-1 text-xs font-semibold text-amber-300">
              “Proposed Extension — Not Implemented in Current Prototype”
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-amber-300 sm:self-auto">
            <AlertTriangle className="h-3.5 w-3.5" /> Future Blueprint Only
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 items-center gap-3 md:grid-cols-7">
          {[
            {
              name: 'Apache Flume',
              role: 'Edge Log Collector',
              desc: 'Taildir source forwards events via Kafka Sink instead of Logger Sink.',
              tag: 'Implemented Base',
            },
            {
              name: 'Apache Kafka',
              role: 'Distributed Event Bus',
              desc: 'Partitioned, replicated topic buffer for durable, replayable streaming.',
              tag: 'Proposed',
            },
            {
              name: 'Spark Structured Streaming',
              role: 'Real-Time Engine',
              desc: 'Stateful windowed aggregations, anomaly & ML fraud scoring.',
              tag: 'Proposed',
            },
            {
              name: 'HDFS / Cassandra',
              role: 'Scalable Storage',
              desc: 'Cold audit archive (HDFS) + low-latency operational store (Cassandra).',
              tag: 'Proposed',
            },
          ].map((comp, idx) => (
            <React.Fragment key={comp.name}>
              <div className="rounded-xl border border-amber-500/25 bg-slate-900/80 p-4 md:col-span-1 lg:col-span-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <Database className="h-4 w-4 shrink-0 text-amber-400" />
                  <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-300">
                    {comp.tag}
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm font-semibold text-white">{comp.name}</h3>
                <p className="font-mono text-[10px] text-cyan-300">{comp.role}</p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">{comp.desc}</p>
              </div>
              {idx < 3 && (
                <div className="flex justify-center">
                  <ArrowRight className="hidden h-5 w-5 text-amber-400/70 md:block" />
                  <ArrowDown className="h-5 w-5 text-amber-400/70 md:hidden" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>
    </div>
  );
};
