import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { formatCurrency } from '../lib/formatUtil';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts';

export default function Calculators() {
  const { state } = useFinance();
  
  // SIP Calculator State
  const [investment, setInvestment] = useState('5000');
  const [rate, setRate] = useState('12');
  const [years, setYears] = useState('10');
  const [sipResult, setSipResult] = useState<{ total: number, wealth: number, invested: number } | null>(null);
  const [sipData, setSipData] = useState<any[]>([]);

  const calculateSIP = () => {
    const P = parseFloat(investment);
    const i = parseFloat(rate) / 100 / 12;
    const n = parseFloat(years) * 12;

    if (!P || !i || !n) return;

    const M = P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    const invested = P * n;
    
    setSipResult({
        total: M,
        wealth: M - invested,
        invested: invested
    });

    // Generate chart data points (yearly)
    let data = [];
    let currentInvested = 0;
    for(let y=1; y<=parseFloat(years); y++) {
        let months = y * 12;
        let amount = P * ((Math.pow(1 + i, months) - 1) / i) * (1 + i);
        currentInvested += P * 12;
        data.push({
            year: `Year ${y}`,
            amount: amount,
            invested: currentInvested
        });
    }
    setSipData(data);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Calculators</h1>
        <p className="text-neutral-500 mt-1">Tools to plan your financial future.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-card">
           <CardHeader>
             <CardTitle>SIP Calculator</CardTitle>
             <CardDescription>Calculate Mutual Fund returns.</CardDescription>
           </CardHeader>
           <CardContent className="space-y-4">
              <div className="space-y-2">
                 <label className="text-sm font-medium">Monthly Investment ({state.settings.currency})</label>
                 <Input type="number" value={investment} onChange={e => setInvestment(e.target.value)} />
              </div>
              <div className="space-y-2">
                 <label className="text-sm font-medium">Expected Return Rate (p.a %)</label>
                 <Input type="number" value={rate} onChange={e => setRate(e.target.value)} />
              </div>
              <div className="space-y-2">
                 <label className="text-sm font-medium">Time Period (Years)</label>
                 <Input type="number" value={years} onChange={e => setYears(e.target.value)} />
              </div>
              <Button className="w-full" onClick={calculateSIP}>Calculate Returns</Button>
           </CardContent>
        </Card>

        {sipResult && (
          <Card className="glass-card lg:col-span-2">
             <CardHeader>
               <CardTitle>Projected Wealth</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 text-center">
                   <div className="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                      <p className="text-sm text-neutral-500">Invested Amount</p>
                      <p className="text-lg font-bold">{formatCurrency(sipResult.invested, state.settings.currency)}</p>
                   </div>
                   <div className="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                      <p className="text-sm text-neutral-500">Est. Returns</p>
                      <p className="text-lg font-bold text-emerald-500">+{formatCurrency(sipResult.wealth, state.settings.currency)}</p>
                   </div>
                   <div className="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-xl border border-emerald-200 dark:border-emerald-900">
                      <p className="text-sm text-neutral-500">Total Value</p>
                      <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(sipResult.total, state.settings.currency)}</p>
                   </div>
                </div>

                <div className="h-[250px]">
                   <ResponsiveContainer width="100%" height="100%">
                     <AreaChart data={sipData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                       <defs>
                         <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                           <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                         </linearGradient>
                       </defs>
                       <XAxis dataKey="year" fontSize={12} tickLine={false} axisLine={false} />
                       <Tooltip 
                         formatter={(value: number) => formatCurrency(value, state.settings.currency)}
                         contentStyle={{ backgroundColor: 'hsl(var(--background))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                       />
                       <Area type="monotone" name="Total Value" dataKey="amount" stroke="#10b981" fillOpacity={1} fill="url(#colorTotal)" />
                       <Area type="monotone" name="Invested" dataKey="invested" stroke="#94a3b8" fillOpacity={0.1} fill="#94a3b8" />
                     </AreaChart>
                   </ResponsiveContainer>
                </div>
             </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
