import { useEffect, useRef, useCallback } from 'react';
import { useWindows, WindowId } from '@/contexts/WindowContext';

const SWIPE_THRESHOLD = 50;
const WINDOW_ORDER: WindowId[] = ['home', 'projects', 'skills', 'about', 'contact', 'settings'];

export function useSwipeGesture() {
  const { windows, openWindow, closeWindow, activeWindowId } = useWindows();
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const getOpenWindowIds = useCallback(() => {
    return WINDOW_ORDER.filter(id => {
      const w = windows.find(win => win.id === id);
      return w?.isOpen && !w?.isMinimized;
    });
  }, [windows]);

  useEffect(() => {
    // Only enable on mobile
    if (window.innerWidth >= 768) return;

    const handleTouchStart = (e: TouchEvent) => {
      touchStart.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchStart.current) return;

      const deltaX = e.changedTouches[0].clientX - touchStart.current.x;
      const deltaY = e.changedTouches[0].clientY - touchStart.current.y;

      // Only trigger horizontal swipe (not vertical scrolling)
      if (Math.abs(deltaX) < SWIPE_THRESHOLD || Math.abs(deltaY) > Math.abs(deltaX)) {
        touchStart.current = null;
        return;
      }

      const openIds = WINDOW_ORDER.filter(id => {
        const w = windows.find(win => win.id === id);
        return w?.isOpen && !w?.isMinimized;
      });

      if (openIds.length <= 1) {
        touchStart.current = null;
        return;
      }

      const currentIndex = activeWindowId ? openIds.indexOf(activeWindowId) : 0;

      if (deltaX < -SWIPE_THRESHOLD) {
        // Swipe left → next window
        const nextIndex = (currentIndex + 1) % openIds.length;
        openWindow(openIds[nextIndex]);
      } else if (deltaX > SWIPE_THRESHOLD) {
        // Swipe right → previous window
        const prevIndex = (currentIndex - 1 + openIds.length) % openIds.length;
        openWindow(openIds[prevIndex]);
      }

      touchStart.current = null;
    };

    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [windows, activeWindowId, openWindow]);
}
