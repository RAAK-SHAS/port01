import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { useSwipeGesture } from '@/hooks/useSwipeGesture';
import { Taskbar } from './Taskbar';
import { HomeWindow } from '../apps/HomeWindow';
import { ProjectsWindow } from '../apps/ProjectsWindow';
import { SkillsWindow } from '../apps/SkillsWindow';
import { ContactWindow } from '../apps/ContactWindow';
import { AboutWindow } from '../apps/AboutWindow';
import { SettingsWindow } from '../apps/SettingsWindow';
import { ParticleField } from '../effects/ParticleField';
import { GlowOrbs } from '../effects/GlowOrbs';
import { DesktopContextMenu } from './ContextMenu';
import { DesktopIcons } from './DesktopIcons';

export const Desktop: React.FC = () => {
  const { wallpaper } = useTheme();
  
  useKeyboardShortcuts();
  useSwipeGesture();

  return (
    <div className="relative w-screen h-screen overflow-hidden select-none bg-background">
      {/* Base Wallpaper */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{ backgroundImage: `url(${wallpaper})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background/60 via-background/30 to-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
      </div>

      {/* Ambient Effects */}
      <GlowOrbs />
      <ParticleField />

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Desktop Icons */}
      <DesktopIcons />

      {/* Right-Click Context Menu */}
      <DesktopContextMenu />

      {/* Desktop Content Area */}
      <div className="relative w-full h-[calc(100vh-56px)] z-10">
        <HomeWindow />
        <ProjectsWindow />
        <SkillsWindow />
        <ContactWindow />
        <AboutWindow />
        <SettingsWindow />
      </div>

      {/* Taskbar */}
      <Taskbar />
    </div>
  );
};
