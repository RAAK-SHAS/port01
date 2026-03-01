import React, { useState, useEffect } from 'react';
import { Home, FolderOpen, Code2, Mail, User, Settings, Sun, Moon, Zap } from 'lucide-react';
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
      focusWindow(id);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-14 md:h-14 glass-strong border-t border-border/20 flex items-center justify-between px-2 md:px-4 z-[9999]">
      {/* Left Section - Logo Button (hidden on mobile) */}
      <div className="hidden md:flex items-center gap-3">
        <button
          onClick={() => handleAppClick('home')}
          className="p-2 rounded-xl hover:bg-secondary/50 transition-all duration-300 group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 group-hover:shadow-glow transition-all duration-300">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
        </button>
      </div>

      {/* Center Section - App Icons */}
      <div className="flex items-center gap-0.5 md:gap-1 glass rounded-2xl px-1.5 md:px-2 py-1.5 mx-auto md:mx-0">
        {apps.map((app) => {
          const window = windows.find(w => w.id === app.id);
          const isOpen = window?.isOpen && !window?.isMinimized;
          const isMinimized = window?.isMinimized;

          return (
            <button
              key={app.id}
              onClick={() => handleAppClick(app.id)}
              className={cn(
                'taskbar-icon group relative !w-10 !h-10 md:!w-12 md:!h-12',
                isOpen && 'active bg-secondary/40'
              )}
              title={app.label}
            >
              <span className={cn(
                'transition-all duration-300 [&>svg]:w-4 [&>svg]:h-4 md:[&>svg]:w-5 md:[&>svg]:h-5',
                isOpen ? 'text-primary icon-glow scale-110' : 'text-muted-foreground group-hover:text-foreground group-hover:scale-110'
              )}>
                {app.icon}
              </span>
              {isMinimized && (
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 md:w-5 h-0.5 rounded-full bg-muted-foreground/50" />
              )}
            </button>
          );
        })}
      </div>

      {/* Right Section - System Tray */}
      <div className="flex items-center gap-2 md:gap-4">
        <button
          onClick={toggleTheme}
          className="p-2 md:p-2.5 rounded-xl hover:bg-secondary/50 transition-all duration-300 text-muted-foreground hover:text-foreground group"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 group-hover:text-amber-400 transition-colors" />
          ) : (
            <Moon className="w-4 h-4 group-hover:text-primary transition-colors" />
          )}
        </button>
        
        <div className="hidden sm:flex flex-col items-end text-xs font-medium">
          <span className="text-foreground">{formatTime(currentTime)}</span>
          <span className="text-muted-foreground text-[10px]">{formatDate(currentTime)}</span>
        </div>
      </div>
    </div>
  );
};
