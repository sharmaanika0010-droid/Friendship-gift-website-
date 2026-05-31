import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  type: 'sparkle' | 'heart' | 'star';
  rotation?: number;
  rotationSpeed?: number;
}

export default function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fluid resize observer for the stage dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Dynamic colors that pair perfectly with pink, lavender, sky, and mint
    const colorChoices = [
      'rgba(244, 143, 177, ',  // Pink
      'rgba(206, 147, 216, ',  // Lavender
      'rgba(129, 212, 250, ',  // Sky Blue
      'rgba(165, 214, 167, ',  // Mint
      'rgba(255, 224, 130, '   // Pastel Gold
    ];

    const createParticle = (x: number, y: number, isClick: boolean = false) => {
      const typeRand = Math.random();
      let type: 'sparkle' | 'heart' | 'star' = 'sparkle';
      if (typeRand < 0.25) {
        type = 'heart';
      } else if (typeRand < 0.5) {
        type = 'star';
      }

      const randomColor = colorChoices[Math.floor(Math.random() * colorChoices.length)];
      const velocityScale = isClick ? 4.5 : 1.2;

      const angle = Math.random() * Math.PI * 2;
      const speed = (Math.random() * velocityScale) + 0.3;

      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isClick ? 0.8 : 0.4), // drift slightly upwards
        size: isClick ? (Math.random() * 10 + 6) : (Math.random() * 8 + 4),
        color: randomColor,
        alpha: 1,
        decay: isClick ? (Math.random() * 0.015 + 0.015) : (Math.random() * 0.02 + 0.02),
        type,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.08
      });
    };

    const drawHeart = (c: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      c.beginPath();
      c.moveTo(x, y + size / 4);
      c.bezierCurveTo(x, y - size / 2, x - size, y - size / 2, x - size, y + size / 4);
      c.bezierCurveTo(x - size, y + (size * 3) / 4, x, y + size * 1.1, x, y + size * 1.4);
      c.bezierCurveTo(x, y + size * 1.1, x + size, y + (size * 3) / 4, x + size, y + size / 4);
      c.bezierCurveTo(x + size, y - size / 2, x, y - size / 2, x, y + size / 4);
      c.fill();
    };

    const drawStar = (c: CanvasRenderingContext2D, x: number, y: number, arms: number, outerRadius: number, innerRadius: number) => {
      let rot = Math.PI / 2 * 3;
      let cx = x;
      let cy = y;
      let step = Math.PI / arms;

      c.beginPath();
      c.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < arms; i++) {
        cx = x + Math.cos(rot) * outerRadius;
        cy = y + Math.sin(rot) * outerRadius;
        c.lineTo(cx, cy);
        rot += step;

        cx = x + Math.cos(rot) * innerRadius;
        cy = y + Math.sin(rot) * innerRadius;
        c.lineTo(cx, cy);
        rot += step;
      }
      c.lineTo(x, y - outerRadius);
      c.closePath();
      c.fill();
    };

    let frameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Add idle background drift
      if (Math.random() < 0.03 && particlesRef.current.length < 150) {
        // Floating ambient bubble
        const x = Math.random() * canvas.width;
        const y = canvas.height + 20;
        const randColor = colorChoices[Math.floor(Math.random() * colorChoices.length)];
        particlesRef.current.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.3,
          vy: - (Math.random() * 0.6 + 0.3),
          size: Math.random() * 30 + 10,
          color: randColor,
          alpha: 0.35,
          decay: Math.random() * 0.002 + 0.001,
          type: 'sparkle',
          rotation: 0,
          rotationSpeed: 0
        });
      }

      // Render and update each particle
      particlesRef.current = particlesRef.current.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        if (p.rotation !== undefined && p.rotationSpeed !== undefined) {
          p.rotation += p.rotationSpeed;
        }

        if (p.alpha <= 0) return false;

        ctx.save();
        ctx.fillStyle = p.color + p.alpha + ')';
        ctx.translate(p.x, p.y);
        if (p.rotation) {
          ctx.rotate(p.rotation);
        }

        if (p.type === 'heart') {
          drawHeart(ctx, 0, 0, p.size / 2);
        } else if (p.type === 'star') {
          drawStar(ctx, 0, 0, 4, p.size, p.size / 2.5);
        } else {
          // Sparkle or standard bubble circle
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
        return true;
      });

      frameId = requestAnimationFrame(animate);
    };
    animate();

    // Mouse movement trail
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;

      // Rate limit generator
      if (Math.random() < 0.35) {
        createParticle(e.clientX, e.clientY, false);
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        createParticle(touch.clientX, touch.clientY, false);
      }
    };

    // Explosion on click
    const handleClick = (e: MouseEvent) => {
      const count = Math.random() * 8 + 12;
      for (let i = 0; i < count; i++) {
        createParticle(e.clientX, e.clientY, true);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('click', handleClick);

    // Cleanups
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('click', handleClick);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div id="ambient-effects-container" className="fixed inset-0 overflow-hidden pointer-events-none z-40">
      {/* Visual glowing glass gradient mesh backdrop */}
      <div className="absolute inset-0 bg-gradient-to-tr from-pink-50/50 via-purple-50/40 to-sky-100/50 dark:from-pink-950/20 dark:via-purple-950/15 dark:to-slate-900/40" />
      
      {/* Dynamic blurred organic glow circles */}
      <div 
        id="bg-glow-pink"
        className="absolute top-[10%] left-[20%] w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] bg-pink-200/55 rounded-full filter blur-[100px] animate-pulse duration-[10000ms]" 
      />
      <div 
        id="bg-glow-lavender"
        className="absolute bottom-[20%] right-[15%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-purple-200/45 rounded-full filter blur-[120px] animate-pulse duration-[15000ms] delay-1000" 
      />
      <div 
        id="bg-glow-sky"
        className="absolute top-[45%] right-[25%] w-[30vh] h-[30vh] bg-sky-200/50 rounded-full filter blur-[90px] animate-pulse duration-[8000ms] delay-2000" 
      />
      <div 
        id="bg-glow-mint"
        className="absolute bottom-[10%] left-[10%] w-[30vw] h-[30vw] max-w-[350px] max-h-[350px] bg-emerald-100/40 rounded-full filter blur-[80px]" 
      />

      {/* Main interaction canvas overlay */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
