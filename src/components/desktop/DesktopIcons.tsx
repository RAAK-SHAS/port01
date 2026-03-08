import React from 'react';
import { motion } from 'framer-motion';
import { Home, FolderOpen, Code2, Mail, User, Settings } from 'lucide-react';
import { useWindows, WindowId } from '@/contexts/WindowContext';
import { cn } from '@/lib/utils';

interface DesktopShortcut {
  id: WindowId;
  label: string;
  icon: React.ReactNode;
}

const shortcuts: DesktopShortcut[] = [
  { id: 'home', label: 'Home', icon: <Home className="w-8 h-8" /> },
  { id: 'projects', label: 'Projects', icon: <FolderOpen className="w-8 h-8" /> },
  { id: 'skills', label: 'Skills', icon: <Code2 className="w-8 h-8" /> },
  { id: 'about', label: 'About Me', icon: <User className="w-8 h-8" /> },
  { id: 'contact', label: 'Contact', icon: <Mail className="w-8 h-8" /> },
  { id: 'settings', label: 'Settings', icon: <Settings className="w-8 h-8" /> },
];

export const DesktopIcons: React.FC = () => {
  const { openWindow } = useWindows();

  return (
    <div className="absolute top-4 left-4 flex flex-col gap-2 z-[5]">
      {shortcuts.map((shortcut, index) => (
        <motion.button
          key={shortcut.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 + index * 0.08, duration: 0.3 }}
          onDoubleClick={() => openWindow(shortcut.id)}
          className="group flex flex-col items-center gap-1 w-20 p-2 rounded-xl hover:bg-foreground/5 active:bg-foreground/10 transition-colors cursor-pointer select-none"
        >
          <div className="p-2 rounded-xl bg-secondary/30 group-hover:bg-primary/15 group-hover:text-primary text-muted-foreground transition-all group-active:scale-90">
            {shortcut.icon}
          </div>
          <span className="text-[11px] text-foreground/80 font-medium text-center leading-tight drop-shadow-sm">
            {shortcut.label}
          </span>
        </motion.button>
      ))}
    </div>
  );
};
