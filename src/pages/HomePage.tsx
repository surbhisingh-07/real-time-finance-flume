import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Play,
  Server,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { FOUR_VS, PROJECT_OBJECTIVES, TECH_COMPARISON } from '../data/projectData';

const FLOATING_CARDS = [
  { id: 'TXN001', amount: '₹2,500', type: 'UPI', status: 'SUCCESS', color: 'text-emerald-400 border-emerald-500/30' },
  { id: 'TXN002', amount: '₹15,000', type: 'TRANSFER', status: 'SUCCESS', color: 'text-emerald-400 border-emerald-500/30' },
  { id: 'TXN003', amount: '₹50,000', type: 'CARD', status: 'FAILED', color: 'text-rose-400 border-rose-500/30' },
];

export const HomePage: React.FC = () => {
  const { setActivePage } = useSimulation();

  return (
    <div className="space-y-20 pb-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-14 sm:pt-16 sm:pb-20">
        {/* Animated Ambient Data Stream Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]" />
          <div className="absolute top-20 right-1/5 h-80 w-80 rounded-full bg-cyan-500/10 blur-[110px]" />
          {/* Animated stream lines */}
          {[0, 1, 2].map((track) => (
            <motion.div
              key={track}
              initial={{ x: '-20%', opacity: 0 }}
              animate={{ x: '120%', opacity: [0, 0.7, 0.7, 0] }}
              transition={{
                duration: 4.5 + track * 1.1,
                repeat: Infinity,
                delay: track * 1.3,
                ease: 'linear',
              }}
              style={{ top: `${24 + track * 26}%` }}
              className="absolute h-[1px] w-48 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                Academic Simulation / Prototype · Sapthagiri NPS University
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
                Real-Time Data Analysis for{' '}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-sky-400 bg-clip-text text-transparent">
                  Finance & Banking
                </span>
              </h1>

              <p className="mt-3 text-lg font-medium text-cyan-300/90 sm:text-xl">
                Streaming Transaction Ingestion with Apache Flume
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                An academic prototype demonstrating real-time ingestion and analysis of financial
                transaction data using Apache Flume’s Source–Channel–Sink architecture.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={() => setActivePage('dashboard')}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Launch Live Dashboard
                </button>
                <button
                  onClick={() => setActivePage('architecture')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-cyan-500/40 hover:bg-slate-800/80"
                >
                  Explore Architecture
                  <ArrowRight className="h-4 w-4 text-cyan-400" />
                </button>
              </div>

              {/* Actual Implemented Scope Banner */}
              <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Implemented Prototype Pipeline
                </p>
                <p className="mt-1 font-mono text-xs text-cyan-300">
                  Python Generator → transactions.log → Flume Exec Source → Memory Channel → Logger Sink → Python Analysis
                </p>
              </div>
            </div>

            {/* Visual Data-Stream Graphic & Floating Transaction Cards */}
            <div className="lg:col-span-5">
              <div className="glass-panel relative rounded-2xl p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="font-mono text-xs font-semibold text-slate-300">
                    STREAM TOPOLOGY PREVIEW
                  </span>
                  <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
                    PROTOTYPE MODE
                  </span>
                </div>

                {/* Transaction Sources -> Flume -> Processing -> Storage */}
                <div className="space-y-3">
                  {[
                    {
                      step: 'Transaction Sources',
                      detail: 'Python Generator → transactions.log',
                      badge: 'Active',
                      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
                      icon: Activity,
                    },
                    {
                      step: 'Apache Flume',
                      detail: 'Exec Source → Memory Channel → Logger Sink',
                      badge: 'Implemented',
                      badgeColor: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/30',
                      icon: Layers,
                    },
                    {
                      step: 'Processing',
                      detail: 'Python Summary Script (Spark Proposed)',
                      badge: 'Script / Future',
                      badgeColor: 'text-blue-300 bg-blue-500/10 border-blue-500/30',
                      icon: Cpu,
                    },
                    {
                      step: 'Storage',
                      detail: 'Console Logs (HDFS / Cassandra Proposed)',
                      badge: 'Proposed Ext.',
                      badgeColor: 'text-amber-300 bg-amber-500/10 border-amber-500/30',
                      icon: Database,
                    },
                  ].map((node, i) => {
                    const Icon = node.icon;
                    return (
                      <div key={node.step} className="relative">
                        <div className="flex items-center justify-between rounded-xl border border-slate-800/90 bg-slate-900/75 p-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-cyan-400">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-white">{node.step}</p>
                              <p className="font-mono text-[11px] text-slate-400">{node.detail}</p>
                            </div>
                          </div>
                          <span
                            className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${node.badgeColor}`}
                          >
                            {node.badge}
                          </span>
                        </div>
                        {i < 3 && (
                          <div className="mx-auto flex h-4 w-px items-center justify-center bg-gradient-to-b from-cyan-400/60 to-blue-500/20">
                            <motion.div
                              animate={{ y: [-4, 6] }}
                              transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.25 }}
                              className="h-1.5 w-1.5 rounded-full bg-cyan-400"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Floating Sample Transaction Cards */}
                <div className="mt-5 space-y-2 border-t border-slate-800 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Sample Ingested Events
                  </p>
                  {FLOATING_CARDS.map((card, idx) => (
                    <motion.div
                      key={card.id}
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 3 + idx * 0.6, repeat: Infinity, ease: 'easeInOut' }}
                      className={`flex items-center justify-between rounded-lg border bg-slate-950/80 px-3 py-2 font-mono text-xs ${card.color}`}
                    >
                      <span className="text-slate-200">
                        {card.id} <span className="text-slate-600">|</span> {card.amount}{' '}
                        <span className="text-slate-600">|</span> {card.type}
                      </span>
                      <span className="font-semibold">{card.status}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Objectives */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Scope & Goals
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">Project Objectives</h2>
          </div>
          <p className="text-xs text-slate-400">
            Academic prototype focused on real-time financial log ingestion
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECT_OBJECTIVES.map((obj) => (
            <div key={obj.number} className="glass-panel glass-panel-hover rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-cyan-400">{obj.number}</span>
                <CheckCircle2 className="h-4 w-4 text-blue-400/70" />
              </div>
              <h3 className="mt-3 text-base font-semibold text-white">{obj.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{obj.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Real-Time Analysis? (4Vs + Batch vs Real-Time) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Big Data Characteristics
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            Why Real-Time Analysis?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FOUR_VS.map((item) => (
            <div key={item.key} className="glass-panel glass-panel-hover rounded-2xl p-5">
              <span
                className={`inline-block rounded-md border px-2.5 py-1 font-mono text-xs font-bold ${item.accent}`}
              >
                {item.key}
              </span>
              <p className="mt-3 text-xs font-mono text-slate-400">{item.metric}</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Batch vs Real-Time Comparison */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="glass-panel rounded-2xl border border-slate-800 p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-400" />
                <h3 className="text-sm font-semibold text-white">Batch Processing</h3>
              </div>
              <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                HIGH LATENCY
              </span>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
              {['Data', 'Wait', 'Process', 'Analyze'].map((step, i) => (
                <React.Fragment key={step}>
                  <span className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-slate-300">
                    {step}
                  </span>
                  {i < 3 && <ArrowRight className="h-3.5 w-3.5 text-slate-600" />}
                </React.Fragment>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Events accumulate over hours before analysis begins — delaying visibility into failed payments.
            </p>
          </div>

          <div className="glass-panel rounded-2xl border border-cyan-500/30 p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-cyan-400" />
                <h3 className="text-sm font-semibold text-white">Real-Time Processing</h3>
              </div>
              <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                STREAMING INGESTION
              </span>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
              {['Data', 'Ingest', 'Process', 'Monitor'].map((step, i) => (
                <React.Fragment key={step}>
                  <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-cyan-200">
                    {step}
                  </span>
                  {i < 3 && <ArrowRight className="h-3.5 w-3.5 text-cyan-500" />}
                </React.Fragment>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-300">
              Apache Flume tails transaction logs continuously as events are written for immediate monitoring.
            </p>
          </div>
        </div>
      </section>

      {/* Technology Comparison */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Ingestion Stack Evaluation
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Technology Comparison
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
            <Server className="h-3.5 w-3.5" /> Apache Flume selected for prototype
          </span>
        </div>

        <div className="glass-panel overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/70 font-mono text-xs uppercase text-slate-400">
                  <th className="px-5 py-3.5">Technology</th>
                  <th className="px-5 py-3.5">Primary Purpose</th>
                  <th className="px-5 py-3.5">Architecture Model</th>
                  <th className="px-5 py-3.5">Project Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {TECH_COMPARISON.map((row) => (
                  <tr
                    key={row.technology}
                    className={
                      row.selected
                        ? 'bg-blue-500/10 text-white'
                        : 'text-slate-300 hover:bg-slate-900/40'
                    }
                  >
                    <td className="px-5 py-4 font-semibold">
                      <div className="flex items-center gap-2">
                        {row.selected ? (
                          <GitBranch className="h-4 w-4 text-cyan-400" />
                        ) : (
                          <ShieldAlert className="h-4 w-4 text-slate-500" />
                        )}
                        <span>{row.technology}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs sm:text-sm">{row.purpose}</td>
                    <td className="px-5 py-4 font-mono text-xs text-slate-400">{row.model}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                          row.selected
                            ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                            : 'border-slate-700 bg-slate-800/70 text-slate-400'
                        }`}
                      >
                        {row.prototypeRole}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
