import React, { useEffect, useState, useRef } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

export const CustomCursor: React.FC = () => {
  const { cursorStyle } = useTheme();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [clicking, setClicking] = useState(false);
  const trailRef = useRef<{ x: number; y: number }[]>([]);

  useEffect(() => {
    if (cursorStyle === 'default') {
      document.body.style.cursor = '';
      return;
    }

    document.body.style.cursor = 'none';
    // Apply to all elements
    const style = document.createElement('style');
    style.id = 'custom-cursor-style';
    style.textContent = '* { cursor: none !important; }';
    document.head.appendChild(style);

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      trailRef.current = [...trailRef.current.slice(-5), { x: e.clientX, y: e.clientY }];
    };
    const handleDown = () => setClicking(true);
    const handleUp = () => setClicking(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      document.body.style.cursor = '';
      document.getElementById('custom-cursor-style')?.remove();
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [cursorStyle]);

  if (cursorStyle === 'default') return null;

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  if (isMobile) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999]">
      {cursorStyle === 'glow' && (
        <>
          {/* Glow trail */}
          <div
            className="absolute rounded-full transition-transform duration-75"
            style={{
              left: pos.x - 20,
              top: pos.y - 20,
              width: 40,
              height: 40,
              background: 'radial-gradient(circle, hsl(var(--primary) / 0.15) 0%, transparent 70%)',
              filter: 'blur(8px)',
            }}
          />
          {/* Core dot */}
          <div
            className="absolute rounded-full transition-transform duration-75"
            style={{
              left: pos.x - (clicking ? 4 : 5),
              top: pos.y - (clicking ? 4 : 5),
              width: clicking ? 8 : 10,
              height: clicking ? 8 : 10,
              background: 'hsl(var(--primary))',
              boxShadow: '0 0 12px hsl(var(--primary) / 0.6), 0 0 24px hsl(var(--primary) / 0.3)',
              transition: 'width 0.1s, height 0.1s, left 0.05s, top 0.05s',
            }}
          />
        </>
      )}

      {cursorStyle === 'ring' && (
        <>
          {/* Outer ring */}
          <div
            className="absolute rounded-full border-2 transition-all duration-150"
            style={{
              left: pos.x - (clicking ? 12 : 18),
              top: pos.y - (clicking ? 12 : 18),
              width: clicking ? 24 : 36,
              height: clicking ? 24 : 36,
              borderColor: 'hsl(var(--primary) / 0.6)',
              boxShadow: clicking ? '0 0 20px hsl(var(--primary) / 0.4)' : 'none',
            }}
          />
          {/* Inner dot */}
          <div
            className="absolute rounded-full"
            style={{
              left: pos.x - 3,
              top: pos.y - 3,
              width: 6,
              height: 6,
              background: 'hsl(var(--primary))',
            }}
          />
        </>
      )}

      {cursorStyle === 'arrow-glow' && (
        <div
          style={{
            position: 'absolute',
            left: pos.x,
            top: pos.y,
            filter: `drop-shadow(0 0 6px hsl(var(--primary) / 0.6))`,
            transform: clicking ? 'scale(0.85)' : 'scale(1)',
            transition: 'transform 0.1s',
          }}
        >
          <svg width="24" height="28" viewBox="0 0 24 28" fill="none">
            <path
              d="M2 2L2 22L7.5 16.5L12.5 26L16 24.5L11 15H19L2 2Z"
              fill="hsl(var(--primary))"
              stroke="hsl(var(--primary-foreground))"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      )}
    </div>
  );
};
