import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { Taskbar } from './Taskbar';
import { HomeWindow } from '../apps/HomeWindow';
import { ProjectsWindow } from '../apps/ProjectsWindow';
import { SkillsWindow } from '../apps/SkillsWindow';
import { ContactWindow } from '../apps/ContactWindow';
import { AboutWindow } from '../apps/AboutWindow';
import { SettingsWindow } from '../apps/SettingsWindow';

export const Desktop: React.FC = () => {
  const { wallpaper } = useTheme();
  
  // Enable keyboard shortcuts for window management
  useKeyboardShortcuts();

  return (
    <div className="relative w-screen h-screen overflow-hidden select-none">
      {/* Wallpaper */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${wallpaper})` }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-background/30 via-transparent to-background/50" />
      </div>

      {/* Desktop Content Area */}
      <div className="relative w-full h-[calc(100vh-56px)]">
        {/* Windows */}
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
