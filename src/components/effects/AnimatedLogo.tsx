import React from 'react';

export const AnimatedLogo: React.FC<{ size?: number }> = ({ size = 120 }) => {
  return (
    <div 
      className="animated-logo-container"
      style={{ width: size, height: size }}
    >
      <div className="animated-logo-circle">
        <span className="animated-logo-letter" />
      </div>
      
      <style>{`
        .animated-logo-container {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        .animated-logo-circle {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          position: relative;
          box-shadow: 0 0 30px rgba(255,255,255,0.4), 0 0 60px hsl(var(--primary) / 0.3);
          background: conic-gradient(
            hsl(var(--primary)),
            hsl(var(--accent)),
            hsl(330 80% 60%),
            hsl(var(--primary))
          );
          filter: brightness(1.2);
          animation: logo-spin 1.5s linear infinite;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        .animated-logo-circle::before {
          content: "H";
          position: absolute;
          inset: 12%;
          background: hsl(var(--card));
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          color: hsl(var(--foreground));
          font-size: 50%;
          font-weight: bold;
          font-family: 'Space Grotesk', sans-serif;
          text-shadow: 0 0 15px hsl(var(--primary) / 0.8);
          animation: 
            logo-spin 1.5s linear infinite reverse,
            logo-change-letter 3s steps(6) infinite;
          z-index: 1;
        }
        
        @keyframes logo-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes logo-change-letter {
          0%    { content: "H"; }
          16.6% { content: "E"; }
          33.3% { content: "M"; }
          50%   { content: "A"; }
          66.6% { content: "N"; }
          83.3% { content: "T"; }
        }
      `}</style>
    </div>
  );
};
