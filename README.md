# BankPulse — Real-Time Data Analysis for Finance and Banking on Apache Flume

**Live Demo:** [View Live Prototype](https://real-time-finance-flume.vercel.app/)

---

## Project Overview

**BankPulse** is an interactive full-stack web application and telemetry dashboard built to demonstrate how financial transaction data can be collected and ingested in real time using **Apache Flume**.

### Implemented Prototype Scope

```text
Python Transaction Generator → transactions.log → Apache Flume Exec Source → Memory Channel → Logger Sink → Python Analysis
```

> **Scope Note:** Apache Kafka, Spark Structured Streaming, HDFS, Cassandra, ML-based fraud detection, TLS encryption, and RBAC access controls are presented strictly as **Proposed Extensions — Not Implemented in Current Prototype**.

---

## Prototype Screenshots

### Home / Landing Page
![Home Page](docs/images/home.png)

### Live Transaction Monitor (Dashboard)
![Live Dashboard](docs/images/dashboard.png)

### Real-Time Analytics & Python Summary
![Transaction Analytics](docs/images/analytics.png)

### Apache Flume Architecture & Ingestion Flow
![Apache Flume Architecture](docs/images/architecture.png)

### Transaction Simulator & Logger Sink Console
![Transaction Simulator](docs/images/simulator.png)

### About Project
![About Project](docs/images/about.png)

---

## Baseline Sample Dataset

The dashboard initializes with the project's 5 baseline sample records:

| Transaction ID | Customer ID | Amount | Timestamp | Type | Status |
|---|---|---|---|---|---|
| `TXN001` | `CUST101` | ₹2,500 | `10:32:15` | `UPI` | `SUCCESS` |
| `TXN002` | `CUST102` | ₹15,000 | `10:32:16` | `TRANSFER` | `SUCCESS` |
| `TXN003` | `CUST103` | ₹50,000 | `10:32:17` | `CARD` | `FAILED` |
| `TXN004` | `CUST104` | ₹1,200 | `10:32:18` | `UPI` | `SUCCESS` |
| `TXN005` | `CUST105` | ₹75,000 | `10:32:19` | `TRANSFER` | `PENDING` |

- **Total Transactions:** `5`
- **Total Amount:** `₹1,43,700`
- **Average Amount:** `₹28,740`
- **Status Breakdown:** `3 Successful` / `1 Failed` / `1 Pending`

---

## Key Features

- **Home / Landing Page:** Animated data-stream hero, floating sample events, project objectives, 4Vs of Real-Time Analysis (Volume, Velocity, Variety, Veracity), Batch vs. Real-Time comparison, and Ingestion Technology Comparison table.
- **Live Transaction Monitor (Dashboard):** Real-time KPI cards with animated counters, search/filter/sort transaction table, simulated system health panel, memory channel utilization bar (`X / 1000 events`), and live stream pause/resume/reset controls.
- **Analytics:** Interactive Recharts visualizations (Real-Time Transaction Stream line chart, Status Donut chart, Transaction Amount bar chart, and Payment Type distribution for `UPI`, `CARD`, `ATM`, `TRANSFER`, and `MOBILE BANKING`).
- **Apache Flume Architecture & Configuration:** Animated `Exec Source → Memory Channel → Logger Sink → Python Analysis` diagram, 6-step ingestion flow, `flume.conf` inspector with simulated agent startup lifecycle, and clearly labeled **Proposed Future Architecture**.
- **Transaction Simulator:** Manual transaction event generator, auto-stream toggle (1.6s intervals), malformed record injection (`TC4`), and live simulated Logger Sink console output.
- **Testing & Reliability:** Interactive `TC1`–`TC6` validation cards with `PASS` / `WARNING` indicators.
- **Limitations & Future Work:** Transparent prototype limitations and a 6-phase scaling roadmap (`Flume → Kafka → Spark Structured Streaming → HDFS/Cassandra → Fraud Intelligence → Production Security`).

---

## Apache Flume Configuration (`prototype/flume.conf`)

```properties
a1.sources.s1.type = exec
a1.sources.s1.command = tail -F transactions.log
a1.sources.s1.channels = c1

a1.channels.c1.type = memory
a1.channels.c1.capacity = 1000
a1.channels.c1.transactionCapacity = 100

a1.sinks.k1.type = logger
a1.sinks.k1.channel = c1
```

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Framer Motion, Recharts, Lucide React
- **Optional Backend:** Node.js + Express 5 (`server/index.js`)

---

## Local Setup & Running

```bash
# 1. Clone the repository
git clone https://github.com/surbhisingh-07/real-time-finance-flume.git
cd real-time-finance-flume

# 2. Install dependencies
npm install

# 3. Start the frontend development server (works standalone with built-in simulation)
npm run dev

# 4. (Optional) Start the Express simulation API server on port 4000
npm run server

# 5. Build for production
npm run build
```

---

## Project Structure

```text
├── docs/
│   └── images/               # Prototype screenshots used in README
├── prototype/
│   └── flume.conf            # Apache Flume Exec Source -> Memory Channel -> Logger Sink config
├── server/
│   └── index.js              # Optional Express simulation API (/api/health, /api/transactions)
├── src/
│   ├── components/           # Navbar, Footer, ToastContainer, AnimatedCounter, MiniFlumePipeline
│   ├── context/              # SimulationContext (live stream, Flume packet & health simulation)
│   ├── data/                 # Sample dataset, objectives, 4Vs, test cases, roadmap, project info
│   ├── pages/                # Home, Dashboard, Analytics, Architecture, Simulator, Testing, FutureWork, About
│   └── types/                # TypeScript interfaces
├── index.html
├── package.json
└── vite.config.ts
```

---

## 🚀 Live Demo

👉 [View Live Prototype](https://real-time-finance-flume.vercel.app/)
