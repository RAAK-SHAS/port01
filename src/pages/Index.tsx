import { WindowProvider } from '@/contexts/WindowContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Desktop } from '@/components/desktop/Desktop';
import { useEffect } from 'react';
import { useWindows } from '@/contexts/WindowContext';

const DesktopLoader = () => {
  const { openWindow } = useWindows();

  useEffect(() => {
    // Open Home window by default after a short delay
    const timer = setTimeout(() => {
      openWindow('home');
    }, 500);
    return () => clearTimeout(timer);
  }, [openWindow]);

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
