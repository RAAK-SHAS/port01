import React from 'react';
import { Settings, Sun, Moon, Image, Check, MousePointer, Volume2, VolumeX, Palette, Sparkles, Binary, Orbit, Waves } from 'lucide-react';
import { Window } from '../desktop/Window';
import { useTheme, wallpapers, CursorStyle, WallpaperType } from '@/contexts/ThemeContext';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

const cursorOptions: { id: CursorStyle; label: string; desc: string }[] = [
  { id: 'default', label: 'System Default', desc: 'Standard cursor' },
  { id: 'glow', label: 'Glowing Dot', desc: 'Cyan glow with trail' },
  { id: 'ring', label: 'Pulse Ring', desc: 'Animated ring on click' },
  { id: 'arrow-glow', label: 'Neon Arrow', desc: 'Themed arrow cursor' },
];

const wallpaperTypeOptions: { id: WallpaperType; label: string; icon: React.ReactNode }[] = [
  { id: 'static', label: 'Static Image', icon: <Image className="w-4 h-4" /> },
  { id: 'gradient-waves', label: 'Gradient Waves', icon: <Waves className="w-4 h-4" /> },
  { id: 'starfield', label: 'Starfield', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'matrix', label: 'Matrix Rain', icon: <Binary className="w-4 h-4" /> },
  { id: 'particles', label: 'Particles', icon: <Orbit className="w-4 h-4" /> },
];

export const SettingsWindow: React.FC = () => {
  const {
    theme, toggleTheme,
    wallpaper, setWallpaper,
    soundEnabled, toggleSound,
    cursorStyle, setCursorStyle,
    wallpaperType, setWallpaperType,
  } = useTheme();

  return (
    <Window id="settings" title="Settings" icon={<Settings className="w-4 h-4" />} minWidth={300}>
      <div className="space-y-6">
        {/* Theme Toggle */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
            {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            Appearance
          </h3>
          <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
            <div>
              <p className="text-sm text-foreground">Dark Mode</p>
              <p className="text-xs text-muted-foreground">Use dark theme for the interface</p>
            </div>
            <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
          </div>
        </div>

        {/* Sound Toggle */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            Sound Effects
          </h3>
          <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
            <div>
              <p className="text-sm text-foreground">UI Sounds</p>
              <p className="text-xs text-muted-foreground">Play sounds for window actions</p>
            </div>
            <Switch checked={soundEnabled} onCheckedChange={toggleSound} />
          </div>
        </div>

        {/* Cursor Style */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
            <MousePointer className="w-4 h-4" />
            Cursor Style
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {cursorOptions.map(opt => (
              <button
                key={opt.id}
                onClick={() => setCursorStyle(opt.id)}
                className={cn(
                  'p-3 rounded-lg text-left transition-all border',
                  cursorStyle === opt.id
                    ? 'bg-primary/15 border-primary/40 text-foreground'
                    : 'bg-secondary/20 border-transparent text-muted-foreground hover:bg-secondary/40'
                )}
              >
                <p className="text-xs font-medium">{opt.label}</p>
                <p className="text-[10px] opacity-70">{opt.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Wallpaper Type */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Wallpaper Type
          </h3>
          <div className="flex flex-wrap gap-2">
            {wallpaperTypeOptions.map(opt => (
              <button
                key={opt.id}
                onClick={() => setWallpaperType(opt.id)}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all border',
                  wallpaperType === opt.id
                    ? 'bg-primary/15 border-primary/40 text-foreground'
                    : 'bg-secondary/20 border-transparent text-muted-foreground hover:bg-secondary/40'
                )}
              >
                {opt.icon}
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Static Wallpaper Selection (only show when static) */}
        {wallpaperType === 'static' && (
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
              <Image className="w-4 h-4" />
              Wallpaper Image
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {wallpapers.map((wp, index) => (
                <button
                  key={index}
                  onClick={() => setWallpaper(wp)}
                  className={cn(
                    'relative aspect-video rounded-lg overflow-hidden border-2 transition-all',
                    wallpaper === wp
                      ? 'border-primary ring-2 ring-primary/30'
                      : 'border-transparent hover:border-border'
                  )}
                >
                  <img src={wp} alt={`Wallpaper ${index + 1}`} className="w-full h-full object-cover" />
                  {wallpaper === wp && (
                    <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                        <Check className="w-4 h-4 text-primary-foreground" />
                      </div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* About */}
        <div className="space-y-3 pt-4 border-t border-border/30">
          <h3 className="text-sm font-medium text-foreground">About</h3>
          <div className="p-4 rounded-lg bg-secondary/30 space-y-2">
            <p className="text-sm text-foreground font-medium">Portfolio OS</p>
            <p className="text-xs text-muted-foreground">Version 1.0.0</p>
            <p className="text-xs text-muted-foreground">
              A Windows-inspired portfolio experience built with React, TypeScript, and Tailwind CSS.
            </p>
          </div>
        </div>

        {/* Tips */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">Tips</h3>
          <div className="text-xs text-muted-foreground space-y-2">
            <p>• Drag windows by their title bar</p>
            <p>• Resize windows from any edge or corner</p>
            <p>• Double-click title bar to maximize</p>
            <p>• Click taskbar icons to open or focus apps</p>
          </div>
        </div>
      </div>
    </Window>
  );
};
