import React from 'react';
import { Activity, BarChart3, CheckCircle2, Cpu, GitBranch, Layers } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

export const AboutPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="glass-panel rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-cyan-400">
          <Activity className="h-5 w-5" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider">
            About The Project
          </span>
        </div>

        <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          {PROJECT_INFO.projectTitle}
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
          {PROJECT_INFO.description}
        </p>

        {/* Pipeline Banner */}
        <div className="mt-6 rounded-xl border border-cyan-500/25 bg-slate-900/75 p-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
            Implemented Ingestion Pipeline
          </p>
          <p className="mt-1.5 font-mono text-xs text-slate-200 sm:text-sm">
            {PROJECT_INFO.pipeline}
          </p>
        </div>

        {/* Core Capabilities & Architecture Summary */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-200">
              <Layers className="h-4 w-4 text-cyan-400" />
              Core Architecture & Highlights
            </div>
            <ul className="mt-3 space-y-2.5">
              {PROJECT_INFO.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-200">
                <BarChart3 className="h-4 w-4 text-blue-400" />
                Real-Time Financial Monitoring
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                Tracks transaction volume, ticket averages, and payment statuses across UPI, Card,
                ATM, Bank Transfer, and Mobile Banking channels as new events arrive in the stream.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-200">
                <GitBranch className="h-4 w-4 text-amber-400" />
                Extensibility & Future Scaling
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                Designed with clear separation between the implemented Flume ingestion pipeline and
                proposed enterprise extensions including Apache Kafka, Spark Structured Streaming,
                HDFS/Cassandra storage, and ML-based fraud intelligence.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 rounded-xl border border-slate-800/80 bg-slate-950/60 px-4 py-3 text-xs text-slate-400">
          <Cpu className="h-4 w-4 shrink-0 text-cyan-400" />
          <span>
            Built with React, TypeScript, Vite, Tailwind CSS, Recharts, Framer Motion, and Node.js/Express.
          </span>
        </div>
      </div>
    </div>
  );
};
