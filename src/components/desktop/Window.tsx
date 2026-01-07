import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Minus, Square, X, Copy } from 'lucide-react';
import { useWindows, WindowId } from '@/contexts/WindowContext';
import { cn } from '@/lib/utils';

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
    restoreWindow,
    focusWindow,
    updateWindowPosition,
    updateWindowSize,
    activeWindowId,
  } = useWindows();

  const window = getWindow(id);
  const windowRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeDirection, setResizeDirection] = useState<string>('');
  const dragOffset = useRef({ x: 0, y: 0 });
  const resizeStart = useRef({ x: 0, y: 0, width: 0, height: 0, posX: 0, posY: 0 });
  const [isClosing, setIsClosing] = useState(false);
  const [isMinimizing, setIsMinimizing] = useState(false);

  // Reset animation states when window opens
  useEffect(() => {
    if (window?.isOpen) {
      setIsClosing(false);
      setIsMinimizing(false);
    }
  }, [window?.isOpen]);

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
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && window) {
        const newX = Math.max(0, Math.min(e.clientX - dragOffset.current.x, globalThis.innerWidth - 100));
        const newY = Math.max(0, Math.min(e.clientY - dragOffset.current.y, globalThis.innerHeight - 100));
        updateWindowPosition(id, { x: newX, y: newY });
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

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
      setResizeDirection('');
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, resizeDirection, id, minWidth, minHeight, updateWindowPosition, updateWindowSize, window]);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => closeWindow(id), 200);
  }, [closeWindow, id]);

  const handleMinimize = useCallback(() => {
    setIsMinimizing(true);
    setTimeout(() => {
      minimizeWindow(id);
      setIsMinimizing(false);
    }, 300);
  }, [minimizeWindow, id]);

  const handleMaximize = useCallback(() => {
    if (!window) return;
    if (window.isMaximized) {
      restoreWindow(id);
    } else {
      maximizeWindow(id);
    }
  }, [window, restoreWindow, maximizeWindow, id]);

  // Early return AFTER all hooks
  if (!window || !window.isOpen) return null;

  const windowStyle = window.isMaximized
    ? {
        top: 0,
        left: 0,
        width: '100%',
        height: 'calc(100vh - 60px)',
        zIndex: window.zIndex,
      }
    : {
        top: window.position.y,
        left: window.position.x,
        width: window.size.width,
        height: window.size.height,
        zIndex: window.zIndex,
      };

  return (
    <div
      ref={windowRef}
      className={cn(
        'fixed glass-strong rounded-xl overflow-hidden window-glow flex flex-col',
        isActive ? 'ring-1 ring-primary/30' : '',
        isClosing && 'animate-window-close',
        isMinimizing && 'animate-window-minimize',
        !isClosing && !isMinimizing && !window.isMinimized && 'animate-window-open'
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
        <div className="flex items-center gap-2">
          <span className="text-primary">{icon}</span>
          <span className="text-sm font-medium text-foreground">{title}</span>
        </div>
        <div className="window-controls flex items-center gap-2" onMouseDown={(e) => e.stopPropagation()}>
          <button
            onClick={handleMinimize}
            className="window-control bg-yellow-500 hover:bg-yellow-400 flex items-center justify-center"
          >
            <Minus className="w-2 h-2 text-yellow-900 opacity-0 hover:opacity-100" />
          </button>
          <button
            onClick={handleMaximize}
            className="window-control bg-green-500 hover:bg-green-400 flex items-center justify-center"
          >
            {window.isMaximized ? (
              <Copy className="w-2 h-2 text-green-900 opacity-0 hover:opacity-100" />
            ) : (
              <Square className="w-2 h-2 text-green-900 opacity-0 hover:opacity-100" />
            )}
          </button>
          <button
            onClick={handleClose}
            className="window-control bg-red-500 hover:bg-red-400 flex items-center justify-center"
          >
            <X className="w-2 h-2 text-red-900 opacity-0 hover:opacity-100" />
          </button>
        </div>
      </div>

      {/* Content - Stop propagation to prevent focus stealing when clicking buttons inside */}
      <div 
        className="flex-1 overflow-auto scrollbar-thin p-4"
        onMouseDown={(e) => e.stopPropagation()}
      >
        {children}
      </div>

      {/* Resize Handles - Made larger for easier grabbing */}
      {!window.isMaximized && (
        <>
          {/* Corner handles */}
          <div
            className="absolute top-0 left-0 w-4 h-4 cursor-nw-resize z-10"
            onMouseDown={(e) => handleResizeMouseDown(e, 'nw')}
          />
          <div
            className="absolute top-0 right-0 w-4 h-4 cursor-ne-resize z-10"
            onMouseDown={(e) => handleResizeMouseDown(e, 'ne')}
          />
          <div
            className="absolute bottom-0 left-0 w-4 h-4 cursor-sw-resize z-10"
            onMouseDown={(e) => handleResizeMouseDown(e, 'sw')}
          />
          <div
            className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize z-10"
            onMouseDown={(e) => handleResizeMouseDown(e, 'se')}
          />
          {/* Edge handles */}
          <div
            className="absolute top-0 left-4 right-4 h-2 cursor-n-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 'n')}
          />
          <div
            className="absolute bottom-0 left-4 right-4 h-2 cursor-s-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 's')}
          />
          <div
            className="absolute left-0 top-4 bottom-4 w-2 cursor-w-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 'w')}
          />
          <div
            className="absolute right-0 top-4 bottom-4 w-2 cursor-e-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 'e')}
          />
        </>
      )}
    </div>
  );
};
