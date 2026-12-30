import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileText, Settings, FolderOpen, Code2, Mail, User, Home, X } from 'lucide-react';
import { useWindows, WindowId } from '@/contexts/WindowContext';
import { cn } from '@/lib/utils';

interface SearchResult {
  id: WindowId;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: string;
}

const allItems: SearchResult[] = [
  { id: 'home', title: 'Home', description: 'Welcome page & overview', icon: <Home className="w-4 h-4" />, category: 'Apps' },
  { id: 'projects', title: 'Projects', description: 'View portfolio projects', icon: <FolderOpen className="w-4 h-4" />, category: 'Apps' },
  { id: 'skills', title: 'Skills', description: 'Technical skills & expertise', icon: <Code2 className="w-4 h-4" />, category: 'Apps' },
  { id: 'about', title: 'About Me', description: 'Experience & education', icon: <User className="w-4 h-4" />, category: 'Apps' },
  { id: 'contact', title: 'Contact', description: 'Get in touch', icon: <Mail className="w-4 h-4" />, category: 'Apps' },
  { id: 'settings', title: 'Settings', description: 'Appearance & preferences', icon: <Settings className="w-4 h-4" />, category: 'System' },
];

export const StartMenu: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const { openWindow } = useWindows();

  const filtered = query.trim()
    ? allItems.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      )
    : allItems;

  const handleOpen = (id: WindowId) => {
    openWindow(id);
    onClose();
    setQuery('');
  };

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9997]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-16 left-1/2 -translate-x-1/2 w-[90vw] max-w-md rounded-2xl glass-strong border border-border/30 shadow-2xl z-[9998] overflow-hidden"
          >
            {/* Search Bar */}
            <div className="p-4 border-b border-border/20">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Type to search..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && filtered[0]) handleOpen(filtered[0].id);
                    if (e.key === 'Escape') { e.stopPropagation(); onClose(); }
                  }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary/50 border border-border/30 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
            </div>

            {/* Results */}
            <div className="p-3 max-h-80 overflow-y-auto scrollbar-thin">
              {!query && (
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium px-2 mb-2">All Apps</p>
              )}
              <div className="space-y-1">
                {filtered.map((item) => (
                  <motion.button
                    key={item.id}
                    whileHover={{ x: 4 }}
                    onClick={() => handleOpen(item.id)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-primary/10 transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-xl bg-secondary/50 group-hover:bg-primary/20 flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors">
                      {item.icon}
                    </div>
                    <div className="text-left flex-1">
                      <p className="text-sm font-medium text-foreground">{item.title}</p>
                      <p className="text-[11px] text-muted-foreground">{item.description}</p>
                    </div>
                    <span className="text-[10px] text-muted-foreground/50 font-medium">{item.category}</span>
                  </motion.button>
                ))}
                {filtered.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-6">No results found</p>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-border/20 flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground">Portfolio OS v2.0</span>
              <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <kbd className="px-1.5 py-0.5 rounded bg-secondary/50 border border-border/30 font-mono">↵</kbd>
                <span>to open</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
