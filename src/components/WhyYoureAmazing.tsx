import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Smile, Sun, Shield, Award, CalendarHeart } from 'lucide-react';
import { Compliment } from '../types';

interface WhyYoureAmazingProps {
  compliments: Compliment[];
  friendName: string;
}

// Icon mapping dictionary
const iconMap: { [key: string]: any } = {
  Sparkles: Sparkles,
  Heart: Heart,
  Smile: Smile,
  Sun: Sun,
  Shield: Shield,
  Award: Award,
  Flower: CalendarHeart
};

export default function WhyYoureAmazing({ compliments, friendName }: WhyYoureAmazingProps) {
  const [revealedCount, setRevealedCount] = useState<number>(0);

  const triggerNextReveal = () => {
    if (revealedCount < compliments.length) {
      setRevealedCount(prev => prev + 1);
    }
  };

  const handleReset = () => {
    setRevealedCount(0);
  };

  return (
    <div id="amazing-reminders-container" className="flex flex-col items-center justify-center p-6 min-h-[500px]">
      <div className="text-center mb-8">
        <span className="px-3 py-1 bg-indigo-100 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300 rounded-full text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-1.5 shadow-sm">
          <Smile className="w-3.5 h-3.5" />
          Creative Feature 2
        </span>
        <h3 className="text-3xl font-display font-bold text-gray-800 dark:text-slate-100 mt-2">
          Why You're Amazing, {friendName} 🌸
        </h3>
        <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
          Whenever you feel insecure, tired, or just need a gentle boost, tap the button for some genuine truths.
        </p>
      </div>

      <div className="w-full max-w-xl flex flex-col items-center gap-6">
        
        {/* Main Trigger Button */}
        <div className="flex gap-4">
          <button
            id="reminder-reveal-btn"
            onClick={triggerNextReveal}
            disabled={revealedCount >= compliments.length}
            className={`px-6 py-3.5 rounded-full font-sans font-bold shadow-lg transition-all flex items-center gap-2 cursor-pointer ${
              revealedCount >= compliments.length
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                : 'bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 text-white hover:scale-105 active:scale-95 shadow-pink-100 dark:shadow-none'
            }`}
          >
            <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: '3s' }} />
            {revealedCount === 0 
              ? "Click If You Need A Reminder" 
              : revealedCount < compliments.length 
                ? "Reveal Another Reminder ✨" 
                : "All Reminders Revealed! ❤"}
          </button>

          {revealedCount > 0 && (
            <button
               id="reminder-reset-btn"
               onClick={handleReset}
               className="p-3 bg-white/50 hover:bg-pink-50 border border-pink-100 rounded-full text-pink-500 hover:scale-105 transition-all text-xs"
               title="Hide Reminders and start over"
            >
              Reset
            </button>
          )}
        </div>

        {/* Dynamic Display Board */}
        <div className="w-full min-h-[300px] flex flex-col gap-4 relative">
          <AnimatePresence>
            {revealedCount === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 border border-dashed border-pink-200/60 rounded-3xl backdrop-blur-sm bg-white/20"
              >
                <div className="w-16 h-16 rounded-full bg-pink-100/80 flex items-center justify-center text-pink-400 animate-bounce text-xl">
                  🌸
                </div>
                <h4 className="mt-4 font-semibold text-gray-700 dark:text-gray-300">Quietly Waiting..</h4>
                <p className="text-xs text-gray-400 mt-2 max-w-xs leading-relaxed">
                  Press the magic reminder button above to unlock a digital hug filled with sweet thoughts specifically for you.
                </p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                {compliments.slice(0, revealedCount).map((comp, idx) => {
                  const CurrentIcon = iconMap[comp.icon] || Heart;
                  return (
                    <motion.div
                      key={comp.id}
                      initial={{ opacity: 0, y: 25, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ 
                        type: "spring", 
                        stiffness: 140, 
                        damping: 15,
                        delay: (idx === revealedCount - 1) ? 0 : 0.05 
                      }}
                      className="backdrop-blur-xl bg-white/75 border border-pink-100/50 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-pink-200 hover:translate-y-[-2px] transition-all flex flex-col justify-between"
                    >
                      <div className="flex gap-4">
                        <div className="w-10 h-10 shrink-0 rounded-xl bg-pink-100/50 flex items-center justify-center text-pink-500">
                          <CurrentIcon className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                          {comp.subtitle && (
                            <span className="text-[10px] font-bold text-pink-400 uppercase tracking-widest leading-none mb-1">
                              {comp.subtitle}
                            </span>
                          )}
                          <p className="text-sm font-medium text-gray-700 leading-relaxed">
                            {comp.text}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex justify-end items-center mt-4 pt-3 border-t border-gray-50 text-[9px] font-mono text-gray-400 uppercase tracking-wider">
                        compliment #{idx + 1}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Interactive Progress Indicators */}
        {revealedCount > 0 && (
          <div className="text-xs font-mono text-gray-400 flex items-center gap-2">
            <span>Progress:</span>
            <div className="flex gap-1.5">
              {compliments.map((_, i) => (
                <div 
                  key={i} 
                  className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                    i < revealedCount ? 'bg-indigo-400' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
            <span className="font-bold text-gray-500 ml-1">
              ({revealedCount} of {compliments.length})
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
