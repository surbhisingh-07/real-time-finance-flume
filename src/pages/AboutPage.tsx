import React from 'react';
import { Award, BookOpen, GraduationCap, Users } from 'lucide-react';
import { TEAM_INFO } from '../data/projectData';

export const AboutPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="glass-panel rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-cyan-400">
          <GraduationCap className="h-5 w-5" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider">
            Mini Project | {TEAM_INFO.university}
          </span>
        </div>

        <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          {TEAM_INFO.projectTitle}
        </h1>
        <p className="mt-2 text-sm font-medium text-blue-300">{TEAM_INFO.department}</p>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Team Members */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
              <Users className="h-4 w-4 text-cyan-400" />
              Project Team
            </div>
            <ul className="mt-3 space-y-2">
              {TEAM_INFO.members.map((member, idx) => (
                <li
                  key={member}
                  className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-950/60 px-3.5 py-2 text-sm text-slate-100"
                >
                  <span>{member}</span>
                  <span className="font-mono text-[11px] text-slate-500">0{idx + 1}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Guide & Scope */}
          <div className="flex flex-col justify-between gap-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <Award className="h-4 w-4 text-emerald-400" />
                Project Guide
              </div>
              <p className="mt-3 text-base font-semibold text-white">{TEAM_INFO.guide}</p>
              <p className="mt-1 text-xs text-slate-400">{TEAM_INFO.university}</p>
            </div>

            <div className="rounded-xl border border-blue-500/25 bg-blue-500/5 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <BookOpen className="h-4 w-4" />
                Academic Prototype Summary
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Demonstrates real-time financial log ingestion using{' '}
                <code className="text-cyan-300">
                  Python Generator → transactions.log → Flume Exec Source → Memory Channel → Logger Sink → Python Analysis
                </code>
                . All dashboard streams and metrics run as an interactive simulation for academic demonstration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
