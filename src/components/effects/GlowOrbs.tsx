import React from 'react';

export const GlowOrbs: React.FC = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Primary floating orb */}
      <div 
        className="absolute w-[500px] h-[500px] rounded-full animate-orb-float-1"
        style={{
          background: 'radial-gradient(circle, hsl(var(--primary) / 0.15) 0%, transparent 70%)',
          top: '10%',
          left: '10%',
          filter: 'blur(60px)',
        }}
      />
      
      {/* Secondary orb - purple */}
      <div 
        className="absolute w-[400px] h-[400px] rounded-full animate-orb-float-2"
        style={{
          background: 'radial-gradient(circle, hsl(280 80% 60% / 0.12) 0%, transparent 70%)',
          top: '50%',
          right: '5%',
          filter: 'blur(80px)',
        }}
      />
      
      {/* Tertiary orb - accent */}
      <div 
        className="absolute w-[300px] h-[300px] rounded-full animate-orb-float-3"
        style={{
          background: 'radial-gradient(circle, hsl(var(--accent) / 0.1) 0%, transparent 70%)',
          bottom: '20%',
          left: '30%',
          filter: 'blur(50px)',
        }}
      />

      {/* Small accent orbs */}
      <div 
        className="absolute w-[150px] h-[150px] rounded-full animate-pulse-slow"
        style={{
          background: 'radial-gradient(circle, hsl(var(--primary) / 0.2) 0%, transparent 70%)',
          top: '70%',
          left: '60%',
          filter: 'blur(30px)',
        }}
      />
    </div>
  );
};
