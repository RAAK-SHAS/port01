import React, { useState, useEffect } from 'react';
import { Home, FolderOpen, Code2, Mail, User, Settings, Sun, Moon, Zap, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWindows, WindowId } from '@/contexts/WindowContext';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/lib/utils';

interface TaskbarApp {
  id: WindowId;
  icon: React.ReactNode;
  label: string;
}

const apps: TaskbarApp[] = [
  { id: 'home', icon: <Home className="w-5 h-5" />, label: 'Home' },
  { id: 'projects', icon: <FolderOpen className="w-5 h-5" />, label: 'Projects' },
  { id: 'skills', icon: <Code2 className="w-5 h-5" />, label: 'Skills' },
  { id: 'about', icon: <User className="w-5 h-5" />, label: 'About' },
  { id: 'contact', icon: <Mail className="w-5 h-5" />, label: 'Contact' },
  { id: 'settings', icon: <Settings className="w-5 h-5" />, label: 'Settings' },
];

export const Taskbar: React.FC = () => {
  const { windows, openWindow, restoreWindow, minimizeWindow, focusWindow } = useWindows();
  const { theme, toggleTheme } = useTheme();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [hoveredApp, setHoveredApp] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleAppClick = (id: WindowId) => {
    const window = windows.find(w => w.id === id);
    if (!window?.isOpen) {
      openWindow(id);
    } else if (window.isMinimized) {
      restoreWindow(id);
    } else {
      minimizeWindow(id);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  return (
    <motion.div
      initial={{ y: 60 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 200, damping: 25 }}
      className="fixed bottom-0 left-0 right-0 h-14 md:h-14 glass-strong border-t border-border/20 flex items-center justify-between px-2 md:px-4 z-[9999]"
    >
      {/* Left Section - Logo Button (hidden on mobile) */}
      <div className="hidden md:flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleAppClick('home')}
          className="p-2 rounded-xl hover:bg-secondary/50 transition-colors duration-300 group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center group-hover:shadow-glow transition-shadow duration-300">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
        </motion.button>
      </div>

      {/* Center Section - App Icons with dock effect */}
      <div className="flex items-center gap-0.5 md:gap-1 glass rounded-2xl px-1.5 md:px-2 py-1.5 mx-auto md:mx-0">
        {apps.map((app, index) => {
          const window = windows.find(w => w.id === app.id);
          const isOpen = window?.isOpen && !window?.isMinimized;
          const isMinimized = window?.isMinimized;

          return (
            <div key={app.id} className="relative">
              <motion.button
                onClick={() => handleAppClick(app.id)}
                onHoverStart={() => setHoveredApp(app.id)}
                onHoverEnd={() => setHoveredApp(null)}
                whileHover={{ y: -6, scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className={cn(
                  'taskbar-icon group relative !w-10 !h-10 md:!w-12 md:!h-12',
                  isOpen && 'active bg-secondary/40'
                )}
              >
                <span className={cn(
                  'transition-colors duration-300 [&>svg]:w-4 [&>svg]:h-4 md:[&>svg]:w-5 md:[&>svg]:h-5',
                  isOpen ? 'text-primary icon-glow' : 'text-muted-foreground group-hover:text-foreground'
                )}>
                  {app.icon}
                </span>
                {isMinimized && (
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 md:w-5 h-0.5 rounded-full bg-muted-foreground/50" />
                )}
              </motion.button>

              {/* Tooltip */}
              <AnimatePresence>
                {hoveredApp === app.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 4, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.9 }}
                    transition={{ duration: 0.15 }}
                    className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg glass-strong text-xs text-foreground font-medium whitespace-nowrap pointer-events-none z-50"
                  >
                    {app.label}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 glass-strong -mt-1" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Right Section - System Tray */}
      <div className="flex items-center gap-2 md:gap-3">
        <motion.button
          whileHover={{ scale: 1.1, rotate: theme === 'dark' ? 180 : 0 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className="p-2 md:p-2.5 rounded-xl hover:bg-secondary/50 transition-colors duration-300 text-muted-foreground hover:text-foreground"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 hover:text-amber-400 transition-colors" />
          ) : (
            <Moon className="w-4 h-4 hover:text-primary transition-colors" />
          )}
        </motion.button>

        <div className="hidden sm:flex items-center gap-2">
          <Volume2 className="w-3.5 h-3.5 text-muted-foreground" />
          <div className="flex flex-col items-end text-xs font-medium">
            <span className="text-foreground font-mono">{formatTime(currentTime)}</span>
            <span className="text-muted-foreground text-[10px]">{formatDate(currentTime)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
