import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Sliders, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

interface ReasonsCounterProps {
  reasons: string[];
}

export default function ReasonsCounter({ reasons }: ReasonsCounterProps) {
  const [targetCount, setTargetCount] = useState<number>(0);
  const [displayedCount, setDisplayedCount] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const autoplayTimerRef = useRef<number | null>(null);

  // Smooth numerical count-up effect
  useEffect(() => {
    if (displayedCount === targetCount) return;

    const diff = targetCount - displayedCount;
    const step = diff > 0 ? 1 : -1;
    const delay = Math.max(10, 100 / Math.abs(diff)); // faster ticks for larger jumps

    const timer = setTimeout(() => {
      setDisplayedCount((prev) => prev + step);
    }, delay);

    return () => clearTimeout(timer);
  }, [displayedCount, targetCount]);

  // Handle Autoplay Loop
  useEffect(() => {
    if (isPlaying) {
      autoplayTimerRef.current = window.setInterval(() => {
        setTargetCount((prev) => {
          if (prev >= 99) {
            setIsPlaying(false);
            return 99;
          }
          return prev + 1;
        });
      }, 3500); // changes every 3.5 seconds
    } else {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current);
      }
    }

    return () => {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current);
      }
    };
  }, [isPlaying]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTargetCount(parseInt(e.target.value));
    setIsPlaying(false); // interrupt autoplay
  };

  const handleNext = () => {
    if (targetCount < reasons.length - 1) {
      setTargetCount((prev) => prev + 1);
    }
    setIsPlaying(false);
  };

  const handlePrev = () => {
    if (targetCount > 0) {
      setTargetCount((prev) => prev - 1);
    }
    setIsPlaying(false);
  };

  const getReasonClass = () => {
    if (targetCount === 0) return 'text-pink-500';
    return 'text-gray-700';
  };

  return (
    <div id="reasons-counter-section" className="flex flex-col items-center justify-center p-6 min-h-[500px]">
      <div className="text-center mb-6">
        <span className="px-3 py-1 bg-pink-100 text-pink-600 dark:bg-pink-950/40 dark:text-pink-300 rounded-full text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-1.5 shadow-sm">
          <Heart className="w-3.5 h-3.5" />
          Creative Feature 9
        </span>
        <h3 className="text-3xl font-display font-bold text-gray-800 dark:text-slate-100 mt-2">
          Reasons Why You're Special ❤️
        </h3>
        <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
          We counted exactly 100 golden reasons why you deserve the ultimate spotlight. Slide or press Play to explore all of them!
        </p>
      </div>

      <div className="w-full max-w-2xl bg-white/70 backdrop-blur-xl border border-pink-100/50 p-6 md:p-8 rounded-3xl shadow-sm flex flex-col items-center">
        
        {/* Giant LCD animated digits counter */}
        <div className="relative flex flex-col items-center justify-center py-6 select-none">
          <div className="absolute -inset-2 bg-pink-100/30 rounded-3xl filter blur-xl opacity-80" />
          
          <span className="text-[10px] font-mono font-bold tracking-widest text-pink-400 uppercase">
            REASON NUMBER
          </span>

          <span className="text-7xl md:text-8xl font-display font-black text-transparent bg-clip-text bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 tracking-tighter mt-1">
            #{displayedCount + 1}
          </span>
        </div>

        {/* Floating reason display plate */}
        <div className="w-full min-h-[140px] flex items-center justify-center text-center my-4 px-4 bg-gradient-to-r from-pink-50/30 to-indigo-50/30 border border-pink-100/20 rounded-2xl relative">
          <AnimatePresence mode="wait">
            <motion.p
              key={targetCount}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className={`font-handwritten text-xl md:text-2xl leading-relaxed max-w-lg font-medium ${getReasonClass()}`}
            >
              {reasons[targetCount] || "Loading reason..."}
            </motion.p>
          </AnimatePresence>

          <div className="absolute bottom-2 right-3 flex items-center gap-1 opacity-45 text-[9px] font-mono text-gray-400">
            <Sparkles className="w-2.5 h-2.5 text-yellow-500" /> SWEET TRUTH
          </div>
        </div>

        {/* Master HUD Controls Block */}
        <div className="w-full flex flex-col gap-5 border-t border-gray-100 pt-5 items-center">
          
          {/* Quick Step arrows + Autoplay play/pause */}
          <div className="flex items-center gap-4">
            <button
              id="reason-prev-btn"
              onClick={handlePrev}
              disabled={targetCount === 0}
              className={`p-2 rounded-full border border-pink-150 transition-all ${
                targetCount === 0
                  ? 'text-gray-300 border-gray-100 cursor-not-allowed'
                  : 'text-pink-500 hover:bg-pink-100/50 active:scale-95'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              id="reason-play-btn"
              onClick={() => setIsPlaying(!isPlaying)}
              className={`px-5 py-2 rounded-full text-xs font-sans tracking-wider uppercase font-bold flex items-center gap-1.5 transition-all shadow-sm ${
                isPlaying
                  ? 'bg-indigo-500 text-white hover:bg-indigo-600'
                  : 'bg-gradient-to-r from-pink-400 to-indigo-400 text-white hover:scale-105 shadow-pink-100'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause Auto</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Play Slides</span>
                </>
              )}
            </button>

            <button
              id="reason-next-btn"
              onClick={handleNext}
              disabled={targetCount === reasons.length - 1}
              className={`p-2 rounded-full border border-pink-150 transition-all ${
                targetCount === reasons.length - 1
                  ? 'text-gray-300 border-gray-100 cursor-not-allowed'
                  : 'text-pink-500 hover:bg-pink-100/50 active:scale-95'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Retro slider tracker bar handles */}
          <div className="w-full flex items-center gap-4">
            <Sliders className="w-4 h-4 text-pink-400 shrink-0" />
            <input
              id="reasons-slider-scale"
              type="range"
              min="0"
              max={reasons.length - 1}
              value={targetCount}
              onChange={handleSliderChange}
              className="w-full h-2 rounded-lg bg-pink-100 accent-pink-500 cursor-ew-resize opacity-80 hover:opacity-100 transition-opacity"
            />
            <span className="text-xs font-mono font-bold text-gray-500 shrink-0 select-none">
              {(targetCount + 1).toString().padStart(3, '0')} / 100
            </span>
          </div>

        </div>

        {/* 100 Heart micro matrix selection grid! */}
        <div className="w-full border-t border-gray-100 pt-5 mt-5">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest text-center mb-3">
            Quick Heart Index Drawer (Click any heart to jump!)
          </p>
          <div className="grid grid-cols-10 gap-1.5 justify-center items-center h-28 overflow-y-auto pr-1">
            {[...Array(reasons.length)].map((_, i) => {
              const representsActive = targetCount === i;
              return (
                <button
                  key={i}
                  id={`reason-heart-idx-${i}`}
                  onClick={() => {
                    setTargetCount(i);
                    setIsPlaying(false);
                  }}
                  className={`w-full aspect-square flex items-center justify-center text-[9px] rounded-lg border transition-all cursor-pointer ${
                    representsActive
                      ? 'bg-pink-500 border-pink-600 text-white scale-110 shadow-sm font-bold'
                      : 'bg-white hover:bg-pink-50 hover:scale-105 border-gray-100 text-pink-400'
                  }`}
                  title={`Jump to Reason #${i + 1}`}
                >
                  <Heart className={`w-3.5 h-3.5 ${representsActive ? 'fill-white' : 'hover:fill-pink-200'}`} />
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
