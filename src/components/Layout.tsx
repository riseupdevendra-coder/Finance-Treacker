import React, { useState } from 'react';
import { TabType } from '../App';
import { useFinance } from '../context/FinanceContext';
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  PieChart, 
  Target, 
  Wallet, 
  BookOpen, 
  Calculator,
  Settings, 
  Menu,
  Sun,
  Moon,
  WalletCards
} from 'lucide-react';
import { Button } from './ui/button';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'analytics', label: 'Analytics', icon: PieChart },
  { id: 'goals', label: 'Goals', icon: Target },
  { id: 'budget', label: 'Budget', icon: Wallet },
  { id: 'calculators', label: 'Calc & SIP', icon: Calculator },
  { id: 'vault', label: 'Knowledge Vault', icon: BookOpen },
  { id: 'settings', label: 'Settings', icon: Settings },
] as const;

export default function Layout({ children, activeTab, setActiveTab }: LayoutProps) {
  const { state, updateSettings } = useFinance();
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleTheme = () => {
    updateSettings({ theme: state.settings.theme === 'dark' ? 'light' : 'dark' });
  };

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-[#020617] text-neutral-900 dark:text-slate-100 overflow-hidden font-sans relative selection:bg-indigo-500/30">
      
      {/* Background Mesh Gradient Effects (Dark Mode Only) */}
      <div className="fixed inset-0 pointer-events-none z-0 hidden dark:block">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] bg-emerald-600/10 blur-[100px] rounded-full"></div>
        <div className="absolute top-[40%] right-[10%] w-[25%] h-[25%] bg-purple-600/10 blur-[80px] rounded-full"></div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white dark:bg-white/5 dark:backdrop-blur-2xl border-r border-neutral-200 dark:border-white/10 
        transform transition-transform duration-300 ease-in-out lg:transform-none
        flex flex-col lg:relative
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-20 flex items-center px-8 border-b border-neutral-200 dark:border-white/10 shrink-0">
          <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-emerald-400 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 mr-3">
             <span className="font-bold text-white text-xl">F</span>
          </div>
          <span className="text-xl font-bold tracking-tight dark:text-white">FinanceOS</span>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4 px-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id as TabType);
                setMobileOpen(false);
              }}
              className={`
                w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors
                ${activeTab === item.id 
                  ? 'bg-neutral-100 dark:bg-white/10 text-neutral-900 dark:text-indigo-400' 
                  : 'text-neutral-600 dark:text-slate-400 hover:bg-neutral-50 dark:hover:bg-white/5 hover:text-neutral-900 dark:hover:text-white'}
              `}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6">
          <div className="hidden lg:block dark:bg-indigo-500/10 dark:border dark:border-indigo-500/20 rounded-2xl p-4 mb-4 bg-indigo-50 border border-indigo-100">
            <p className="text-xs dark:text-indigo-300 text-indigo-600 font-semibold uppercase tracking-wider mb-2">FIRE Progress</p>
            <div className="flex items-end justify-between mb-1">
              <span className="text-lg font-bold">12.5%</span>
              <span className="text-xs dark:text-slate-400 text-neutral-500">Target</span>
            </div>
            <div className="w-full h-1.5 dark:bg-white/10 bg-indigo-100 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full w-[12.5%]"></div>
            </div>
          </div>
          <div className="flex items-center justify-between px-2">
            <span className="text-sm font-medium text-neutral-500 dark:text-slate-400 truncate w-32">{state.settings.name}</span>
            <Button variant="ghost" size="icon" onClick={toggleTheme} className="dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white">
              {state.settings.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0 relative z-10">
        <header className="h-16 lg:hidden flex items-center justify-between px-4 border-b border-neutral-200 dark:border-white/10 bg-white dark:bg-white/5 dark:backdrop-blur-md shrink-0">
          <div className="flex items-center">
             <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-emerald-400 flex items-center justify-center mr-2 shadow-sm shrink-0">
                <span className="text-white text-xs font-bold">F</span>
             </div>
             <div className="flex flex-col leading-none">
                <span className="text-[10px] text-neutral-500 dark:text-slate-400 font-medium">FinanceOS</span>
                <span className="text-[13px] font-bold tracking-tight text-neutral-900 dark:text-white truncate max-w-[120px] capitalize">
                  {navItems.find(item => item.id === activeTab)?.label}
                </span>
             </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(true)}>
            <Menu className="w-5 h-5 animate-pulse-slow" />
          </Button>
        </header>
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-transparent p-3 sm:p-4 lg:p-8 pb-24 lg:pb-8 animate-fade-in">
          <div className="max-w-6xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-4 inset-x-4 h-16 bg-white/85 dark:bg-slate-900/80 dark:backdrop-blur-xl backdrop-blur-md border border-neutral-200/60 dark:border-white/10 rounded-2xl shadow-xl shadow-neutral-200/50 dark:shadow-none z-40 flex justify-around items-center px-4">
        {[
          { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
          { id: 'transactions', label: 'Txns', icon: ArrowLeftRight },
          { id: 'analytics', label: 'Charts', icon: PieChart },
          { id: 'budget', label: 'Budget', icon: Wallet },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as TabType)}
            className={`flex flex-col items-center justify-center space-y-0.5 w-12 h-12 rounded-xl transition-all ${
              activeTab === item.id 
                ? 'text-indigo-600 dark:text-indigo-400 font-semibold' 
                : 'text-neutral-500 dark:text-slate-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5 animate-pulse-slow" />
            <span className="text-[10px] tracking-tight">{item.label}</span>
          </button>
        ))}
        <button
          onClick={() => setMobileOpen(true)}
          className="flex flex-col items-center justify-center space-y-0.5 w-12 h-12 rounded-xl text-neutral-500 dark:text-slate-400 hover:text-neutral-900 dark:hover:text-white transition-all animate-fade-in"
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px] tracking-tight">More</span>
        </button>
      </div>
    </div>
  );
}
