import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Volume2, X, Moon } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/lib/utils';
import { useSoundEffects } from '@/hooks/useSoundEffects';

export const NotificationCenter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme, soundEnabled, toggleSound } = useTheme();
  const { playSound } = useSoundEffects();
  const [notifications, setNotifications] = useState([
    { id: '1', title: 'Welcome!', message: 'Thanks for visiting my portfolio', time: 'Just now', read: false },
    { id: '2', title: 'New Project', message: 'Check out my latest work in Projects', time: 'Just now', read: false },
  ]);

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const quickSettings = [
    { icon: <Moon className="w-4 h-4" />, label: 'Dark mode', active: theme === 'dark', onClick: toggleTheme },
    { icon: <Volume2 className="w-4 h-4" />, label: 'Sound', active: soundEnabled, onClick: toggleSound },
  ];

  return (
    <>
      {/* Trigger button in taskbar */}
      <motion.button
        aria-label="Notifications"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen) playSound('notification');
        }}
        className="relative p-2 md:p-2.5 rounded-xl hover:bg-secondary/50 transition-colors duration-300 text-muted-foreground hover:text-foreground"
      >
        <Bell className="w-4 h-4" />
        {notifications.length > 0 && (
          <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary animate-pulse" />
        )}
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9998]"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="fixed bottom-16 right-4 w-80 max-h-[70vh] rounded-2xl glass-strong border border-border/30 shadow-2xl z-[9999] overflow-hidden"
            >
              {/* Notifications */}
              <div className="p-4 border-b border-border/20">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-foreground font-display">Notifications</h3>
                  {notifications.length > 0 && (
                    <button
                      onClick={() => setNotifications([])}
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Clear all
                    </button>
                  )}
                </div>
                <div className="space-y-2 max-h-40 overflow-y-auto scrollbar-thin">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-muted-foreground text-center py-4">No new notifications</p>
                  ) : (
                    notifications.map((notif) => (
                      <motion.div
                        key={notif.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex items-start gap-3 p-2.5 rounded-lg bg-secondary/30 group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <Bell className="w-4 h-4 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-foreground">{notif.title}</p>
                          <p className="text-[11px] text-muted-foreground truncate">{notif.message}</p>
                          <p className="text-[10px] text-muted-foreground/60 mt-0.5">{notif.time}</p>
                        </div>
                        <button
                          onClick={() => dismissNotification(notif.id)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-secondary/50 rounded"
                        >
                          <X className="w-3 h-3 text-muted-foreground" />
                        </button>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>

              {/* Quick Settings Grid */}
              <div className="p-4">
                <h3 className="text-sm font-semibold text-foreground font-display mb-3">Quick Settings</h3>
                <div className="grid grid-cols-2 gap-2">
                  {quickSettings.map((setting) => (
                    <motion.button
                      key={setting.label}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={setting.onClick}
                      className={cn(
                        'flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all',
                        setting.active
                          ? 'bg-primary/20 text-primary'
                          : 'bg-secondary/30 text-muted-foreground hover:bg-secondary/50'
                      )}
                    >
                      {setting.icon}
                      <span className="text-[10px] font-medium">{setting.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
