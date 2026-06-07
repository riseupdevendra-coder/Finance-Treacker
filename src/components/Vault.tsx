import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { BookOpen, Plus, Tag } from 'lucide-react';
import { Badge } from './ui/badge';

export default function Vault() {
  const { state, addVaultNote } = useFinance();
  const [isAddOpen, setIsAddOpen] = useState(false);
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagsStr, setTagsStr] = useState('');

  const handleAdd = () => {
    if (!title || !content) return;
    const tags = tagsStr.split(',').map(s => s.trim()).filter(s => s.length > 0);
    addVaultNote({
      title,
      content,
      tags,
      date: new Date().toISOString()
    });
    setTitle('');
    setContent('');
    setTagsStr('');
    setIsAddOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Knowledge Vault</h1>
          <p className="text-neutral-500 mt-1">Your personal financial journal and learnings.</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200">
              <Plus className="w-4 h-4 mr-2" /> New Note
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
             <DialogHeader>
               <DialogTitle>Add to Vault</DialogTitle>
             </DialogHeader>
             <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Title</label>
                  <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. My thoughts on SIP vs Lumpsum" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Content</label>
                  <textarea 
                    className="w-full min-h-[150px] p-3 rounded-md border border-neutral-200 dark:border-neutral-800 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                    placeholder="Write your learnings here..."
                    value={content}
                    onChange={e => setContent(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tags (comma separated)</label>
                  <Input value={tagsStr} onChange={e => setTagsStr(e.target.value)} placeholder="investing, stocks, rules" />
                </div>
                <Button onClick={handleAdd} className="w-full">Save Note</Button>
             </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {state.vaultNotes.map(note => (
          <Card key={note.id} className="glass-card flex flex-col cursor-pointer transition-all hover:scale-[1.02]">
             <CardHeader className="pb-3 border-b border-neutral-100 dark:border-neutral-800/50">
                <div className="flex items-center gap-2 text-neutral-500 mb-2 text-xs">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{new Date(note.date).toLocaleDateString()}</span>
                </div>
                <CardTitle className="leading-tight text-lg">{note.title}</CardTitle>
             </CardHeader>
             <CardContent className="pt-4 flex-1 flex flex-col">
                <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-4 flex-1 leading-relaxed">
                   {note.content}
                </p>
                {note.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-800/50">
                    {note.tags.map((tag, i) => (
                      <Badge key={i} variant="secondary" className="bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 font-normal hover:bg-neutral-200 dark:hover:bg-neutral-700">
                        <Tag className="w-3 h-3 mr-1 inline" /> {tag}
                      </Badge>
                    ))}
                  </div>
                )}
             </CardContent>
          </Card>
        ))}
        {state.vaultNotes.length === 0 && (
          <div className="col-span-full py-12 text-center text-neutral-500 border border-dashed rounded-xl border-neutral-300 dark:border-neutral-700">
            Vault is empty. Start writing down your financial journey!
          </div>
        )}
      </div>
    </div>
  );
}
