import { WindowProvider } from '@/contexts/WindowContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Desktop } from '@/components/desktop/Desktop';
import { useEffect, useRef } from 'react';
import { useWindows } from '@/contexts/WindowContext';

const DesktopLoader = () => {
  const { openWindow, maximizeWindow } = useWindows();
  const hasOpened = useRef(false);

  useEffect(() => {
    // Open and maximize Home window only once on mount
    if (!hasOpened.current) {
      hasOpened.current = true;
      const timer = setTimeout(() => {
        openWindow('home');
        // Maximize after a short delay to ensure window is open
        setTimeout(() => {
          maximizeWindow('home');
        }, 100);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []); // Empty deps - only run once

  return <Desktop />;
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
