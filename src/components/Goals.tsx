import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Progress } from './ui/progress';
import { formatCurrency } from '../lib/formatUtil';
import { Target, Plus } from 'lucide-react';

export default function Goals() {
  const { state, addGoal, updateGoal } = useFinance();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [current, setCurrent] = useState('');
  const [deadline, setDeadline] = useState('');

  const handleAdd = () => {
    if (!name || !target || !deadline) return;
    addGoal({
      name,
      targetAmount: parseFloat(target),
      currentAmount: parseFloat(current || '0'),
      deadline: new Date(deadline).toISOString()
    });
    setName('');
    setTarget('');
    setCurrent('');
    setDeadline('');
    setIsAddOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Savings Goals</h1>
          <p className="text-neutral-500 mt-1">Track your progress towards financial goals.</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200">
              <Plus className="w-4 h-4 mr-2" /> New Goal
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Saving Goal</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <label className="text-sm font-medium">Goal Name</label>
                <Input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Dream Car" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Target Amount</label>
                  <Input type="number" value={target} onChange={e => setTarget(e.target.value)} placeholder="0.00" />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Current Saved</label>
                  <Input type="number" value={current} onChange={e => setCurrent(e.target.value)} placeholder="0.00" />
                </div>
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Target Date</label>
                <Input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
              </div>
            </div>
            <Button onClick={handleAdd} className="w-full">Create Goal</Button>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {state.goals.map(goal => {
          const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
          const remaining = goal.targetAmount - goal.currentAmount;
          return (
            <Card key={goal.id} className="glass-card">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg">
                      <Target className="w-5 h-5" />
                    </div>
                    <CardTitle className="text-lg">{goal.name}</CardTitle>
                  </div>
                  <span className="text-sm font-medium text-neutral-500">
                    {progress.toFixed(0)}%
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mt-4 space-y-4">
                  <Progress value={progress} className="h-2 bg-neutral-100 dark:bg-neutral-800" indicatorcolor="bg-indigo-600 dark:bg-indigo-500" />
                  
                  <div className="flex justify-between text-sm">
                     <div>
                       <p className="text-neutral-500">Saved</p>
                       <p className="font-bold">{formatCurrency(goal.currentAmount, state.settings.currency)}</p>
                     </div>
                     <div className="text-right">
                       <p className="text-neutral-500">Target</p>
                       <p className="font-bold">{formatCurrency(goal.targetAmount, state.settings.currency)}</p>
                     </div>
                  </div>
                  
                  <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800">
                    <div className="text-xs text-neutral-500 flex flex-col sm:flex-row justify-between gap-1">
                      <span>Remaining: {formatCurrency(remaining, state.settings.currency)}</span>
                      <span>Target Date: {new Date(goal.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {state.goals.length === 0 && (
          <div className="col-span-full py-12 text-center text-neutral-500 border border-dashed rounded-xl border-neutral-300 dark:border-neutral-700">
            No active savings goals. Try creating one!
          </div>
        )}
      </div>
    </div>
  );
}
