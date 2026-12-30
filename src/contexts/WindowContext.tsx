import React, { createContext, useContext, useState, useCallback, ReactNode, useRef } from 'react';

export type WindowId = 'home' | 'projects' | 'skills' | 'contact' | 'about' | 'settings';

export interface WindowState {
  id: WindowId;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
}

interface WindowContextType {
  windows: WindowState[];
  activeWindowId: WindowId | null;
  openWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  minimizeWindow: (id: WindowId) => void;
  maximizeWindow: (id: WindowId) => void;
  restoreWindow: (id: WindowId) => void;
  unmaximizeWindow: (id: WindowId) => void;
  focusWindow: (id: WindowId) => void;
  updateWindowPosition: (id: WindowId, position: { x: number; y: number }) => void;
  updateWindowSize: (id: WindowId, size: { width: number; height: number }) => void;
  getWindow: (id: WindowId) => WindowState | undefined;
  highestZIndex: number;
}

const defaultWindowConfigs: Record<WindowId, { width: number; height: number }> = {
  home: { width: 550, height: 550 },
  projects: { width: 800, height: 600 },
  skills: { width: 600, height: 500 },
  contact: { width: 500, height: 550 },
  about: { width: 700, height: 550 },
  settings: { width: 450, height: 400 },
};

const isMobileScreen = () => window.innerWidth < 768;
const getRandomOffset = () => Math.floor(Math.random() * 100) + 50;

const createInitialWindows = (): WindowState[] => {
  const mobile = isMobileScreen();
  return (Object.keys(defaultWindowConfigs) as WindowId[]).map((id, index) => ({
    id,
    isOpen: false,
    isMinimized: false,
    isMaximized: mobile, // Auto-maximize on mobile
    position: mobile 
      ? { x: 0, y: 0 }
      : { 
          x: 100 + getRandomOffset() + (index * 30), 
          y: 50 + getRandomOffset() + (index * 20) 
        },
    size: defaultWindowConfigs[id],
    zIndex: 10 + index,
  }));
};

const WindowContext = createContext<WindowContextType | undefined>(undefined);

export const WindowProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [windows, setWindows] = useState<WindowState[]>(createInitialWindows());
  const [activeWindowId, setActiveWindowId] = useState<WindowId | null>(null);
  // Use ref for zIndex to prevent callback recreation
  const zIndexRef = useRef(100);
  const [highestZIndex, setHighestZIndex] = useState(100);

  const getWindow = useCallback((id: WindowId) => {
    return windows.find(w => w.id === id);
  }, [windows]);

  const focusWindow = useCallback((id: WindowId) => {
    setWindows(prev => {
      const currentWindow = prev.find(w => w.id === id);
      if (!currentWindow || !currentWindow.isOpen) return prev;
      
      zIndexRef.current += 1;
      const newZIndex = zIndexRef.current;
      setHighestZIndex(newZIndex);
      setActiveWindowId(id);
      return prev.map(w => 
        w.id === id ? { ...w, zIndex: newZIndex } : w
      );
    });
  }, []); // No dependencies - uses ref

  const openWindow = useCallback((id: WindowId) => {
    const mobile = isMobileScreen();
    setWindows(prev => {
      zIndexRef.current += 1;
      const newZIndex = zIndexRef.current;
      setHighestZIndex(newZIndex);
      setActiveWindowId(id);
      return prev.map(w => 
        w.id === id ? { 
          ...w, 
          isOpen: true, 
          isMinimized: false, 
          isMaximized: mobile ? true : w.isMaximized,
          position: mobile ? { x: 0, y: 0 } : w.position,
          zIndex: newZIndex 
        } : w
      );
    });
  }, []); // No dependencies - uses ref

  const closeWindow = useCallback((id: WindowId) => {
    setWindows(prev => {
      const updated = prev.map(w => 
        w.id === id ? { ...w, isOpen: false, isMinimized: false, isMaximized: false } : w
      );
      // Find next window to focus
      const openWindows = updated.filter(w => w.isOpen && !w.isMinimized);
      const topWindow = openWindows.sort((a, b) => b.zIndex - a.zIndex)[0];
      setActiveWindowId(topWindow?.id || null);
      return updated;
    });
  }, []);

  const minimizeWindow = useCallback((id: WindowId) => {
    setWindows(prev => {
      const updated = prev.map(w => 
        w.id === id ? { ...w, isMinimized: true } : w
      );
      // Find next window to focus
      const openWindows = updated.filter(w => w.isOpen && !w.isMinimized);
      const topWindow = openWindows.sort((a, b) => b.zIndex - a.zIndex)[0];
      setActiveWindowId(topWindow?.id || null);
      return updated;
    });
  }, []);

  const maximizeWindow = useCallback((id: WindowId) => {
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, isMaximized: true } : w
    ));
    focusWindow(id);
  }, [focusWindow]);

  const restoreWindow = useCallback((id: WindowId) => {
    zIndexRef.current += 1;
    const newZIndex = zIndexRef.current;
    setHighestZIndex(newZIndex);
    setActiveWindowId(id);
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, isMinimized: false, zIndex: newZIndex } : w
    ));
  }, []); // No dependencies - uses ref

  const unmaximizeWindow = useCallback((id: WindowId) => {
    setWindows(prev => prev.map(w => (w.id === id ? { ...w, isMaximized: false } : w)));
    focusWindow(id);
  }, [focusWindow]);

  const updateWindowPosition = useCallback((id: WindowId, position: { x: number; y: number }) => {
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, position } : w
    ));
  }, []);

  const updateWindowSize = useCallback((id: WindowId, size: { width: number; height: number }) => {
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, size } : w
    ));
  }, []);

  return (
    <WindowContext.Provider value={{
      windows,
      activeWindowId,
      openWindow,
      closeWindow,
      minimizeWindow,
      maximizeWindow,
      restoreWindow,
      unmaximizeWindow,
      focusWindow,
      updateWindowPosition,
      updateWindowSize,
      getWindow,
      highestZIndex,
    }}>
      {children}
    </WindowContext.Provider>
  );
};

export const useWindows = () => {
  const context = useContext(WindowContext);
  if (!context) {
    throw new Error('useWindows must be used within a WindowProvider');
  }
  return context;
};
