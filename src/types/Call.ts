export interface Call {
  id: string;
  name: string;
  province: string;
  problem: string;
  status: 'pending' | 'resolved' | 'investigating';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CallSummary {
  total: number;
  pending: number;
  resolved: number;
  investigating: number;
  provinces: { [key: string]: number };
}