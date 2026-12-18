import type { Transaction, TransactionStatus, TransactionType } from '../types/transaction';

export const BASELINE_TRANSACTIONS: Transaction[] = [
  {
    id: 'TXN001',
    customerId: 'CUST101',
    amount: 2500,
    timestamp: '10:32:15',
    type: 'UPI',
    status: 'SUCCESS',
    rawLogLine: 'TXN001,CUST101,2500,10:32:15,UPI,SUCCESS',
  },
  {
    id: 'TXN002',
    customerId: 'CUST102',
    amount: 15000,
    timestamp: '10:32:16',
    type: 'TRANSFER',
    status: 'SUCCESS',
    rawLogLine: 'TXN002,CUST102,15000,10:32:16,TRANSFER,SUCCESS',
  },
  {
    id: 'TXN003',
    customerId: 'CUST103',
    amount: 50000,
    timestamp: '10:32:17',
    type: 'CARD',
    status: 'FAILED',
    rawLogLine: 'TXN003,CUST103,50000,10:32:17,CARD,FAILED',
  },
  {
    id: 'TXN004',
    customerId: 'CUST104',
    amount: 1200,
    timestamp: '10:32:18',
    type: 'UPI',
    status: 'SUCCESS',
    rawLogLine: 'TXN004,CUST104,1200,10:32:18,UPI,SUCCESS',
  },
  {
    id: 'TXN005',
    customerId: 'CUST105',
    amount: 75000,
    timestamp: '10:32:19',
    type: 'TRANSFER',
    status: 'PENDING',
    rawLogLine: 'TXN005,CUST105,75000,10:32:19,TRANSFER,PENDING',
  },
];

export const FLUME_CONFIG_TEXT = `a1.sources.s1.type = exec
a1.sources.s1.command = tail -F transactions.log
a1.sources.s1.channels = c1

a1.channels.c1.type = memory
a1.channels.c1.capacity = 1000
a1.channels.c1.transactionCapacity = 100

a1.sinks.k1.type = logger
a1.sinks.k1.channel = c1`;

export const PROJECT_OBJECTIVES = [
  {
    number: '01',
    title: 'Real-Time Ingestion Pipeline',
    description: 'Design a real-time ingestion system using Apache Flume’s Source–Channel–Sink architecture.',
  },
  {
    number: '02',
    title: 'Multi-Source Data Collection',
    description: 'Collect structured and semi-structured event logs from multiple financial sources.',
  },
  {
    number: '03',
    title: 'Continuous Event Transfer',
    description: 'Transfer continuous transaction records reliably from log files for downstream processing.',
  },
  {
    number: '04',
    title: 'Ecosystem Integration Readiness',
    description: 'Demonstrate architectural integration possibilities with Apache Kafka, Spark, and Hadoop.',
  },
  {
    number: '05',
    title: 'Transaction Monitoring & Analytics',
    description: 'Support real-time transaction status monitoring, volume tracking, and summary analysis.',
  },
  {
    number: '06',
    title: 'Scalable Architecture Blueprint',
    description: 'Provide a modular, extensible architecture that scales from single-node prototypes to distributed clusters.',
  },
];

export const FOUR_VS = [
  {
    key: 'VOLUME',
    title: 'Volume',
    description: 'Millions of financial transactions can be generated every day across UPI, cards, ATMs, and transfers.',
    metric: '10M+ daily events',
    accent: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
  },
  {
    key: 'VELOCITY',
    title: 'Velocity',
    description: 'The operational value of transaction data decreases sharply when ingestion and analysis are delayed.',
    metric: 'Sub-second ingestion',
    accent: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  },
  {
    key: 'VARIETY',
    title: 'Variety',
    description: 'Data originates from transaction logs, payment gateways, banking applications, and ATM switch records.',
    metric: '5+ payment channels',
    accent: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
  },
  {
    key: 'VERACITY',
    title: 'Veracity',
    description: 'Financial streams may contain duplicate, incomplete, or malformed records requiring defensive parsing.',
    metric: 'Validation & filtering',
    accent: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
  },
];

export const TECH_COMPARISON = [
  {
    technology: 'Apache Flume',
    purpose: 'Collect and move log/event data',
    model: 'Agent-based (Source → Channel → Sink)',
    prototypeRole: 'Selected for Prototype',
    selected: true,
  },
  {
    technology: 'Apache Kafka',
    purpose: 'Distributed event streaming',
    model: 'Pub-Sub distributed commit log',
    prototypeRole: 'Proposed Extension (Phase 2)',
    selected: false,
  },
  {
    technology: 'Apache NiFi',
    purpose: 'Visual data-flow automation',
    model: 'Flow-based programming GUI',
    prototypeRole: 'Evaluated Alternative',
    selected: false,
  },
  {
    technology: 'Logstash',
    purpose: 'Log collection and transformation',
    model: 'Input → Filter → Output pipeline',
    prototypeRole: 'Evaluated Alternative',
    selected: false,
  },
];

export interface TestCaseItem {
  id: string;
  title: string;
  commandOrAction: string;
  expected: string;
  observed: string;
  status: 'PASS' | 'WARNING';
  notes: string;
}

export const TEST_CASES: TestCaseItem[] = [
  {
    id: 'TC1',
    title: 'Start the Flume agent',
    commandOrAction: 'flume-ng agent --conf conf --conf-file flume.conf --name a1',
    expected: 'Exec Source, Memory Channel, and Logger Sink initialize successfully.',
    observed: 'Agent a1 started; s1, c1, and k1 bound without configuration errors.',
    status: 'PASS',
    notes: 'Verified clean startup in prototype configuration.',
  },
  {
    id: 'TC2',
    title: 'Append one transaction',
    commandOrAction: 'Echo 1 record into transactions.log',
    expected: 'Record appears immediately as a Flume event at the Logger Sink.',
    observed: 'Event payload captured via tail -F and logged at sink console.',
    status: 'PASS',
    notes: 'Confirms end-to-end Source → Channel → Sink connectivity.',
  },
  {
    id: 'TC3',
    title: 'Generate 5 records',
    commandOrAction: 'Run Python generator for TXN001–TXN005',
    expected: 'All five records appear in written chronological order.',
    observed: 'TXN001 through TXN005 ingested sequentially (Total: ₹143,700).',
    status: 'PASS',
    notes: 'FIFO ordering preserved across single-channel pipeline.',
  },
  {
    id: 'TC4',
    title: 'Malformed record injection',
    commandOrAction: 'Append corrupted line (e.g. BAD_ROW|INVALID_AMT) to transactions.log',
    expected: 'Passed through Flume as raw bytes, ignored safely by Python analysis script.',
    observed: 'Flume transported event; Python parser skipped malformed line without crashing.',
    status: 'PASS',
    notes: 'Demonstrates schema-agnostic transport + defensive downstream parsing.',
  },
  {
    id: 'TC5',
    title: 'Stop and restart agent',
    commandOrAction: 'Terminate agent a1 while appending, then restart Exec Source',
    expected: 'Exec Source (tail -F) may repeat recent tail lines or miss records written while offline.',
    observed: 'Known Exec Source limitation confirmed during restart simulation.',
    status: 'WARNING',
    notes: 'Production systems replace Exec Source with Taildir Source + Kafka.',
  },
  {
    id: 'TC6',
    title: 'Input faster than sink',
    commandOrAction: 'Burst event rate exceeding sink drain throughput',
    expected: 'Memory Channel buffers events up to capacity (1000) and applies backpressure/overflow risk.',
    observed: 'Channel utilization climbed toward 1000-event ceiling under burst load.',
    status: 'WARNING',
    notes: 'Memory Channel is volatile; File Channel or Kafka recommended for durability.',
  },
];

export const LIMITATIONS = [
  'Apache Flume handles data ingestion and transport only — it does not perform complex stream analytics.',
  'Memory Channel stores events in RAM and can lose buffered events if the agent crashes or restarts.',
  'No real-time ML or rule-based fraud detection is implemented in the current prototype.',
  'Only five core sample records (₹143,700 total) were used for the baseline demonstrated dataset.',
  'No high-throughput load or stress benchmark was conducted against production banking traffic.',
  'Production security controls (TLS encryption, RBAC, data masking) are not implemented.',
];

export const FUTURE_ROADMAP = [
  {
    phase: 'Phase 1',
    title: 'Current Prototype',
    pipeline: 'Python → Flume → Logger',
    status: 'Implemented',
    description:
      'Exec Source tails transactions.log, buffers in Memory Channel (1000 cap), outputs via Logger Sink, and summarizes via Python script.',
  },
  {
    phase: 'Phase 2',
    title: 'Reliable Streaming',
    pipeline: 'Flume → Apache Kafka',
    status: 'Proposed',
    description:
      'Introduce Kafka Sink and partitioned topics for durable, fault-tolerant event decoupling and replayability.',
  },
  {
    phase: 'Phase 3',
    title: 'Real-Time Processing',
    pipeline: 'Kafka → Spark Structured Streaming',
    status: 'Proposed',
    description:
      'Perform windowed aggregations, velocity checks, and continuous stateful analytics with micro-batch or continuous processing.',
  },
  {
    phase: 'Phase 4',
    title: 'Distributed Storage',
    pipeline: 'Spark → HDFS / Cassandra',
    status: 'Proposed',
    description:
      'Persist historical audit ledgers to HDFS and low-latency operational transaction lookups to Apache Cassandra.',
  },
  {
    phase: 'Phase 5',
    title: 'Fraud Intelligence',
    pipeline: 'Rule Engine + ML Models',
    status: 'Proposed',
    description:
      'Add anomaly scoring, velocity rules, and supervised fraud classification on enriched transaction streams.',
  },
  {
    phase: 'Phase 6',
    title: 'Production Security',
    pipeline: 'Governance & Compliance',
    status: 'Proposed',
    description:
      'Implement TLS in-transit encryption, Role-Based Access Control (RBAC), PAN/PII data masking, and centralized monitoring.',
  },
];

export const PROJECT_INFO = {
  projectTitle:
    'Design and Implementation of Real-Time Data Analysis for Finance and Banking on Apache Flume',
  pipeline:
    'Python Transaction Generator → transactions.log → Apache Flume Exec Source → Memory Channel → Logger Sink → Python Analysis',
  description:
    'BankPulse demonstrates how high-velocity financial transaction streams can be ingested, buffered, monitored, and analyzed in real time using Apache Flume’s Source–Channel–Sink architecture.',
  highlights: [
    'Continuous log tailing via Flume Exec Source (tail -F transactions.log)',
    'In-memory buffering via Memory Channel (Capacity: 1000, Transaction Capacity: 100)',
    'Console event delivery through Logger Sink with Python summary aggregation',
    'Interactive Live Monitor, Recharts analytics, Transaction Simulator, and Test Suite',
  ],
};

const RANDOM_TYPES: TransactionType[] = ['UPI', 'CARD', 'ATM', 'TRANSFER', 'MOBILE BANKING'];
const AMOUNT_PRESETS: Record<TransactionType, number[]> = {
  UPI: [450, 850, 1200, 2500, 4800, 8500, 12500],
  CARD: [1800, 4200, 9500, 18500, 32000, 50000],
  ATM: [2000, 5000, 10000, 15000, 20000],
  TRANSFER: [10000, 15000, 25000, 45000, 75000, 95000],
  'MOBILE BANKING': [950, 3200, 6400, 14000, 22500],
};

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatTimeNow(): string {
  const now = new Date();
  return now.toTimeString().slice(0, 8);
}

export function generateSimulatedTransaction(nextIndex: number): {
  customerId: string;
  amount: number;
  type: TransactionType;
  status: TransactionStatus;
  id: string;
  timestamp: string;
} {
  const type = RANDOM_TYPES[Math.floor(Math.random() * RANDOM_TYPES.length)];
  const pool = AMOUNT_PRESETS[type];
  const amount = pool[Math.floor(Math.random() * pool.length)];

  const roll = Math.random();
  let status: TransactionStatus = 'SUCCESS';
  if (roll > 0.84) status = 'FAILED';
  else if (roll > 0.7) status = 'PENDING';

  const id = `TXN${String(nextIndex).padStart(3, '0')}`;
  const customerId = `CUST${100 + ((nextIndex - 1) % 89) + 1}`;
  const timestamp = formatTimeNow();

  return { id, customerId, amount, type, status, timestamp };
}
