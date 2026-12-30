import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Minus, Square, X, Copy } from 'lucide-react';
import { useWindows, WindowId } from '@/contexts/WindowContext';
import { cn } from '@/lib/utils';
import { useSoundEffects } from '@/hooks/useSoundEffects';

interface WindowProps {
  id: WindowId;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  minWidth?: number;
  minHeight?: number;
}

export const Window: React.FC<WindowProps> = ({
  id,
  title,
  icon,
  children,
  minWidth = 300,
  minHeight = 200,
}) => {
  const {
    getWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    unmaximizeWindow,
    focusWindow,
    updateWindowPosition,
    updateWindowSize,
    activeWindowId,
  } = useWindows();

  const { playSound } = useSoundEffects();

  const window = getWindow(id);
  const windowRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeDirection, setResizeDirection] = useState<string>('');
  const [showSnapPreview, setShowSnapPreview] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const resizeStart = useRef({ x: 0, y: 0, width: 0, height: 0, posX: 0, posY: 0 });
  const [isClosing, setIsClosing] = useState(false);
  const [isMinimizing, setIsMinimizing] = useState(false);

  // Reset animation states and play sound when window opens
  const prevOpenRef = useRef(false);
  useEffect(() => {
    if (window?.isOpen && !prevOpenRef.current) {
      setIsClosing(false);
      setIsMinimizing(false);
      playSound('open');
    }
    prevOpenRef.current = !!window?.isOpen;
  }, [window?.isOpen, playSound]);

  const isActive = activeWindowId === id;

  const handleWindowFocus = useCallback(() => {
    if (activeWindowId !== id) {
      focusWindow(id);
    }
  }, [focusWindow, id, activeWindowId]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    // Don't focus if clicking on window controls
    const target = e.target as HTMLElement;
    if (target.closest('.window-controls')) return;
    
    // Only focus on mousedown of the window container itself or title bar
    // This prevents focus stealing when clicking interactive elements
    handleWindowFocus();
  }, [handleWindowFocus]);

  const handleTitleBarMouseDown = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.window-controls')) return;
    if (!window || window.isMaximized) return;
    
    setIsDragging(true);
    dragOffset.current = {
      x: e.clientX - window.position.x,
      y: e.clientY - window.position.y,
    };
    focusWindow(id);
  }, [window, focusWindow, id]);

  const handleResizeMouseDown = useCallback((e: React.MouseEvent, direction: string) => {
    e.stopPropagation();
    if (!window || window.isMaximized) return;
    
    setIsResizing(true);
    setResizeDirection(direction);
    resizeStart.current = {
      x: e.clientX,
      y: e.clientY,
      width: window.size.width,
      height: window.size.height,
      posX: window.position.x,
      posY: window.position.y,
    };
    focusWindow(id);
  }, [window, focusWindow, id]);

  useEffect(() => {
    const SNAP_THRESHOLD = 20; // pixels from top to trigger snap preview

    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && window) {
        const newX = Math.max(0, Math.min(e.clientX - dragOffset.current.x, globalThis.innerWidth - 100));
        const newY = Math.max(0, Math.min(e.clientY - dragOffset.current.y, globalThis.innerHeight - 100));
        updateWindowPosition(id, { x: newX, y: newY });

        // Show snap preview when near top edge
        if (e.clientY <= SNAP_THRESHOLD) {
          setShowSnapPreview(true);
        } else {
          setShowSnapPreview(false);
        }
      }

      if (isResizing && window) {
        const deltaX = e.clientX - resizeStart.current.x;
        const deltaY = e.clientY - resizeStart.current.y;

        let newWidth = resizeStart.current.width;
        let newHeight = resizeStart.current.height;
        let newX = resizeStart.current.posX;
        let newY = resizeStart.current.posY;

        if (resizeDirection.includes('e')) {
          newWidth = Math.max(minWidth, resizeStart.current.width + deltaX);
        }
        if (resizeDirection.includes('w')) {
          const potentialWidth = resizeStart.current.width - deltaX;
          if (potentialWidth >= minWidth) {
            newWidth = potentialWidth;
            newX = resizeStart.current.posX + deltaX;
          }
        }
        if (resizeDirection.includes('s')) {
          newHeight = Math.max(minHeight, resizeStart.current.height + deltaY);
        }
        if (resizeDirection.includes('n')) {
          const potentialHeight = resizeStart.current.height - deltaY;
          if (potentialHeight >= minHeight) {
            newHeight = potentialHeight;
            newY = resizeStart.current.posY + deltaY;
          }
        }

        updateWindowSize(id, { width: newWidth, height: newHeight });
        updateWindowPosition(id, { x: newX, y: newY });
      }
    };

    const handleMouseUp = (e: MouseEvent) => {
      // Snap to maximize if released near top edge while dragging
      if (isDragging && e.clientY <= SNAP_THRESHOLD && !window?.isMaximized) {
        maximizeWindow(id);
      }
      
      setIsDragging(false);
      setIsResizing(false);
      setResizeDirection('');
      setShowSnapPreview(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, resizeDirection, id, minWidth, minHeight, updateWindowPosition, updateWindowSize, window, maximizeWindow]);

  const handleClose = useCallback(() => {
    playSound('close');
    setIsClosing(true);
    setTimeout(() => closeWindow(id), 250);
  }, [closeWindow, id, playSound]);

  const handleMinimize = useCallback(() => {
    playSound('minimize');
    setIsMinimizing(true);
    setTimeout(() => {
      minimizeWindow(id);
      setIsMinimizing(false);
    }, 400);
  }, [minimizeWindow, id, playSound]);

  const handleMaximize = useCallback(() => {
    if (!window) return;
    playSound('maximize');
    if (window.isMaximized) {
      unmaximizeWindow(id);
    } else {
      maximizeWindow(id);
    }
  }, [window, unmaximizeWindow, maximizeWindow, id, playSound]);

  // Early return AFTER all hooks
  if (!window || !window.isOpen || (window.isMinimized && !isMinimizing)) return null;

  const isMobile = globalThis.innerWidth < 768;
  const windowStyle = window.isMaximized
    ? {
        top: 0,
        left: 0,
        width: '100%',
        height: isMobile ? 'calc(100vh - 56px)' : 'calc(100vh - 60px)',
        zIndex: window.zIndex,
      }
    : {
        top: Math.max(0, Math.min(window.position.y, globalThis.innerHeight - 60 - Math.min(window.size.height, globalThis.innerHeight - 60))),
        left: Math.max(0, Math.min(window.position.x, globalThis.innerWidth - Math.min(window.size.width, globalThis.innerWidth))),
        width: Math.min(window.size.width, globalThis.innerWidth),
        height: Math.min(window.size.height, globalThis.innerHeight - 60),
        zIndex: window.zIndex,
      };

  return (
    <>
      {/* Snap Preview Overlay */}
      {showSnapPreview && (
        <div className="fixed inset-0 z-[9998] pointer-events-none">
          <div className="absolute inset-x-4 top-4 bottom-[64px] rounded-2xl border-2 border-primary/50 bg-primary/10 backdrop-blur-sm animate-pulse" />
        </div>
      )}
      
      <div
        ref={windowRef}
        className={cn(
          'fixed glass-premium rounded-2xl overflow-hidden flex flex-col transition-shadow duration-300',
          isActive ? 'window-glow-active ring-1 ring-primary/20' : 'window-glow',
          isClosing && 'animate-window-close',
          isMinimizing && 'animate-window-minimize',
          !isClosing && !isMinimizing && !window.isMinimized && 'animate-window-open',
          isDragging && 'cursor-grabbing'
        )}
        style={windowStyle}
        onMouseDown={handleMouseDown}
      >
      {/* Title Bar */}
      <div
        className="window-title-bar flex-shrink-0"
        onMouseDown={handleTitleBarMouseDown}
        onDoubleClick={handleMaximize}
      >
        <div className="flex items-center gap-3">
          <span className="text-primary icon-glow">{icon}</span>
          <span className="text-sm font-medium text-foreground font-display">{title}</span>
        </div>
        <div className="window-controls flex items-center gap-2.5" onMouseDown={(e) => e.stopPropagation()}>
          <button
            onClick={handleMinimize}
            aria-label="Minimize"
            className="window-control bg-amber-500 hover:bg-amber-400 flex items-center justify-center group"
          >
            <Minus className="w-2 h-2 text-amber-900 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          <button
            onClick={handleMaximize}
            aria-label="Maximize"
            className="window-control bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center group"
          >
            {window.isMaximized ? (
              <Copy className="w-2 h-2 text-emerald-900 opacity-0 group-hover:opacity-100 transition-opacity" />
            ) : (
              <Square className="w-2 h-2 text-emerald-900 opacity-0 group-hover:opacity-100 transition-opacity" />
            )}
          </button>
          <button
            onClick={handleClose}
            aria-label="Close"
            className="window-control bg-rose-500 hover:bg-rose-400 flex items-center justify-center group"
          >
            <X className="w-2 h-2 text-rose-900 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>
      </div>

      {/* Content - Stop propagation to prevent focus stealing when clicking buttons inside */}
      <div 
        className="flex-1 overflow-auto scrollbar-thin p-5"
        onMouseDown={(e) => e.stopPropagation()}
      >
        {children}
      </div>

      {/* Resize Handles - Made larger for easier grabbing */}
      {!window.isMaximized && (
        <>
          {/* Corner handles */}
          <div
            className="absolute top-0 left-0 w-5 h-5 cursor-nw-resize z-10"
            onMouseDown={(e) => handleResizeMouseDown(e, 'nw')}
          />
          <div
            className="absolute top-0 right-0 w-5 h-5 cursor-ne-resize z-10"
            onMouseDown={(e) => handleResizeMouseDown(e, 'ne')}
          />
          <div
            className="absolute bottom-0 left-0 w-5 h-5 cursor-sw-resize z-10"
            onMouseDown={(e) => handleResizeMouseDown(e, 'sw')}
          />
          <div
            className="absolute bottom-0 right-0 w-5 h-5 cursor-se-resize z-10"
            onMouseDown={(e) => handleResizeMouseDown(e, 'se')}
          />
          {/* Edge handles */}
          <div
            className="absolute top-0 left-5 right-5 h-2 cursor-n-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 'n')}
          />
          <div
            className="absolute bottom-0 left-5 right-5 h-2 cursor-s-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 's')}
          />
          <div
            className="absolute left-0 top-5 bottom-5 w-2 cursor-w-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 'w')}
          />
          <div
            className="absolute right-0 top-5 bottom-5 w-2 cursor-e-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 'e')}
          />
        </>
      )}
      </div>
    </>
  );
};
