import React from 'react';
import { Settings, Sun, Moon, Image, Check } from 'lucide-react';
import { Window } from '../desktop/Window';
import { useTheme, wallpapers } from '@/contexts/ThemeContext';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

export const SettingsWindow: React.FC = () => {
  const { theme, toggleTheme, wallpaper, setWallpaper } = useTheme();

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
            <Switch
              checked={theme === 'dark'}
              onCheckedChange={toggleTheme}
            />
          </div>
        </div>

        {/* Wallpaper Selection */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
            <Image className="w-4 h-4" />
            Wallpaper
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
                <img
                  src={wp}
                  alt={`Wallpaper ${index + 1}`}
                  className="w-full h-full object-cover"
                />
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

        {/* Keyboard Shortcuts */}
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
