import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState, Transaction, Goal, Budget, VaultNote, UserSettings } from '../types';

const defaultSettings: UserSettings = {
  currency: 'INR',
  theme: 'dark',
  name: 'User',
};

const defaultState: AppState = {
  transactions: [
    { id: '1', type: 'income', amount: 150000, category: 'Salary', date: new Date().toISOString(), note: 'Monthly Salary' },
    { id: '2', type: 'expense', amount: 25000, category: 'Rent', date: new Date(Date.now() - 86400000).toISOString(), note: 'Apartment Rent' },
    { id: '3', type: 'expense', amount: 8000, category: 'Food', date: new Date(Date.now() - 172800000).toISOString(), note: 'Groceries' },
  ],
  goals: [
    { id: '1', name: 'Emergency Fund', targetAmount: 500000, currentAmount: 150000, deadline: new Date(Date.now() + 31536000000).toISOString() },
    { id: '2', name: 'MacBook Pro', targetAmount: 200000, currentAmount: 50000, deadline: new Date(Date.now() + 15768000000).toISOString() },
  ],
  budgets: [
    { id: '1', month: new Date().toISOString().slice(0, 7), category: 'Food', amount: 15000 },
    { id: '2', month: new Date().toISOString().slice(0, 7), category: 'Shopping', amount: 10000 },
  ],
  vaultNotes: [
    { id: '1', title: '50/30/20 Rule Plan', content: 'Needs: 50%, Wants: 30%, Savings: 20%. Keep sticking to this.', date: new Date().toISOString(), tags: ['rules', 'planning'] },
  ],
  settings: defaultSettings,
};

interface FinanceContextType {
  state: AppState;
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  addGoal: (g: Omit<Goal, 'id'>) => void;
  updateGoal: (id: string, currentAmount: number) => void;
  addBudget: (b: Omit<Budget, 'id'>) => void;
  updateSettings: (s: Partial<UserSettings>) => void;
  addVaultNote: (n: Omit<VaultNote, 'id'>) => void;
  resetData: () => void;
  importData: (data: AppState) => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('financeOS_state');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return defaultState;
      }
    }
    return defaultState;
  });

  useEffect(() => {
    localStorage.setItem('financeOS_state', JSON.stringify(state));
    // Apply theme
    if (state.settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state]);

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    setState((prev) => ({
      ...prev,
      transactions: [{ ...t, id: crypto.randomUUID() }, ...prev.transactions],
    }));
  };

  const deleteTransaction = (id: string) => {
    setState((prev) => ({
      ...prev,
      transactions: prev.transactions.filter((t) => t.id !== id),
    }));
  };

  const addGoal = (g: Omit<Goal, 'id'>) => {
    setState((prev) => ({
      ...prev,
      goals: [{ ...g, id: crypto.randomUUID() }, ...prev.goals],
    }));
  };

  const updateGoal = (id: string, currentAmount: number) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => (g.id === id ? { ...g, currentAmount } : g)),
    }));
  };

  const addBudget = (b: Omit<Budget, 'id'>) => {
    setState((prev) => ({
      ...prev,
      budgets: [...prev.budgets.filter((x) => !(x.category === b.category && x.month === b.month)), { ...b, id: crypto.randomUUID() }],
    }));
  };

  const updateSettings = (s: Partial<UserSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...s },
    }));
  };
  
  const addVaultNote = (n: Omit<VaultNote, 'id'>) => {
    setState((prev) => ({
      ...prev,
      vaultNotes: [{ ...n, id: crypto.randomUUID() }, ...prev.vaultNotes],
    }));
  };

  const resetData = () => {
    setState(defaultState);
  };

  const importData = (data: AppState) => {
    setState(data);
  };

  return (
    <FinanceContext.Provider
      value={{ state, addTransaction, deleteTransaction, addGoal, updateGoal, addBudget, updateSettings, addVaultNote, resetData, importData }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
}
