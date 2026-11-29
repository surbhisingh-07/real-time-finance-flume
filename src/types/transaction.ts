export type TransactionType = 'UPI' | 'CARD' | 'ATM' | 'TRANSFER' | 'MOBILE BANKING';
export type TransactionStatus = 'SUCCESS' | 'FAILED' | 'PENDING';

export interface Transaction {
  id: string;
  customerId: string;
  amount: number;
  timestamp: string;
  type: TransactionType;
  status: TransactionStatus;
  rawLogLine: string;
  malformed?: boolean;
}

export interface FlumePacket {
  id: string;
  txnId: string;
  label: string;
  status: TransactionStatus;
  stage: 'source' | 'channel' | 'sink' | 'analysis';
  createdAt: number;
}

export interface ToastMessage {
  id: string;
  title: string;
  subtitle: string;
  status: TransactionStatus | 'INFO' | 'WARNING';
}

export type PageId =
  | 'home'
  | 'dashboard'
  | 'architecture'
  | 'analytics'
  | 'simulator'
  | 'testing'
  | 'future-work'
  | 'about';

export type FlumeLifecycleStage =
  | 'IDLE'
  | 'STARTING'
  | 'SOURCE_CONNECTED'
  | 'CHANNEL_READY'
  | 'SINK_CONNECTED'
  | 'STREAMING_ACTIVE';
