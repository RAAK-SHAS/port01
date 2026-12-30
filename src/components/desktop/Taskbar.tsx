import React, { useState, useEffect } from 'react';
import { Home, FolderOpen, Code2, Mail, User, Settings, Sun, Moon, Zap, Volume2, VolumeX, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWindows, WindowId } from '@/contexts/WindowContext';
import { useTheme } from '@/contexts/ThemeContext';
import { NotificationCenter } from './NotificationCenter';
import { StartMenu } from './StartMenu';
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
  const { windows, openWindow, restoreWindow, minimizeWindow, focusWindow, activeWindowId } = useWindows();
  const { theme, toggleTheme, soundEnabled, toggleSound } = useTheme();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [hoveredApp, setHoveredApp] = useState<string | null>(null);
  const [startMenuOpen, setStartMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcut for start menu
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === ' ') {
        e.preventDefault();
        setStartMenuOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const handleAppClick = (id: WindowId) => {
    const window = windows.find(w => w.id === id);
    if (!window?.isOpen) {
      openWindow(id);
    } else if (window.isMinimized) {
      restoreWindow(id);
    } else if (activeWindowId !== id) {
      focusWindow(id);
    } else {
      minimizeWindow(id);
    }
  };

  const formatTime = (date: Date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formatDate = (date: Date) => date.toLocaleDateString([], { month: 'short', day: 'numeric' });

  return (
    <>
      <StartMenu isOpen={startMenuOpen} onClose={() => setStartMenuOpen(false)} />
      
      <motion.div
        initial={{ y: 60 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 200, damping: 25 }}
        className="fixed bottom-0 left-0 right-0 h-14 md:h-14 glass-strong border-t border-border/20 flex items-center justify-between px-2 md:px-4 z-[9999]"
        data-no-context
      >
        {/* Left Section - Start Button */}
        <div className="hidden md:flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setStartMenuOpen(!startMenuOpen)}
            className={cn(
              "p-2 rounded-xl transition-colors duration-300 group",
              startMenuOpen ? "bg-primary/20" : "hover:bg-secondary/50"
            )}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center group-hover:shadow-glow transition-shadow duration-300">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
          </motion.button>

          {/* Search button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setStartMenuOpen(true)}
            className="p-2.5 rounded-xl hover:bg-secondary/50 transition-colors text-muted-foreground hover:text-foreground"
          >
            <Search className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Center Section - App Icons */}
        <div className="flex items-center gap-0.5 md:gap-1 glass rounded-2xl px-1.5 md:px-2 py-1.5 mx-auto md:mx-0">
          {apps.map((app) => {
            const window = windows.find(w => w.id === app.id);
            const isOpen = window?.isOpen && !window?.isMinimized;
            const isMinimized = window?.isMinimized;

            return (
              <div key={app.id} className="relative">
                <motion.button
                  aria-label={app.label}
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
        <div className="flex items-center gap-1 md:gap-2">
          <NotificationCenter />

          <motion.button
            whileHover={{ scale: 1.1, rotate: theme === 'dark' ? 180 : 0 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 md:p-2.5 rounded-xl hover:bg-secondary/50 transition-colors duration-300 text-muted-foreground hover:text-foreground"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleSound}
            aria-label="Toggle sound"
            className="hidden sm:flex p-2 rounded-xl hover:bg-secondary/50 transition-colors text-muted-foreground hover:text-foreground"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </motion.button>

          <div className="hidden sm:flex items-center gap-2 pl-1">
            <div className="flex flex-col items-end text-xs font-medium cursor-default">
              <span className="text-foreground font-mono">{formatTime(currentTime)}</span>
              <span className="text-muted-foreground text-[10px]">{formatDate(currentTime)}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};
