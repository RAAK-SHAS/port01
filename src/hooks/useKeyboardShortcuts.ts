import { useEffect, useCallback } from 'react';
import { useWindows, WindowId } from '@/contexts/WindowContext';

export const useKeyboardShortcuts = () => {
  const {
    windows,
    activeWindowId,
    closeWindow,
    minimizeWindow,
    focusWindow,
    openWindow,
  } = useWindows();

  const getOpenWindows = useCallback(() => {
    return windows.filter(w => w.isOpen && !w.isMinimized).sort((a, b) => b.zIndex - a.zIndex);
  }, [windows]);

  const cycleWindows = useCallback((reverse: boolean = false) => {
    const openWindows = getOpenWindows();
    if (openWindows.length <= 1) return;

    const currentIndex = openWindows.findIndex(w => w.id === activeWindowId);
    let nextIndex: number;
    
    if (reverse) {
      nextIndex = currentIndex <= 0 ? openWindows.length - 1 : currentIndex - 1;
    } else {
      nextIndex = currentIndex >= openWindows.length - 1 ? 0 : currentIndex + 1;
    }
    
    focusWindow(openWindows[nextIndex].id);
  }, [activeWindowId, getOpenWindows, focusWindow]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Do not act while someone is typing (Escape would throw away a half-written message)
      if ((e.target as HTMLElement).closest?.('input, textarea')) return;

      // Alt+Tab - Cycle through windows
      if (e.altKey && e.key === 'Tab') {
        e.preventDefault();
        cycleWindows(e.shiftKey);
        return;
      }

      // Escape - Close active window
      if (e.key === 'Escape' && activeWindowId) {
        e.preventDefault();
        closeWindow(activeWindowId);
        return;
      }

      // Alt+F4 - Close active window
      if (e.altKey && e.key === 'F4' && activeWindowId) {
        e.preventDefault();
        closeWindow(activeWindowId);
        return;
      }

      // Alt+M - Minimize active window
      if (e.altKey && e.key.toLowerCase() === 'm' && activeWindowId) {
        e.preventDefault();
        minimizeWindow(activeWindowId);
        return;
      }

      // Quick open shortcuts (Alt + number)
      const windowOrder: WindowId[] = ['home', 'projects', 'skills', 'contact', 'about', 'settings'];
      if (e.altKey && e.key >= '1' && e.key <= '6') {
        e.preventDefault();
        const index = parseInt(e.key) - 1;
        if (windowOrder[index]) {
          openWindow(windowOrder[index]);
        }
        return;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeWindowId, closeWindow, minimizeWindow, cycleWindows, openWindow]);
};
