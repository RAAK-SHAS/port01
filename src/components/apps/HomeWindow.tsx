import React, { useEffect, useState } from 'react';
import { Home, Sparkles, ArrowRight } from 'lucide-react';
import { Window } from '../desktop/Window';
import { useWindows } from '@/contexts/WindowContext';
import { Button } from '@/components/ui/button';

export const HomeWindow: React.FC = () => {
  const { openWindow } = useWindows();
  const [displayText, setDisplayText] = useState('');
  const fullText = "Welcome to my Portfolio";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 80);
    return () => clearInterval(timer);
  }, []);

  return (
    <Window id="home" title="Home" icon={<Home className="w-4 h-4" />}>
      <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
        {/* Animated Avatar */}
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary via-primary/80 to-purple-500 p-1 animate-float">
            <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
              <span className="text-3xl font-bold text-primary">JD</span>
            </div>
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-card flex items-center justify-center">
            <Sparkles className="w-3 h-3 text-white" />
          </div>
        </div>

        {/* Typing Animation */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground">
            {displayText}
            <span className="animate-pulse">|</span>
          </h1>
          <p className="text-muted-foreground">
            Full Stack Developer & UI/UX Designer
          </p>
        </div>

        {/* Tagline */}
        <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
          Crafting digital experiences with clean code and creative design. 
          Explore my work by opening the apps below.
        </p>

        {/* Quick Actions */}
        <div className="flex flex-wrap justify-center gap-3 pt-4">
          <Button
            variant="default"
            className="gap-2"
            onClick={(e) => {
              e.stopPropagation();
              openWindow('projects');
            }}
          >
            View Projects
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            onClick={(e) => {
              e.stopPropagation();
              openWindow('contact');
            }}
          >
            Get in Touch
          </Button>
        </div>

        {/* Status */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-4">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span>Available for freelance work</span>
        </div>
      </div>
    </Window>
  );
};
