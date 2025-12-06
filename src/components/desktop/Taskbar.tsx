import React, { useState, useEffect } from 'react';
import { Home, FolderOpen, Code2, Mail, User, Settings, Sun, Moon } from 'lucide-react';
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
    <div className="fixed bottom-0 left-0 right-0 h-14 glass-strong border-t border-border/30 flex items-center justify-between px-4 z-[9999]">
      {/* Left Section - Start Button */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => handleAppClick('home')}
          className="p-2 rounded-lg hover:bg-secondary/50 transition-colors group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center group-hover:scale-105 transition-transform">
            <span className="text-primary-foreground font-bold text-sm">P</span>
          </div>
        </button>
      </div>

      {/* Center Section - App Icons */}
      <div className="flex items-center gap-1 bg-secondary/30 rounded-xl px-2 py-1">
        {apps.map((app) => {
          const window = windows.find(w => w.id === app.id);
          const isOpen = window?.isOpen && !window?.isMinimized;
          const isMinimized = window?.isMinimized;

          return (
            <button
              key={app.id}
              onClick={() => handleAppClick(app.id)}
              className={cn(
                'taskbar-icon group relative',
                isOpen && 'active bg-secondary/50'
              )}
              title={app.label}
            >
              <span className={cn(
                'transition-colors',
                isOpen ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
              )}>
                {app.icon}
              </span>
              {isMinimized && (
                <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full bg-muted-foreground" />
              )}
            </button>
          );
        })}
      </div>

      {/* Right Section - System Tray */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-secondary/50 transition-colors text-muted-foreground hover:text-foreground"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        
        <div className="flex flex-col items-end text-xs text-muted-foreground">
          <span>{formatTime(currentTime)}</span>
          <span>{formatDate(currentTime)}</span>
        </div>
      </div>
    </div>
  );
};
