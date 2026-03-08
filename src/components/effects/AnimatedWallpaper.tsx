import React, { useEffect, useRef, useCallback } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

// Gradient Waves Wallpaper
const GradientWaves: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      time += 0.005;
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);

      // Dark base
      ctx.fillStyle = 'hsl(222, 47%, 6%)';
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        const baseY = h * (0.3 + i * 0.18);
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 4) {
          const y = baseY +
            Math.sin(x * 0.003 + time + i) * 40 +
            Math.sin(x * 0.007 + time * 1.5 + i * 2) * 20 +
            Math.cos(x * 0.002 + time * 0.7) * 30;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();

        const hue = 199 + i * 25;
        const alpha = 0.08 - i * 0.015;
        ctx.fillStyle = `hsla(${hue}, 80%, 50%, ${alpha})`;
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(draw);
    };
    animRef.current = requestAnimationFrame(draw);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0" />;
};

// Starfield Wallpaper
const Starfield: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    interface Star {
      x: number; y: number; z: number; size: number; twinkle: number;
    }

    const stars: Star[] = Array.from({ length: 200 }, () => ({
      x: Math.random() * 2000 - 1000,
      y: Math.random() * 2000 - 1000,
      z: Math.random() * 1000,
      size: Math.random() * 2 + 0.5,
      twinkle: Math.random() * Math.PI * 2,
    }));

    // Nebula colors
    const nebulae = [
      { x: 0.3, y: 0.4, r: 200, hue: 280, alpha: 0.06 },
      { x: 0.7, y: 0.6, r: 250, hue: 199, alpha: 0.05 },
      { x: 0.5, y: 0.2, r: 150, hue: 330, alpha: 0.04 },
    ];

    let time = 0;
    const draw = () => {
      time += 0.01;
      const { width: w, height: h } = canvas;
      ctx.fillStyle = 'hsl(222, 47%, 4%)';
      ctx.fillRect(0, 0, w, h);

      // Draw nebulae
      for (const n of nebulae) {
        const grad = ctx.createRadialGradient(
          n.x * w + Math.sin(time * 0.3) * 30,
          n.y * h + Math.cos(time * 0.2) * 20,
          0,
          n.x * w, n.y * h, n.r
        );
        grad.addColorStop(0, `hsla(${n.hue}, 70%, 40%, ${n.alpha})`);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Draw stars
      const cx = w / 2, cy = h / 2;
      for (const star of stars) {
        star.z -= 0.2;
        if (star.z <= 0) star.z = 1000;
        star.twinkle += 0.02;

        const sx = (star.x / star.z) * 300 + cx;
        const sy = (star.y / star.z) * 300 + cy;
        const brightness = (1 - star.z / 1000) * (0.6 + Math.sin(star.twinkle) * 0.4);
        const size = star.size * (1 - star.z / 1000);

        if (sx >= 0 && sx <= w && sy >= 0 && sy <= h) {
          ctx.beginPath();
          ctx.arc(sx, sy, size, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(199, 80%, 80%, ${brightness})`;
          ctx.fill();
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };
    animRef.current = requestAnimationFrame(draw);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0" />;
};

// Matrix Rain Wallpaper
const MatrixRain: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array.from({ length: columns }, () => Math.random() * -100);
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF';

    let lastTime = 0;
    const fps = 20;

    const draw = (timestamp: number) => {
      if (timestamp - lastTime < 1000 / fps) {
        animRef.current = requestAnimationFrame(draw);
        return;
      }
      lastTime = timestamp;

      ctx.fillStyle = 'rgba(10, 14, 20, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Head character brighter
        ctx.fillStyle = `hsla(199, 89%, 60%, ${0.8 + Math.random() * 0.2})`;
        ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;
        ctx.fillText(char, x, y);

        // Trail dimmer
        if (drops[i] > 1) {
          ctx.fillStyle = `hsla(199, 70%, 40%, ${0.3})`;
          ctx.fillText(chars[Math.floor(Math.random() * chars.length)], x, y - fontSize);
        }

        drops[i]++;
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    // Initial dark fill
    ctx.fillStyle = 'hsl(222, 47%, 4%)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    animRef.current = requestAnimationFrame(draw);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0" />;
};

// Interactive Particles Wallpaper (enhanced version of existing)
const InteractiveParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>();
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    interface Particle {
      x: number; y: number; vx: number; vy: number;
      size: number; hue: number; baseAlpha: number;
    }

    const count = Math.min(120, Math.floor((window.innerWidth * window.innerHeight) / 12000));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 3 + 1,
      hue: 199 + Math.random() * 80,
      baseAlpha: Math.random() * 0.5 + 0.2,
    }));

    const handleMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.fillStyle = 'hsla(222, 47%, 6%, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const mouse = mouseRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Mouse repulsion
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          const force = (200 - dist) / 200;
          p.vx += (dx / dist) * force * 0.3;
          p.vy += (dy / dist) * force * 0.3;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.98;
        p.vy *= 0.98;

        // Wrap
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Draw glow
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
        grad.addColorStop(0, `hsla(${p.hue}, 80%, 60%, ${p.baseAlpha})`);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.baseAlpha + 0.3})`;
        ctx.fill();

        // Connections
        for (let j = i + 1; j < particles.length; j++) {
          const o = particles[j];
          const cdx = p.x - o.x;
          const cdy = p.y - o.y;
          const cd = Math.sqrt(cdx * cdx + cdy * cdy);
          if (cd < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(o.x, o.y);
            ctx.strokeStyle = `hsla(${p.hue}, 60%, 50%, ${0.15 * (1 - cd / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    // Initial fill
    ctx.fillStyle = 'hsl(222, 47%, 6%)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    animRef.current = requestAnimationFrame(draw);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0" />;
};

export const AnimatedWallpaper: React.FC = () => {
  const { wallpaperType } = useTheme();

  if (wallpaperType === 'static') return null;

  return (
    <div className="absolute inset-0 z-0">
      {wallpaperType === 'gradient-waves' && <GradientWaves />}
      {wallpaperType === 'starfield' && <Starfield />}
      {wallpaperType === 'matrix' && <MatrixRain />}
      {wallpaperType === 'particles' && <InteractiveParticles />}
    </div>
  );
};
