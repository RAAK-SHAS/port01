import { WindowProvider } from '@/contexts/WindowContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Desktop } from '@/components/desktop/Desktop';
import { BootScreen } from '@/components/effects/BootScreen';
import { LockScreen } from '@/components/effects/LockScreen';
import { useEffect, useRef, useState, useCallback } from 'react';
import { useWindows } from '@/contexts/WindowContext';

const DesktopLoader = () => {
  const { openWindow } = useWindows();
  const hasOpened = useRef(false);
  const [phase, setPhase] = useState<'boot' | 'lock' | 'desktop'>('boot');

  const handleBootComplete = useCallback(() => {
    setPhase('lock');
  }, []);

  const handleUnlock = useCallback(() => {
    setPhase('desktop');
  }, []);

  useEffect(() => {
    if (phase === 'desktop' && !hasOpened.current) {
      hasOpened.current = true;
      const timer = setTimeout(() => {
        openWindow('home');
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [phase, openWindow]);

  return (
    <>
      {phase === 'boot' && <BootScreen onComplete={handleBootComplete} />}
      {phase === 'lock' && <LockScreen onUnlock={handleUnlock} />}
      <Desktop />
    </>
  );
};

const Index = () => {
  return (
    <ThemeProvider>
      <WindowProvider>
        <DesktopLoader />
      </WindowProvider>
    </ThemeProvider>
  );
};

export default Index;
