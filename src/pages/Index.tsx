import { WindowProvider } from '@/contexts/WindowContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Desktop } from '@/components/desktop/Desktop';
import { BootScreen } from '@/components/effects/BootScreen';
import { useEffect, useRef, useState, useCallback } from 'react';
import { useWindows } from '@/contexts/WindowContext';

const DesktopLoader = () => {
  const { openWindow } = useWindows();
  const hasOpened = useRef(false);
  const [booted, setBooted] = useState(false);

  const handleBootComplete = useCallback(() => {
    setBooted(true);
  }, []);

  useEffect(() => {
    if (booted && !hasOpened.current) {
      hasOpened.current = true;
      const timer = setTimeout(() => {
        openWindow('home');
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [booted, openWindow]);

  return (
    <>
      {!booted && <BootScreen onComplete={handleBootComplete} />}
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
