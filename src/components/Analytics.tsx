import { useFinance } from '../context/FinanceContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { formatCurrency, abbreviateNumber } from '../lib/formatUtil';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

export default function Analytics() {
  const { state } = useFinance();

  // Aggregate expenses by category
  const expenses = state.transactions.filter(t => t.type === 'expense');
  const expensesByCategory = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.keys(expensesByCategory).map(key => ({
    name: key,
    value: expensesByCategory[key]
  }));

  // Group by month for Bar chart
  const monthlyData = state.transactions.reduce((acc, curr) => {
    const month = curr.date.substring(0, 7); // YYYY-MM
    if (!acc[month]) acc[month] = { name: month, income: 0, expense: 0 };
    if (curr.type === 'income') acc[month].income += curr.amount;
    else acc[month].expense += curr.amount;
    return acc;
  }, {} as Record<string, {name: string, income: number, expense: number}>);

  const barData = (Object.values(monthlyData) as { name: string; income: number; expense: number }[]).sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-neutral-500 text-sm">Deep dive into your financial data.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg">Income vs Expense</CardTitle>
          </CardHeader>
          <CardContent className="h-[280px] sm:h-[350px] w-full pr-2">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={barData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                 <XAxis dataKey="name" fontSize={10} stroke="#888888" tickLine={false} axisLine={false} />
                 <YAxis fontSize={10} stroke="#888888" tickLine={false} axisLine={false} tickFormatter={(v) => abbreviateNumber(v, state.settings.currency)} />
                 <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--background))', borderColor: 'hsl(var(--border))', borderRadius: '12px' }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                    cursor={{ fill: 'var(--neutral-100)', opacity: 0.1 }}
                 />
                 <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                 <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={30} />
                 <Bar dataKey="expense" fill="#f43f5e" radius={[4, 4, 0, 0]} maxBarSize={30} />
               </BarChart>
             </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg">Expense Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="h-[280px] sm:h-[350px]">
             {pieData.length > 0 ? (
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={pieData}
                     cx="50%"
                     cy="45%"
                     innerRadius={45}
                     outerRadius={80}
                     paddingAngle={2}
                     dataKey="value"
                   >
                     {pieData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                     ))}
                   </Pie>
                   <Tooltip 
                      formatter={(value: number) => formatCurrency(value, state.settings.currency)}
                      contentStyle={{ backgroundColor: 'hsl(var(--background))', borderColor: 'hsl(var(--border))', borderRadius: '12px' }}
                   />
                   <Legend wrapperStyle={{ fontSize: '11px' }} />
                 </PieChart>
               </ResponsiveContainer>
             ) : (
                <div className="h-full flex items-center justify-center text-neutral-500 text-sm">
                  No expense data available.
                </div>
             )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Ensure Card components are correctly typed here by retaining/mocking/importing if needed, but let's import properly
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
