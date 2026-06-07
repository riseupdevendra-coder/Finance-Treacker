import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { formatCurrency } from '../lib/formatUtil';
import { Progress } from './ui/progress';
import { Wallet } from 'lucide-react';

export default function Budget() {
  const { state, addBudget } = useFinance();
  const currentMonth = new Date().toISOString().slice(0, 7);
  
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');

  const currentBudgets = state.budgets.filter(b => b.month === currentMonth);
  
  const handleAdd = () => {
    if (!category || !amount) return;
    addBudget({
      month: currentMonth,
      category,
      amount: parseFloat(amount)
    });
    setCategory('');
    setAmount('');
  };

  // Calculate utilizations
  const utilizations = currentBudgets.map(budget => {
    const spent = state.transactions
      .filter(t => t.type === 'expense' && t.category === budget.category && t.date.startsWith(currentMonth))
      .reduce((acc, curr) => acc + curr.amount, 0);
      
    const percentage = budget.amount > 0 ? Math.min((spent / budget.amount) * 100, 100) : 0;
    
    return { ...budget, spent, percentage };
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Monthly Budget</h1>
          <p className="text-neutral-500 mt-1">Plan and track your spending limits.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-card lg:col-span-1 h-fit">
          <CardHeader>
             <CardTitle>Set Budget Limit</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="space-y-2">
                 <label className="text-sm font-medium">Category</label>
                 <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger><SelectValue placeholder="Select Category" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Food">Food & Dining</SelectItem>
                    <SelectItem value="Transport">Transportation</SelectItem>
                    <SelectItem value="Shopping">Shopping</SelectItem>
                    <SelectItem value="Rent">Housing & Rent</SelectItem>
                    <SelectItem value="Utilities">Utilities</SelectItem>
                    <SelectItem value="Entertainment">Entertainment</SelectItem>
                  </SelectContent>
                </Select>
             </div>
             <div className="space-y-2">
                 <label className="text-sm font-medium">Amount</label>
                 <Input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" />
             </div>
             <Button className="w-full" onClick={handleAdd}>Set Budget</Button>
          </CardContent>
        </Card>

        <Card className="glass-card lg:col-span-2">
           <CardHeader>
             <CardTitle>Budget Utilization</CardTitle>
           </CardHeader>
           <CardContent>
             <div className="space-y-6">
                {utilizations.length === 0 ? (
                  <p className="text-neutral-500 text-center py-4">No budgets set for this month.</p>
                ) : utilizations.map(u => (
                  <div key={u.id} className="space-y-2">
                     <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                       <span className="font-medium flex items-center gap-1.5 text-sm sm:text-base">
                          <Wallet className="w-4 h-4 text-neutral-500 shrink-0" /> {u.category}
                       </span>
                       <span className="text-xs sm:text-sm font-semibold text-neutral-700 dark:text-slate-200">
                         {formatCurrency(u.spent, state.settings.currency)} / {formatCurrency(u.amount, state.settings.currency)}
                       </span>
                     </div>
                     <Progress 
                        value={u.percentage} 
                        className={`h-2 ${u.percentage >= 90 ? 'bg-rose-100' : 'bg-neutral-100'}`}
                     />
                     {u.percentage >= 90 && (
                        <p className="text-xs text-rose-500 font-medium">Overspending warning: You have used {u.percentage.toFixed(0)}% of your budget.</p>
                     )}
                  </div>
                ))}
             </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}
