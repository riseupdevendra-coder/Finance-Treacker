import React, { useRef } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Download, Upload, Trash2, LogOut } from 'lucide-react';

export default function Settings() {
  const { state, updateSettings, resetData, importData } = useFinance();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
    const dt = new Date().toISOString().split('T')[0];
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href",     dataStr);
    downloadAnchorNode.setAttribute("download", `FinanceOS_Backup_${dt}.json`);
    document.body.appendChild(downloadAnchorNode); // required for firefox
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (json.transactions && json.settings) {
          importData(json);
          alert('Data imported successfully');
        } else {
          alert('Invalid backup file');
        }
      } catch (err) {
        alert('Failed to parse JSON file');
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (confirm("Are you sure? This will delete all your local data and restore defaults.")) {
      resetData();
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-neutral-500 mt-1">Manage your app preferences and data.</p>
      </div>

      <div className="grid gap-6">
        <Card className="glass-card">
           <CardHeader>
             <CardTitle>Preferences</CardTitle>
             <CardDescription>Customize your experience.</CardDescription>
           </CardHeader>
           <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Display Name</label>
                  <Input 
                    value={state.settings.name} 
                    onChange={e => updateSettings({ name: e.target.value })} 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Currency</label>
                  <Select value={state.settings.currency} onValueChange={v => updateSettings({ currency: v })}>
                    <SelectTrigger><SelectValue placeholder="Select Currency" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="INR">INR (₹)</SelectItem>
                      <SelectItem value="USD">USD ($)</SelectItem>
                      <SelectItem value="EUR">EUR (€)</SelectItem>
                      <SelectItem value="GBP">GBP (£)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
           </CardContent>
        </Card>

        <Card className="glass-card">
           <CardHeader>
             <CardTitle>Data Management</CardTitle>
             <CardDescription>Backup your data or import from a previous backup. Your data never leaves your device.</CardDescription>
           </CardHeader>
           <CardContent className="flex flex-col sm:flex-row gap-4">
              <Button variant="outline" className="flex-1" onClick={handleExport}>
                 <Download className="w-4 h-4 mr-2" /> Export JSON Backup
              </Button>
              <div className="flex-1">
                 <input 
                   type="file" 
                   accept=".json" 
                   className="hidden" 
                   ref={fileInputRef} 
                   onChange={handleImport} 
                 />
                 <Button variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                   <Upload className="w-4 h-4 mr-2" /> Import JSON Backup
                 </Button>
              </div>
           </CardContent>
        </Card>

        <Card className="glass-card border-rose-100 dark:border-rose-900/50">
           <CardHeader>
             <CardTitle className="text-rose-600 dark:text-rose-400">Danger Zone</CardTitle>
             <CardDescription>Irreversible actions.</CardDescription>
           </CardHeader>
           <CardContent>
              <Button variant="destructive" onClick={handleReset}>
                <Trash2 className="w-4 h-4 mr-2" /> Reset All Data
              </Button>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}
