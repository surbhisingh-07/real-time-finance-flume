import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// In-memory simulation store mirroring the project's 5 baseline sample transactions
const transactions = [
  { id: 'TXN001', customerId: 'CUST101', amount: 2500, timestamp: '10:32:15', type: 'UPI', status: 'SUCCESS' },
  { id: 'TXN002', customerId: 'CUST102', amount: 15000, timestamp: '10:32:16', type: 'TRANSFER', status: 'SUCCESS' },
  { id: 'TXN003', customerId: 'CUST103', amount: 50000, timestamp: '10:32:17', type: 'CARD', status: 'FAILED' },
  { id: 'TXN004', customerId: 'CUST104', amount: 1200, timestamp: '10:32:18', type: 'UPI', status: 'SUCCESS' },
  { id: 'TXN005', customerId: 'CUST105', amount: 75000, timestamp: '10:32:19', type: 'TRANSFER', status: 'PENDING' },
];

app.get('/api/health', (_req, res) => {
  res.json({
    mode: 'Academic Simulation / Prototype',
    pipeline: 'Python Generator -> transactions.log -> Flume Exec Source -> Memory Channel -> Logger Sink -> Python Analysis',
    flumeSimulated: true,
    count: transactions.length,
  });
});

app.get('/api/transactions', (_req, res) => {
  const totalAmount = transactions.reduce((acc, t) => acc + t.amount, 0);
  res.json({
    transactions,
    summary: {
      totalTransactions: transactions.length,
      totalAmount,
      averageAmount: Math.round(totalAmount / transactions.length),
      successCount: transactions.filter((t) => t.status === 'SUCCESS').length,
      failedCount: transactions.filter((t) => t.status === 'FAILED').length,
      pendingCount: transactions.filter((t) => t.status === 'PENDING').length,
    },
  });
});

app.post('/api/transactions/generate', (req, res) => {
  const { id, customerId, amount, timestamp, type, status } = req.body || {};
  if (!id || !customerId || typeof amount !== 'number') {
    return res.status(400).json({ error: 'Invalid simulated transaction payload' });
  }
  const record = {
    id,
    customerId,
    amount,
    timestamp: timestamp || new Date().toTimeString().slice(0, 8),
    type: type || 'UPI',
    status: status || 'SUCCESS',
  };
  transactions.push(record);
  res.status(201).json({ recorded: record, total: transactions.length });
});

app.listen(PORT, () => {
  console.log(`BankPulse Academic Simulation API listening on http://localhost:${PORT}`);
});
