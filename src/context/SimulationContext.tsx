import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  BASELINE_TRANSACTIONS,
  formatINR,
  formatTimeNow,
  generateSimulatedTransaction,
} from '../data/projectData';
import type {
  FlumeLifecycleStage,
  FlumePacket,
  PageId,
  ToastMessage,
  Transaction,
  TransactionStatus,
  TransactionType,
} from '../types/transaction';

interface SimulationContextValue {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  transactions: Transaction[];
  malformedLogs: string[];
  isStreaming: boolean;
  setIsStreaming: (val: boolean) => void;
  toggleStreaming: () => void;
  generateManualTransaction: (input: {
    customerId: string;
    amount: number;
    type: TransactionType;
    status: TransactionStatus;
  }) => Transaction;
  injectMalformedRecord: () => void;
  resetToBaseline: () => void;
  packets: FlumePacket[];
  triggerPacketAnimation: (txnId: string, label: string, status: TransactionStatus) => void;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  channelEvents: number;
  channelCapacity: number;
  flumeLifecycle: FlumeLifecycleStage;
  startFlumeAgentSimulation: () => void;
  sinkLogs: string[];
  kpis: {
    totalTransactions: number;
    totalAmount: number;
    averageAmount: number;
    successCount: number;
    failedCount: number;
    pendingCount: number;
  };
}

const SimulationContext = createContext<SimulationContextValue | null>(null);

const INITIAL_SINK_LOGS = BASELINE_TRANSACTIONS.map(
  (t) =>
    `INFO sink.LoggerSink: Event: { headers:{} body: ${t.id} | ${t.customerId} | ₹${t.amount.toLocaleString('en-IN')} | ${t.type} | ${t.status} }`
);

const VALID_PAGES: PageId[] = [
  'home',
  'dashboard',
  'architecture',
  'analytics',
  'simulator',
  'testing',
  'future-work',
  'about',
];

function getInitialPage(): PageId {
  const param = new URLSearchParams(window.location.search).get('page') as PageId | null;
  return param && VALID_PAGES.includes(param) ? param : 'home';
}

export const SimulationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePage, setActivePageState] = useState<PageId>(getInitialPage);
  const [transactions, setTransactions] = useState<Transaction[]>(BASELINE_TRANSACTIONS);
  const [malformedLogs, setMalformedLogs] = useState<string[]>([]);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [packets, setPackets] = useState<FlumePacket[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [channelEvents, setChannelEvents] = useState<number>(5);
  const [flumeLifecycle, setFlumeLifecycle] = useState<FlumeLifecycleStage>('STREAMING_ACTIVE');
  const [sinkLogs, setSinkLogs] = useState<string[]>(INITIAL_SINK_LOGS);

  const nextIndexRef = useRef<number>(BASELINE_TRANSACTIONS.length + 1);
  const hasAutoStartedOnDashboardRef = useRef<boolean>(false);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [{ ...toast, id }, ...prev].slice(0, 4));
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const triggerPacketAnimation = useCallback(
    (txnId: string, label: string, status: TransactionStatus) => {
      const packetId = `pkt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setPackets((prev) => [
        ...prev.slice(-6),
        { id: packetId, txnId, label, status, stage: 'source', createdAt: Date.now() },
      ]);

      setChannelEvents((prev) => Math.min(1000, prev + 8));

      window.setTimeout(() => {
        setPackets((prev) =>
          prev.map((p) => (p.id === packetId ? { ...p, stage: 'channel' } : p))
        );
      }, 360);

      window.setTimeout(() => {
        setPackets((prev) =>
          prev.map((p) => (p.id === packetId ? { ...p, stage: 'sink' } : p))
        );
        setChannelEvents((prev) => Math.max(4, prev - 6));
      }, 780);

      window.setTimeout(() => {
        setPackets((prev) =>
          prev.map((p) => (p.id === packetId ? { ...p, stage: 'analysis' } : p))
        );
      }, 1180);

      window.setTimeout(() => {
        setPackets((prev) => prev.filter((p) => p.id !== packetId));
      }, 1750);
    },
    []
  );

  const appendTransaction = useCallback(
    (txn: Transaction, showToast = true) => {
      setTransactions((prev) => [...prev, txn]);
      setSinkLogs((prev) => [
        ...prev.slice(-19),
        `INFO sink.LoggerSink: Event: { headers:{} body: ${txn.id} | ${txn.customerId} | ${formatINR(txn.amount)} | ${txn.type} | ${txn.status} }`,
      ]);
      triggerPacketAnimation(txn.id, `${txn.id} · ${formatINR(txn.amount)}`, txn.status);

      if (showToast) {
        pushToast({
          title: 'New Transaction Received',
          subtitle: `${txn.id} · ${formatINR(txn.amount)} · ${txn.type}`,
          status: txn.status,
        });
      }
    },
    [pushToast, triggerPacketAnimation]
  );

  const generateManualTransaction = useCallback(
    (input: {
      customerId: string;
      amount: number;
      type: TransactionType;
      status: TransactionStatus;
    }) => {
      const idx = nextIndexRef.current++;
      const id = `TXN${String(idx).padStart(3, '0')}`;
      const timestamp = formatTimeNow();
      const customerId = input.customerId.trim() || `CUST${100 + idx}`;
      const amount = Math.max(1, Math.round(input.amount));

      const txn: Transaction = {
        id,
        customerId,
        amount,
        timestamp,
        type: input.type,
        status: input.status,
        rawLogLine: `${id},${customerId},${amount},${timestamp},${input.type},${input.status}`,
      };

      appendTransaction(txn, true);

      // Optional non-blocking sync with local Express server if running
      fetch('/api/transactions/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(txn),
      }).catch(() => {
        // Standalone frontend simulation mode works without Express server
      });

      return txn;
    },
    [appendTransaction]
  );

  const injectMalformedRecord = useCallback(() => {
    const timestamp = formatTimeNow();
    const badLine = `CORRUPT_LOG,${timestamp},INVALID_AMT,???,NULL`;
    setMalformedLogs((prev) => [...prev, badLine]);
    setSinkLogs((prev) => [
      ...prev.slice(-19),
      `INFO sink.LoggerSink: Event: { headers:{} body: ${badLine} }`,
      `WARN analysis.Parser: Skipped malformed record safely (TC4 verified)`,
    ]);
    triggerPacketAnimation('MALFORMED', 'Raw Bytes (Skipped)', 'FAILED');
    pushToast({
      title: 'Malformed Record Injected (TC4)',
      subtitle: 'Passed through Flume Logger Sink; safely ignored by Python Analysis',
      status: 'WARNING',
    });
  }, [pushToast, triggerPacketAnimation]);

  const resetToBaseline = useCallback(() => {
    setIsStreaming(false);
    setTransactions(BASELINE_TRANSACTIONS);
    setMalformedLogs([]);
    setChannelEvents(5);
    setSinkLogs(INITIAL_SINK_LOGS);
    nextIndexRef.current = BASELINE_TRANSACTIONS.length + 1;
    pushToast({
      title: 'Reset to Baseline Dataset',
      subtitle: 'Restored 5 sample records (₹1,43,700 total · ₹28,740 avg)',
      status: 'INFO',
    });
  }, [pushToast]);

  const setActivePage = useCallback((page: PageId) => {
    setActivePageState(page);
    const url = new URL(window.location.href);
    url.searchParams.set('page', page);
    window.history.replaceState({}, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Start simulated live stream gently after first visit to live dashboard or analytics
    if ((page === 'dashboard' || page === 'analytics') && !hasAutoStartedOnDashboardRef.current) {
      hasAutoStartedOnDashboardRef.current = true;
      window.setTimeout(() => {
        setIsStreaming(true);
      }, 2200);
    }
  }, []);

  const toggleStreaming = useCallback(() => {
    setIsStreaming((prev) => {
      const next = !prev;
      pushToast({
        title: next ? 'Auto Stream Activated' : 'Auto Stream Paused',
        subtitle: next
          ? 'Simulated transactions arriving every 1.6s'
          : 'Live ingestion paused — manual generation still active',
        status: 'INFO',
      });
      return next;
    });
  }, [pushToast]);

  const startFlumeAgentSimulation = useCallback(() => {
    setFlumeLifecycle('STARTING');
    window.setTimeout(() => setFlumeLifecycle('SOURCE_CONNECTED'), 550);
    window.setTimeout(() => setFlumeLifecycle('CHANNEL_READY'), 1100);
    window.setTimeout(() => setFlumeLifecycle('SINK_CONNECTED'), 1650);
    window.setTimeout(() => {
      setFlumeLifecycle('STREAMING_ACTIVE');
      pushToast({
        title: 'Simulated Flume Agent Ready',
        subtitle: 'Exec Source → Memory Channel → Logger Sink active (Frontend Simulation)',
        status: 'SUCCESS',
      });
    }, 2200);
  }, [pushToast]);

  // Real-time simulated stream interval (every 1.6 seconds)
  useEffect(() => {
    if (!isStreaming) return;

    const timer = window.setInterval(() => {
      const idx = nextIndexRef.current++;
      const sim = generateSimulatedTransaction(idx);
      const txn: Transaction = {
        ...sim,
        rawLogLine: `${sim.id},${sim.customerId},${sim.amount},${sim.timestamp},${sim.type},${sim.status}`,
      };
      appendTransaction(txn, true);
    }, 1600);

    return () => window.clearInterval(timer);
  }, [isStreaming, appendTransaction]);

  const kpis = useMemo(() => {
    const totalTransactions = transactions.length;
    const totalAmount = transactions.reduce((sum, t) => sum + t.amount, 0);
    const averageAmount = totalTransactions > 0 ? Math.round(totalAmount / totalTransactions) : 0;
    const successCount = transactions.filter((t) => t.status === 'SUCCESS').length;
    const failedCount = transactions.filter((t) => t.status === 'FAILED').length;
    const pendingCount = transactions.filter((t) => t.status === 'PENDING').length;

    return {
      totalTransactions,
      totalAmount,
      averageAmount,
      successCount,
      failedCount,
      pendingCount,
    };
  }, [transactions]);

  const value: SimulationContextValue = {
    activePage,
    setActivePage,
    transactions,
    malformedLogs,
    isStreaming,
    setIsStreaming,
    toggleStreaming,
    generateManualTransaction,
    injectMalformedRecord,
    resetToBaseline,
    packets,
    triggerPacketAnimation,
    toasts,
    dismissToast,
    pushToast,
    channelEvents,
    channelCapacity: 1000,
    flumeLifecycle,
    startFlumeAgentSimulation,
    sinkLogs,
    kpis,
  };

  return <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>;
};

export function useSimulation(): SimulationContextValue {
  const ctx = useContext(SimulationContext);
  if (!ctx) {
    throw new Error('useSimulation must be used inside SimulationProvider');
  }
  return ctx;
}
