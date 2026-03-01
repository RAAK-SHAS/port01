import React, { useEffect, useState } from 'react';
import { Home, Sparkles, ArrowRight, Zap, Code2, Rocket } from 'lucide-react';
import { Window } from '../desktop/Window';
import { useWindows } from '@/contexts/WindowContext';
import { Button } from '@/components/ui/button';
import { AnimatedLogo } from '../effects/AnimatedLogo';

export const HomeWindow: React.FC = () => {
  const { openWindow } = useWindows();
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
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
    }, 60);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <Window id="home" title="Home" icon={<Home className="w-4 h-4" />}>
      <div className="flex flex-col items-center justify-center h-full text-center space-y-4 sm:space-y-6 md:space-y-8 px-4">
        {/* Animated HEMANT Logo */}
        <div className="relative animate-float">
          {/* Outer glow effect */}
          <div className="absolute -inset-4 sm:-inset-6 rounded-full bg-gradient-primary opacity-20 blur-2xl animate-pulse-slow" />
          
          <div className="block sm:hidden"><AnimatedLogo size={100} /></div>
          <div className="hidden sm:block md:hidden"><AnimatedLogo size={120} /></div>
          <div className="hidden md:block"><AnimatedLogo size={140} /></div>
          
          {/* Status badge */}
          <div className="absolute -top-1 -right-1 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 border-2 border-card flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
          </div>
        </div>

        {/* Typing Animation */}
        <div className="space-y-2 sm:space-y-3">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground font-display">
            {displayText}
            <span className={`text-primary ${showCursor ? 'opacity-100' : 'opacity-0'}`}>|</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-primary font-medium">
            Full Stack Developer & UI/UX Designer
          </p>
        </div>

        {/* Feature Tags */}
        <div className="flex flex-wrap justify-center gap-2">
          {[
            { icon: <Code2 className="w-3 h-3" />, text: 'Clean Code' },
            { icon: <Rocket className="w-3 h-3" />, text: 'Fast Delivery' },
            { icon: <Zap className="w-3 h-3" />, text: 'Modern Stack' },
          ].map((tag) => (
            <div
              key={tag.text}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/50 text-xs text-muted-foreground border border-border/30"
            >
              <span className="text-primary">{tag.icon}</span>
              {tag.text}
            </div>
          ))}
        </div>

        {/* Tagline */}
        <p className="text-xs sm:text-sm text-muted-foreground max-w-sm leading-relaxed">
          Crafting digital experiences with clean code and creative design. 
          Explore my work by opening the apps below.
        </p>

        {/* Quick Actions */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 pt-1 sm:pt-2">
          <Button
            className="gap-2 bg-gradient-primary hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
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
            className="border-primary/30 hover:bg-primary/10 hover:border-primary/50"
            onClick={(e) => {
              e.stopPropagation();
              openWindow('contact');
            }}
          >
            Get in Touch
          </Button>
        </div>

        {/* Status */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          </div>
          <span>Available for freelance work</span>
        </div>
      </div>
    </Window>
  );
};
