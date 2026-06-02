export type TransactionType = 'ingreso' | 'gasto';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: Date;
  createdAt: Date;
}

export interface TransactionFormData {
  description: string;
  amount: string;
  type: TransactionType;
  category: string;
  date: string;
}

export interface FilterOptions {
  type: TransactionType | 'todos';
  category: string;
  startDate: string;
  endDate: string;
}

export interface Summary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  transactionsByCategory: Record<string, { income: number; expense: number }>;
}
