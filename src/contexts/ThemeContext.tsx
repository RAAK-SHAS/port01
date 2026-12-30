import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'dark' | 'light';
export type CursorStyle = 'default' | 'glow' | 'ring' | 'arrow-glow';
export type WallpaperType = 'static' | 'gradient-waves' | 'starfield' | 'matrix' | 'particles';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  wallpaper: string;
  setWallpaper: (url: string) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  cursorStyle: CursorStyle;
  setCursorStyle: (style: CursorStyle) => void;
  wallpaperType: WallpaperType;
  setWallpaperType: (type: WallpaperType) => void;
}

const wallpapers = [
  'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1920&q=80',
  'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1920&q=80',
  'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1920&q=80',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80',
];

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Remember the visitor's settings between visits
function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? initial : (JSON.parse(saved) as T);
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage unavailable: settings last for this visit only
    }
  }, [key, value]);
  return [value, setValue] as const;
}

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useStored<Theme>('theme', 'dark');
  const [wallpaper, setWallpaper] = useStored('wallpaper', wallpapers[0]);
  const [soundEnabled, setSoundEnabled] = useStored('soundEnabled', true);
  const [cursorStyle, setCursorStyle] = useStored<CursorStyle>('cursorStyle', 'default');
  const [wallpaperType, setWallpaperType] = useStored<WallpaperType>('wallpaperType', 'static');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const toggleSound = () => {
    setSoundEnabled(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{
      theme, toggleTheme,
      wallpaper, setWallpaper,
      soundEnabled, toggleSound,
      cursorStyle, setCursorStyle,
      wallpaperType, setWallpaperType,
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export { wallpapers };
