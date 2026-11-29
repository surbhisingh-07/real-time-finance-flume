import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, FlaskConical, Play } from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { TEST_CASES } from '../data/projectData';

export const TestingPage: React.FC = () => {
  const { pushToast, triggerPacketAnimation, injectMalformedRecord, startFlumeAgentSimulation } =
    useSimulation();
  const [ranTests, setRanTests] = useState<Record<string, boolean>>({});

  const runTestSimulation = (tcId: string, title: string, status: 'PASS' | 'WARNING') => {
    setRanTests((prev) => ({ ...prev, [tcId]: true }));

    if (tcId === 'TC1') {
      startFlumeAgentSimulation();
    } else if (tcId === 'TC4') {
      injectMalformedRecord();
    } else {
      triggerPacketAnimation(tcId, title, status === 'PASS' ? 'SUCCESS' : 'PENDING');
      pushToast({
        title: `${tcId}: ${status}`,
        subtitle: title,
        status: status === 'PASS' ? 'SUCCESS' : 'WARNING',
      });
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-cyan-400" />
            <h1 className="text-2xl font-bold text-white">Testing & Reliability</h1>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Prototype validation scenarios covering startup, event delivery, ordering, malformed data, restart behavior, and channel capacity.
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-emerald-300">
            4 PASS
          </span>
          <span className="rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-amber-300">
            2 WARNING
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {TEST_CASES.map((tc) => {
          const isPass = tc.status === 'PASS';
          const wasRun = ranTests[tc.id];
          return (
            <div key={tc.id} className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-lg border border-blue-500/30 bg-blue-500/15 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300">
                      {tc.id}
                    </span>
                    <h2 className="text-base font-semibold text-white">{tc.title}</h2>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                      isPass
                        ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300'
                        : 'border-amber-500/35 bg-amber-500/15 text-amber-300'
                    }`}
                  >
                    {isPass ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : (
                      <AlertTriangle className="h-3 w-3" />
                    )}
                    {tc.status}
                  </span>
                </div>

                <div className="mt-3 rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 font-mono text-[11px] text-slate-300">
                  {tc.commandOrAction}
                </div>

                <div className="mt-4 space-y-2 text-xs">
                  <div>
                    <span className="font-semibold text-slate-300">Expected: </span>
                    <span className="text-slate-400">{tc.expected}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-300">Observed: </span>
                    <span className="text-slate-400">{tc.observed}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
                <span className="text-[11px] text-slate-500">{tc.notes}</span>
                <button
                  onClick={() => runTestSimulation(tc.id, tc.title, tc.status)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-[11px] font-semibold text-cyan-300 hover:bg-cyan-500/20"
                >
                  <Play className="h-3 w-3 fill-current" />
                  {wasRun ? 'Re-run' : 'Simulate'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
