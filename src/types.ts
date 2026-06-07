export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string; // ISO format
  note?: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string; // ISO date
}

export interface Budget {
  id: string;
  month: string; // 'YYYY-MM'
  category: string;
  amount: number;
}

export interface VaultNote {
  id: string;
  title: string;
  content: string;
  date: string; // ISO Date
  tags: string[];
}

export interface UserSettings {
  currency: string;
  theme: 'light' | 'dark';
  name: string;
}

export interface AppState {
  transactions: Transaction[];
  goals: Goal[];
  budgets: Budget[];
  vaultNotes: VaultNote[];
  settings: UserSettings;
}
