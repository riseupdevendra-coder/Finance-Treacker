/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { FinanceProvider } from './context/FinanceContext';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Analytics from './components/Analytics';
import Goals from './components/Goals';
import Budget from './components/Budget';
import Vault from './components/Vault';
import Calculators from './components/Calculators';
import Settings from './components/Settings';

export type TabType = 'dashboard' | 'transactions' | 'analytics' | 'goals' | 'budget' | 'vault' | 'calculators' | 'settings';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  let content = null;
  switch (activeTab) {
    case 'dashboard': content = <Dashboard />; break;
    case 'transactions': content = <Transactions />; break;
    case 'analytics': content = <Analytics />; break;
    case 'goals': content = <Goals />; break;
    case 'budget': content = <Budget />; break;
    case 'vault': content = <Vault />; break;
    case 'calculators': content = <Calculators />; break;
    case 'settings': content = <Settings />; break;
    default: content = <Dashboard />;
  }

  return (
    <FinanceProvider>
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        {content}
      </Layout>
    </FinanceProvider>
  );
}

