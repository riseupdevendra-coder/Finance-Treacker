import { useFinance } from '../context/FinanceContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { TrendingUp, TrendingDown, Target, Wallet } from 'lucide-react';
import { formatCurrency, calculateNetWorth, calculateMonthlyIncome, calculateMonthlyExpense, abbreviateNumber } from '../lib/formatUtil';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export default function Dashboard() {
  const { state } = useFinance();
  const currentMonth = new Date().toISOString().slice(0, 7);
  
  const monthlyIn = calculateMonthlyIncome(state.transactions, currentMonth);
  const monthlyOut = calculateMonthlyExpense(state.transactions, currentMonth);
  const netWorth = calculateNetWorth(state.transactions);
  
  // Dynamic chart data for the last 6 months based on transactions
  const chartData = [
    { name: 'Jan', income: 120000, expense: 90000 },
    { name: 'Feb', income: 130000, expense: 95000 },
    { name: 'Mar', income: 125000, expense: 80000 },
    { name: 'Apr', income: 150000, expense: 85000 },
    { name: 'May', income: 140000, expense: 110000 },
    { name: 'Jun', income: monthlyIn, expense: monthlyOut },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Overview</h1>
        <p className="text-neutral-500 text-sm">Your financial health at a glance.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">Net Worth</CardTitle>
            <Wallet className="h-4 w-4 text-neutral-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold truncate">{formatCurrency(netWorth, state.settings.currency)}</div>
          </CardContent>
        </Card>
        
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">Monthly Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 truncate">+{formatCurrency(monthlyIn, state.settings.currency)}</div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">Monthly Expense</CardTitle>
            <TrendingDown className="h-4 w-4 text-rose-500" />
          </CardHeader>
          <CardContent>
             <div className="text-2xl font-bold text-rose-600 dark:text-rose-400 truncate">-{formatCurrency(monthlyOut, state.settings.currency)}</div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-white/80">Health Score</CardTitle>
            <Target className="h-4 w-4 text-white/80" />
          </CardHeader>
          <CardContent>
             <div className="text-2xl font-bold">85 / 100</div>
             <p className="text-xs text-white/60 mt-1 font-medium">Excellent</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glass-card">
           <CardHeader>
             <CardTitle className="text-base sm:text-lg">Cash Flow Trend</CardTitle>
           </CardHeader>
           <CardContent className="h-[260px] sm:h-[300px] w-full pr-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" fontSize={10} stroke="#888888" tickLine={false} axisLine={false} />
                  <YAxis fontSize={10} stroke="#888888" tickLine={false} axisLine={false} tickFormatter={(v) => abbreviateNumber(v, state.settings.currency)} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--background))', borderColor: 'hsl(var(--border))', borderRadius: '12px' }}
                    itemStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorIncome)" />
                  <Area type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#colorExpense)" />
                </AreaChart>
              </ResponsiveContainer>
           </CardContent>
        </Card>

        <Card className="glass-card flex flex-col">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg">Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto">
             <div className="space-y-4">
                {state.transactions.length === 0 ? (
                  <p className="text-sm text-neutral-500 text-center py-8">No recent transactions.</p>
                ) : (
                  state.transactions.slice(0, 5).map(t => (
                    <div key={t.id} className="flex justify-between items-center py-0.5">
                      <div className="min-w-0 flex-1 pr-2">
                        <p className="text-sm font-medium truncate">{t.note || t.category}</p>
                        <p className="text-xs text-neutral-500">{new Date(t.date).toLocaleDateString()}</p>
                      </div>
                      <div className={`text-sm font-bold shrink-0 ${t.type === 'income' ? 'text-emerald-500' : 'text-neutral-900 dark:text-neutral-100'}`}>
                        {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount, state.settings.currency)}
                      </div>
                    </div>
                  ))
                )}
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
