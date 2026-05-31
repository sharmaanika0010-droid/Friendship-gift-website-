import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, AlertCircle, RefreshCw, Smile, HeartHandshake } from 'lucide-react';
import { HappinessContent } from '../types';

interface HappinessButtonProps {
  contents: HappinessContent[];
  friendName: string;
}

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  emoji: string;
  color: string;
  size: number;
}

export default function HappinessButton({ contents, friendName }: HappinessButtonProps) {
  const [activeContent, setActiveContent] = useState<HappinessContent | null>(null);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const confettiCounter = useRef<number>(0);
  const animationFrameRef = useRef<number | null>(null);

  const triggerHappiness = () => {
    // 1. Roll randomized happy content
    const randContent = contents[Math.floor(Math.random() * contents.length)];
    setActiveContent(randContent);

    // 2. Spawn exploding confetti particles inside state
    const emojis = ['♥', '💖', '⭐', '🌸', '🧸', '🍪', '🍨', '✨', '🎈'];
    const colors = ['#f48fb1', '#ce93d8', '#81d4fa', '#a5d6a7', '#ffe082'];
    
    const newConfetti: ConfettiPiece[] = [];
    const count = 45;

    // Trigger explosive vector calculations radiating from bottom center
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 1.4 - Math.PI * 1.2; // radiating upwards
      const speed = Math.random() * 8 + 4;
      confettiCounter.current++;
      newConfetti.push({
        id: confettiCounter.current,
        x: window.innerWidth / 2,
        y: window.innerHeight * 0.7,
        vx: Math.sin(angle) * speed,
        vy: -Math.cos(angle) * speed - 2, // shoot upwards
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        emoji: Math.random() < 0.4 ? emojis[Math.floor(Math.random() * emojis.length)] : '',
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 12 + 10
      });
    }

    setConfetti(newConfetti);

    // 3. Initiate gravity simulation loops
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    
    const updateConfetti = () => {
      setConfetti((prev) => {
        if (prev.length === 0) return [];
        return prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.22, // gravity acceleration
            vx: p.vx * 0.98, // drag air resistance
            rotation: p.rotation + p.rotationSpeed
          }))
          // Keep only elements inside screen boundaries
          .filter((p) => p.y < window.innerHeight && p.x > -50 && p.x < window.innerWidth + 50);
      });
      animationFrameRef.current = requestAnimationFrame(updateConfetti);
    };

    updateConfetti();
  };

  const handleClaim = () => {
    alert(`Coupon claimed! Screen-grab this and send it to Arjun! 🧸💖\n"${activeContent?.actionText}"`);
  };

  return (
    <div id="happiness-trigger-section" className="flex flex-col items-center justify-center p-6 min-h-[500px]">
      <div className="text-center mb-8">
        <span className="px-3 py-1 bg-pink-100 text-pink-600 dark:bg-pink-950/40 dark:text-pink-300 rounded-full text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-1.5 shadow-sm">
          <Heart className="w-3.5 h-3.5" />
          Creative Feature 7
        </span>
        <h3 className="text-3xl font-display font-bold text-gray-800 dark:text-slate-100 mt-2">
          The Happiness Button ✨
        </h3>
        <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
          Whenever clouds gather in your sky, tap this massive glowing ring to trigger sparkling confetti explosions and comforting thoughts.
        </p>
      </div>

      <div className="relative w-full max-w-lg flex flex-col items-center min-h-[350px] justify-center">
        
        {/* Giant Glowing Button */}
        <div className="relative z-10 flex flex-col items-center">
          <motion.button
            id="giant-sad-button"
            onClick={triggerHappiness}
            whileHover={{ scale: 1.1, rotate: [0, -2, 2, 0] }}
            whileActive={{ scale: 0.92 }}
            className="w-40 h-40 rounded-full bg-gradient-to-tr from-pink-400 via-rose-300 to-amber-300 text-white font-display font-bold text-md shadow-2xl flex flex-col items-center justify-center gap-2 cursor-pointer relative group"
            style={{
              boxShadow: '0 0 40px rgba(244, 143, 177, 0.6), inset 0 0 15px rgba(255, 255, 255, 0.4)'
            }}
          >
            {/* Pulsing floating borders */}
            <div className="absolute inset-[-8px] rounded-full border-2 border-pink-200/50 animate-ping opacity-75 group-hover:block" />
            <div className="absolute inset-[-18px] rounded-full border border-pink-100/30 animate-pulse" />

            <Smile className="w-8 h-8 animate-bounce mt-1" style={{ animationDuration: '2s' }} />
            <span className="tracking-wide text-xs uppercase font-sans">Press When Sad</span>
          </motion.button>
          
          <span className="text-[10px] text-gray-400 font-mono tracking-wider mt-5 uppercase">
            WARNING: CONTAINS EXTREME COZY COMPLIMENTS
          </span>
        </div>

        {/* Localized Floating Live Confetti Pieces */}
        <div className="fixed inset-0 pointer-events-none z-50">
          {confetti.map((c) => (
            <div
              key={c.id}
              className="absolute select-none pointer-events-none"
              style={{
                left: `${c.x}px`,
                top: `${c.y}px`,
                transform: `rotate(${c.rotation}deg)`,
                fontSize: `${c.size}px`,
                color: c.color,
                opacity: 0.8
              }}
            >
              {c.emoji ? c.emoji : (
                <div 
                  style={{
                    width: `${c.size}px`,
                    height: `${c.size}px`,
                    backgroundColor: c.color,
                    borderRadius: Math.random() < 0.5 ? '50%' : '20%'
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Floating comfort modal card */}
        <AnimatePresence>
          {activeContent && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
              <motion.div
                initial={{ opacity: 0, scale: 0.6, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.6, y: 50 }}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
                className="backdrop-blur-2xl bg-white/95 border border-pink-100 rounded-3xl p-7 shadow-2xl max-w-sm text-center relative flex flex-col justify-between"
              >
                {/* Close Button badge */}
                <button
                  id="close-happy-modal"
                  onClick={() => setActiveContent(null)}
                  className="absolute top-4 right-4 p-1.5 hover:bg-pink-50 rounded-full font-sans transition-all text-xs border border-pink-100/30 text-gray-400"
                  title="Close and try again"
                >
                  X
                </button>

                {/* Happy Illustration Banner */}
                <div className="w-16 h-16 rounded-2xl bg-pink-50 mx-auto flex items-center justify-center text-3xl shadow-sm mb-4">
                  {activeContent.illustration}
                </div>

                <h4 className="font-display font-bold text-gray-800 text-lg">
                  A Little Sunbeam for Check In! 💕
                </h4>

                <p className="font-handwritten text-xl text-gray-700 leading-relaxed my-4 font-semibold">
                  "{activeContent.message}"
                </p>

                {/* Redeemable voucher card inside */}
                <div className="bg-gradient-to-r from-pink-50 to-indigo-50 border border-pink-100 p-4 rounded-2xl mb-2.5">
                  <span className="text-[9px] font-mono font-bold text-pink-500 uppercase tracking-widest block mb-1">
                    OFFICIAL FRIENDSHIP REDEEMABLE COUPON
                  </span>
                  <p className="text-xs font-bold text-gray-700 py-1">
                    {activeContent.actionText}
                  </p>
                  <button
                    id="claim-coupon-btn"
                    onClick={handleClaim}
                    className="mt-2.5 px-4 py-1.5 bg-pink-500 hover:bg-pink-600 text-white font-sans font-bold text-[10px] tracking-wider uppercase rounded-full shadow-md transition-all active:scale-95 flex items-center gap-1 mx-auto cursor-pointer"
                  >
                    <HeartHandshake className="w-3 h-3" />
                    Claim Coupon!
                  </button>
                </div>

                <div className="text-[9px] font-mono text-gray-400 italic">
                  Pressing again triggers a different happy reminder
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
