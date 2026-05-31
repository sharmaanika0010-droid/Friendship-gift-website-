import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles, FolderHeart } from 'lucide-react';
import { MemoryPhoto } from '../types';

interface MemoryBoxProps {
  photos: MemoryPhoto[];
}

export default function MemoryBox({ photos }: MemoryBoxProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % photos.length);
    setIsFlipped(false);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
    setIsFlipped(false);
  };

  const toggleChest = () => {
    setIsOpen(!isOpen);
    setIsFlipped(false);
  };

  const activePhoto = photos[currentIndex];

  return (
    <div id="memory-chest-container" className="flex flex-col items-center justify-center p-6 min-h-[500px]">
      <div className="text-center mb-8">
        <span className="px-3 py-1 bg-pink-100 text-pink-600 dark:bg-pink-950/40 dark:text-pink-300 rounded-full text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-1.5 shadow-sm">
          <FolderHeart className="w-3.5 h-3.5" />
          Creative Feature 1
        </span>
        <h3 className="text-3xl font-display font-bold text-gray-800 dark:text-slate-100 mt-2">
          Memory Treasure Box 📸
        </h3>
        <p className="text-sm text-gray-800 font-medium mt-1 max-w-md mx-auto">
          Deep within this magical chest lies a collection of our absolute favorite memories. Tap to open and unlock!
        </p>
      </div>

      {/* Interactive Chest and Carousel Block */}
      <div className="relative w-full max-w-lg flex flex-col items-center justify-center min-h-[350px]">
        
        {/* The Animated Virtual Chest */}
        <div 
          id="treasure-chest"
          onClick={toggleChest}
          className="cursor-pointer group flex flex-col items-center focus:outline-none select-none z-10"
        >
          <div className="relative w-48 h-32 flex flex-col justify-end">
            
            {/* Holographic Glowing Base under Chest */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-44 h-8 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full filter blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />

            {/* Lid of the Chest */}
            <motion.div 
              id="chest-lid"
              animate={isOpen ? { rotateX: -110, y: -20, scale: 0.95 } : { rotateX: 0, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 15 }}
              className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-amber-600 via-amber-700 to-amber-800 rounded-t-2xl border-t border-amber-300 border-x border-amber-400 shadow-xl origin-bottom z-20 flex justify-center items-end"
            >
              {/* Gold bands on Lid */}
              <div className="absolute left-6 top-0 bottom-0 w-4 bg-yellow-400/90 border-x border-yellow-500" />
              <div className="absolute right-6 top-0 bottom-0 w-4 bg-yellow-400/90 border-x border-yellow-500" />
              {/* Cute heart sticker on lid */}
              <div className="text-xs absolute left-1/2 top-4 -translate-x-1/2 opacity-70 group-hover:scale-110 transition-transform">❤️</div>
            </motion.div>

            {/* Base of the Chest */}
            <div 
              id="chest-base"
              className="relative w-full h-1/2 bg-gradient-to-b from-amber-800 to-amber-950 rounded-b-xl border-x border-amber-950 border-b border-black shadow-lg z-10 overflow-hidden flex justify-center"
            >
              {/* Gold bands on base */}
              <div className="absolute left-6 top-0 bottom-0 w-4 bg-yellow-400/90 border-x border-yellow-500" />
              <div className="absolute right-6 top-0 bottom-0 w-4 bg-yellow-400/90 border-x border-yellow-500" />

              {/* Glowing Heart Keyhole of the lock */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-10 bg-yellow-400 border-x border-b border-yellow-600 rounded-b-md flex flex-col items-center justify-center shadow-inner z-30">
                <div className={`w-3.5 h-3.5 rounded-full ${isOpen ? 'bg-pink-400 animate-ping' : 'bg-amber-950'} transition-colors`} />
                <div className={`w-1.5 h-3 ${isOpen ? 'bg-pink-400' : 'bg-amber-950'} rounded-b-sm -mt-0.5`} />
              </div>

              {/* Subtle inner gold shine representing treasures inside */}
              <div className="absolute top-0 left-2 right-2 h-2 bg-gradient-to-b from-yellow-300 to-transparent opacity-80" />
            </div>
          </div>

          <span className="text-xs font-semibold text-pink-500 hover:text-pink-600 uppercase tracking-widest mt-4 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            {isOpen ? "Click to Close Chest" : "Click Chest to Open!"}
          </span>
        </div>

        {/* Floating polaroid carousel rising from opened chest */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.4, y: 100 }}
              animate={{ opacity: 1, scale: 1, y: -90 }}
              exit={{ opacity: 0, scale: 0.4, y: 100 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="absolute top-0 w-full max-w-sm flex flex-col items-center z-30 pointer-events-auto"
            >
              {/* Decorative floating bubbles */}
              <div className="absolute -top-12 -left-8 w-6 h-6 bg-pink-300/40 rounded-full animate-bounce delay-100" />
              <div className="absolute -top-16 -right-10 w-8 h-8 bg-sky-300/30 rounded-full animate-bounce delay-300" />

              {/* Polaroid Photo Frame */}
              <motion.div
                id="polaroid-wrapper"
                key={currentIndex}
                onClick={() => setIsFlipped(!isFlipped)}
                style={{ perspective: 1000 }}
                className="w-[280px] h-[360px] cursor-pointer group"
                whileHover={{ rotateY: isFlipped ? 165 : 15, scale: 1.03 }}
                transition={{ duration: 0.5 }}
              >
                <div 
                  className={`relative w-full h-full transition-transform duration-500 preserve-3d shadow-xl rounded-lg ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  
                  {/* FRONT SIDE of Polaroid */}
                  <div 
                    className="absolute inset-0 bg-white p-4 pb-10 flex flex-col border border-gray-100 rounded-lg backface-hidden"
                  >
                    {/* Retro image box */}
                    <div className="relative w-full flex-1 bg-gray-50 overflow-hidden rounded-sm select-none">
                      <img
                        src={activePhoto.url}
                        alt="Best Friend Memory"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale-1/10 group-hover:grayscale-0 transition-all duration-300 pointer-events-none"
                      />
                      {activePhoto.category && (
                        <span className="absolute top-2 left-2 bg-pink-500/90 text-white text-[9px] px-2 py-0.5 rounded-full font-sans tracking-wide">
                          {activePhoto.category}
                        </span>
                      )}
                    </div>
                    {/* Caption handwriting area */}
                    <div className="mt-4 text-center">
                      <p className="font-handwritten text-xl text-gray-900 font-bold leading-tight truncate">
                        {activePhoto.caption}
                      </p>
                    </div>
                  </div>

                  {/* BACK SIDE of Polaroid (Handwritten story notes) */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-tr from-pink-50 to-amber-50 p-6 flex flex-col justify-between border border-pink-100 rounded-lg rotate-y-180 backface-hidden"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between items-center pb-2 border-b border-pink-100">
                        <span className="font-mono text-[9px] text-pink-500 tracking-wider">MEMORIES REFLECTION</span>
                        <Sparkles className="w-4 h-4 text-pink-300" />
                      </div>
                      <p className="font-handwritten text-lg text-gray-700 leading-relaxed pt-2">
                        "{activePhoto.caption}"
                      </p>
                    </div>
                    <div className="text-center border-t border-pink-100/60 pt-3">
                      <p className="text-[10px] text-gray-400 tracking-wide font-sans">
                        Click again to flip back
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Slider Controller buttons */}
              <div className="flex items-center gap-6 mt-4 pointer-events-auto bg-white/70 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm border border-pink-100/40">
                <button
                  id="polaroid-prev-btn"
                  onClick={handlePrev}
                  className="p-1 hover:bg-pink-100 rounded-full text-pink-500 hover:scale-110 active:scale-95 transition-all text-xs"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs font-mono font-bold text-gray-600">
                  {currentIndex + 1} / {photos.length}
                </span>
                <button
                  id="polaroid-next-btn"
                  onClick={handleNext}
                  className="p-1 hover:bg-pink-100 rounded-full text-pink-500 hover:scale-110 active:scale-95 transition-all text-xs"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
