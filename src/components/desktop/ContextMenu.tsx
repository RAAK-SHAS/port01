import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RefreshCw, Image, Info, Monitor, FolderOpen, Settings, Layout,
  Wifi, Battery, BatteryCharging, ChevronRight
} from 'lucide-react';
import { useWindows } from '@/contexts/WindowContext';
import { useTheme, wallpapers } from '@/contexts/ThemeContext';
import { cn } from '@/lib/utils';

interface MenuItem {
  label: string;
  icon: React.ReactNode;
  action?: () => void;
  divider?: boolean;
  submenu?: { label: string; action: () => void }[];
}

export const DesktopContextMenu: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [submenuId, setSubmenuId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { openWindow } = useWindows();
  const { setWallpaper, wallpaper } = useTheme();

  const handleContextMenu = useCallback((e: MouseEvent) => {
    // Only show on desktop background, not on windows/taskbar
    const target = e.target as HTMLElement;
    if (target.closest('.glass-premium') || target.closest('.glass-strong') || target.closest('[data-no-context]')) {
      return;
    }
    e.preventDefault();
    
    // Adjust position so menu doesn't go off-screen
    const x = Math.min(e.clientX, window.innerWidth - 220);
    const y = Math.min(e.clientY, window.innerHeight - 350);
    setPosition({ x, y });
    setVisible(true);
    setSubmenuId(null);
  }, []);

  const handleClick = useCallback(() => {
    setVisible(false);
    setSubmenuId(null);
  }, []);

  useEffect(() => {
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('click', handleClick);
    };
  }, [handleContextMenu, handleClick]);

  const handleRefresh = () => {
    setVisible(false);
    window.location.reload();
  };

  const menuItems: (MenuItem & { id: string })[] = [
    {
      id: 'view',
      label: 'View',
      icon: <Layout className="w-4 h-4" />,
      submenu: [
        { label: 'Large Icons', action: () => {} },
        { label: 'Medium Icons', action: () => {} },
        { label: 'Small Icons', action: () => {} },
      ],
    },
    {
      id: 'refresh',
      label: 'Refresh',
      icon: <RefreshCw className="w-4 h-4" />,
      action: handleRefresh,
    },
    {
      id: 'divider1',
      label: '',
      icon: null,
      divider: true,
    },
    {
      id: 'wallpaper',
      label: 'Change Wallpaper',
      icon: <Image className="w-4 h-4" />,
      submenu: wallpapers.map((wp, i) => ({
        label: `Wallpaper ${i + 1}${wp === wallpaper ? ' ✓' : ''}`,
        action: () => { setWallpaper(wp); setVisible(false); },
      })),
    },
    {
      id: 'display',
      label: 'Display Settings',
      icon: <Monitor className="w-4 h-4" />,
      action: () => { openWindow('settings'); setVisible(false); },
    },
    {
      id: 'divider2',
      label: '',
      icon: null,
      divider: true,
    },
    {
      id: 'projects',
      label: 'Open Projects',
      icon: <FolderOpen className="w-4 h-4" />,
      action: () => { openWindow('projects'); setVisible(false); },
    },
    {
      id: 'settings',
      label: 'Personalize',
      icon: <Settings className="w-4 h-4" />,
      action: () => { openWindow('settings'); setVisible(false); },
    },
    {
      id: 'divider3',
      label: '',
      icon: null,
      divider: true,
    },
    {
      id: 'about',
      label: 'About This PC',
      icon: <Info className="w-4 h-4" />,
      action: () => { openWindow('about'); setVisible(false); },
    },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={menuRef}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.15 }}
          className="fixed z-[10000] w-56 py-2 rounded-xl glass-strong border border-border/30 shadow-2xl"
          style={{ left: position.x, top: position.y }}
        >
          {menuItems.map((item) => {
            if (item.divider) {
              return <div key={item.id} className="my-1.5 mx-3 h-px bg-border/30" />;
            }

            return (
              <div key={item.id} className="relative">
                <button
                  onClick={item.action}
                  onMouseEnter={() => item.submenu && setSubmenuId(item.id)}
                  onMouseLeave={() => !item.submenu && setSubmenuId(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  <span className="text-muted-foreground">{item.icon}</span>
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.submenu && <ChevronRight className="w-3 h-3 text-muted-foreground" />}
                </button>

                {/* Submenu */}
                <AnimatePresence>
                  {item.submenu && submenuId === item.id && (
                    <motion.div
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.12 }}
                      className="absolute left-full top-0 ml-1 w-48 py-2 rounded-xl glass-strong border border-border/30 shadow-2xl"
                      onMouseEnter={() => setSubmenuId(item.id)}
                      onMouseLeave={() => setSubmenuId(null)}
                    >
                      {item.submenu.map((sub, i) => (
                        <button
                          key={i}
                          onClick={sub.action}
                          className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
