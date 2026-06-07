import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { formatCurrency } from '../lib/formatUtil';
import { Plus, Trash2, Search, TrendingUp, TrendingDown } from 'lucide-react';
import { TransactionType } from '../types';

export default function Transactions() {
  const { state, addTransaction, deleteTransaction } = useFinance();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);
  
  // Form State
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState('');
  const [note, setNote] = useState('');

  const handleAdd = () => {
    if (!amount || !category) return;
    addTransaction({
      amount: parseFloat(amount),
      type,
      category,
      note,
      date: new Date().toISOString()
    });
    setAmount('');
    setCategory('');
    setNote('');
    setIsAddOpen(false);
  };

  const filtered = state.transactions.filter(t => 
    (t.note?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
          <p className="text-neutral-500 mt-1">Manage your income and expenses.</p>
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200">
              <Plus className="w-4 h-4 mr-2" /> Add Transaction
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>New Transaction</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                 <Button type="button" variant={type === 'expense' ? 'default' : 'outline'} onClick={() => setType('expense')}>Expense</Button>
                 <Button type="button" variant={type === 'income' ? 'default' : 'outline'} onClick={() => setType('income')}>Income</Button>
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Amount</label>
                <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Category</label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger><SelectValue placeholder="Select Category" /></SelectTrigger>
                  <SelectContent>
                    {type === 'expense' ? (
                      <>
                        <SelectItem value="Food">Food & Dining</SelectItem>
                        <SelectItem value="Transport">Transportation</SelectItem>
                        <SelectItem value="Shopping">Shopping</SelectItem>
                        <SelectItem value="Rent">Housing & Rent</SelectItem>
                        <SelectItem value="Utilities">Utilities</SelectItem>
                        <SelectItem value="Entertainment">Entertainment</SelectItem>
                      </>
                    ) : (
                      <>
                        <SelectItem value="Salary">Salary</SelectItem>
                        <SelectItem value="Business">Business</SelectItem>
                        <SelectItem value="Freelance">Freelance</SelectItem>
                        <SelectItem value="Investment">Investment Returns</SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Note (Optional)</label>
                <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="E.g. Lunch with team" />
              </div>
            </div>
            <Button className="w-full" onClick={handleAdd}>Save Transaction</Button>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="glass-card">
        <CardHeader className="py-4">
           <div className="relative">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
             <Input 
               placeholder="Search transactions..." 
               className="pl-9 placeholder:text-neutral-400"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {filtered.length === 0 ? (
              <div className="py-8 text-center text-neutral-500">No transactions found.</div>
            ) : (
              filtered.map(t => (
                <div key={t.id} className="flex items-center justify-between py-4 group">
                  <div className="flex items-center space-x-4">
                     <div className={`w-10 h-10 rounded-full flex items-center justify-center ${t.type === 'income' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 'bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400'}`}>
                        {t.type === 'income' ? <TrendingUp className="w-5 h-5"/> : <TrendingDown className="w-5 h-5"/>}
                     </div>
                     <div>
                       <p className="text-sm font-medium">{t.note || t.category}</p>
                       <p className="text-xs text-neutral-500">{t.category} • {new Date(t.date).toLocaleDateString()}</p>
                     </div>
                  </div>
                  <div className="flex items-center space-x-4">
                     <span className={`text-sm font-bold ${t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : ''}`}>
                       {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount, state.settings.currency)}
                     </span>
                     <button onClick={() => deleteTransaction(t.id)} className="text-rose-500 hover:text-rose-600 dark:hover:text-rose-400 p-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity focus:opacity-100">
                        <Trash2 className="w-4 h-4" />
                     </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
