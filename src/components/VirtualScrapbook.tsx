import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, ChevronLeft, ChevronRight, Bookmark, Sparkles, Pin } from 'lucide-react';
import { ScrapbookPage } from '../types';

interface VirtualScrapbookProps {
  pages: ScrapbookPage[];
}

export default function VirtualScrapbook({ pages }: VirtualScrapbookProps) {
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  const handleNextPage = () => {
    if (currentPage < pages.length - 1) {
      setDirection('next');
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setDirection('prev');
      setCurrentPage((prev) => prev - 1);
    }
  };

  const page = pages[currentPage];

  // Stylized backgrounds for scrapbook pages representing different aesthetic themes
  const getPageStyle = (style: string) => {
    switch (style) {
      case 'pink':
        return 'bg-[#fff5f6] border-pink-100/55 text-pink-900';
      case 'lavender':
        return 'bg-[#faf5ff] border-purple-100/55 text-purple-900';
      case 'warm':
        return 'bg-[#fffbeb] border-amber-100/55 text-amber-900';
      case 'sky':
      default:
        return 'bg-[#f0f9ff] border-blue-100/55 text-blue-900';
    }
  };

  // 3D fold page transition page variants
  const pageVariants = {
    initial: (dir: 'next' | 'prev') => ({
      rotateY: dir === 'next' ? 90 : -90,
      opacity: 0,
      scale: 0.94,
    }),
    animate: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.55,
        type: "spring",
        stiffness: 90,
        damping: 15,
      }
    },
    exit: (dir: 'next' | 'prev') => ({
      rotateY: dir === 'next' ? -90 : 90,
      opacity: 0,
      scale: 0.94,
      transition: {
        duration: 0.45,
      }
    })
  };

  return (
    <div id="scrapbook-page-section" className="flex flex-col items-center justify-center p-6 min-h-[500px]">
      <div className="text-center mb-8">
        <span className="px-3 py-1 bg-yellow-105 text-amber-700 bg-yellow-104 border border-amber-100 rounded-full text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-1.5 shadow-sm">
          <BookOpen className="w-3.5 h-3.5" />
          Creative Feature 6
        </span>
        <h3 className="text-3xl font-display font-bold text-gray-800 dark:text-slate-100 mt-2">
          Creative Virtual Scrapbook 📖
        </h3>
        <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
          Flip through the cozy notebook scrapbook pages packed with funny notes, polaroids, stickers, and nostalgic doodles!
        </p>
      </div>

      <div className="relative w-full max-w-2xl flex flex-col items-center">
        
        {/* Book Outer Binder Shell mockup */}
        <div className="w-full h-[400px] bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900/90 rounded-2xl p-4 shadow-2xl relative border-y border-amber-950 flex">
          
          {/* Central binder spiral rings */}
          <div className="absolute left-1/2 top-0 bottom-0 w-8 z-30 transform -translate-x-1/2 flex flex-col justify-around py-6 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-8 h-4 bg-gradient-to-r from-gray-400 via-gray-200 to-gray-400 rounded-lg shadow-md border-b border-gray-500" />
            ))}
          </div>

          {/* LEFT EMPTY PAGE (Acts as binder back-side or secondary static helper details) */}
          <div className="hidden md:flex flex-1 rounded-l-lg bg-[#faf0e6]/95 border-r border-amber-950/20 shadow-inner p-6 flex-col justify-between select-none relative overflow-hidden">
            {/* Lined notebook grid paper style */}
            <div className="absolute inset-0 opacity-15" style={{
              backgroundImage: 'repeating-linear-gradient(#000 0px, #000 1px, transparent 1px, transparent 20px)',
              backgroundSize: '100% 20px',
              paddingTop: '2rem'
            }} />
            
            <div className="relative z-10 flex flex-col">
              <Bookmark className="w-8 h-8 text-amber-600/80 -mt-2 inline-block mb-3" />
              <h4 className="font-handwritten text-2xl font-bold text-amber-950 leading-snug">
                Friendship Journal
              </h4>
              <p className="font-handwritten text-lg text-amber-900/80 leading-relaxed mt-2">
                "Our paths aligned by divine comedy, and our records are etched in these cozy margins."
              </p>
            </div>

            <div className="relative z-10 text-[9px] font-mono text-amber-800/65 flex justify-between">
              <span>BINDER VOLUME I</span>
              <span>EST. 2023</span>
            </div>
          </div>

          {/* RIGHT VIEWING PAGE (Interactive page turning panel) */}
          <div className="flex-1 rounded-r-lg md:rounded-l-none rounded-l-lg bg-[#fdfdfd] shadow-inner relative overflow-hidden flex flex-col" style={{ perspective: 1200 }}>
            
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentPage}
                custom={direction}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className={`absolute inset-0 p-6 flex flex-col justify-between cursor-default select-none ${getPageStyle(
                  page.bgStyle
                )}`}
                style={{ originX: 0 }}
              >
                {/* Lined paper pattern background */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                  backgroundImage: 'repeating-linear-gradient(#475569 0px, #475569 1px, transparent 1px, transparent 18px)',
                  backgroundSize: '100% 18px',
                  paddingTop: '2.5rem'
                }} />

                <div className="relative z-10 flex flex-col h-full justify-between">
                  {/* Pin and Header */}
                  <div className="flex justify-between items-center pb-2 border-b border-pink-100/60 shrink-0">
                    <span className="font-mono text-[9px] uppercase tracking-wider opacity-60 flex items-center gap-1">
                      <Pin className="w-3 h-3 text-red-400 rotate-12" /> Page {currentPage + 1}
                    </span>
                    {page.date && (
                      <span className="font-handwritten text-xs font-bold opacity-75">
                        {page.date}
                      </span>
                    )}
                  </div>

                  {/* Body area including polaroid image or doodles alongside notes */}
                  <div className="flex-1 overflow-y-auto pr-1 my-3 scrollbar-none flex flex-col gap-4">
                    <h5 className="font-handwritten text-xl font-bold decoration-pink-300 decoration-wavy underline underline-offset-4">
                      {page.title}
                    </h5>

                    {/* Polaroid in scrapbook with tilt */}
                    {page.photoUrl && (
                      <div 
                        className="self-center bg-white p-2.5 pb-5 rounded shadow-md border border-gray-150 rotate-2 w-44 shrink-0 transition-transform hover:scale-105"
                        style={{ transform: `rotate(${page.tilt || 2}deg)` }}
                      >
                        <div className="w-full h-28 bg-gray-50 overflow-hidden">
                          <img
                            src={page.photoUrl}
                            alt="Scrapbook Asset"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover grayscale-5 hover:grayscale-0 transition-all pointer-events-none"
                          />
                        </div>
                      </div>
                    )}

                    {/* Handwriting notes text */}
                    <p className="font-handwritten text-lg leading-relaxed text-gray-800 font-medium">
                      {page.note}
                    </p>

                    {/* Sticker drawer */}
                    {page.stickers && page.stickers.length > 0 && (
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] font-mono opacity-50 uppercase tracking-widest">Stickers:</span>
                        <div className="flex gap-2">
                          {page.stickers.map((sticker, j) => (
                            <motion.span 
                              key={j} 
                              whileHover={{ scale: 1.3, rotate: [0, -10, 10, 0] }}
                              className="text-xl cursor-help"
                              title="Cute physical sticker sticker!"
                            >
                              {sticker}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer metadata stamp */}
                  <div className="flex justify-between items-center text-[9px] font-mono opacity-50 border-t border-pink-100/30 pt-2 shrink-0">
                    <span>CRAFTED SURPRISE JOURNAL</span>
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5 text-yellow-500" /> STICKER ERA
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Flipping Controller arrows bar */}
        <div className="flex justify-between items-center w-full max-w-sm mt-6">
          <button
            id="scrapbook-prev-btn"
            onClick={handlePrevPage}
            disabled={currentPage === 0}
            className={`p-2.5 rounded-full border border-pink-100 shadow-md flex items-center justify-center transition-all cursor-pointer ${
              currentPage === 0
                ? 'bg-gray-150/50 text-gray-400 border-gray-100 cursor-not-allowed shadow-none'
                : 'bg-white hover:bg-pink-100 text-pink-500 active:scale-95'
            }`}
            title="Turn previous page"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-xs font-mono font-bold text-gray-600 bg-white/70 backdrop-blur-md px-4 py-1.5 rounded-full border border-pink-100/40 shadow-sm">
            Pages: {currentPage + 1} / {pages.length}
          </span>

          <button
            id="scrapbook-next-btn"
            onClick={handleNextPage}
            disabled={currentPage === pages.length - 1}
            className={`p-2.5 rounded-full border border-pink-100 shadow-md flex items-center justify-center transition-all cursor-pointer ${
              currentPage === pages.length - 1
                ? 'bg-gray-150/50 text-gray-400 border-gray-100 cursor-not-allowed shadow-none'
                : 'bg-white hover:bg-pink-100 text-pink-500 active:scale-95'
            }`}
            title="Turn next page"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
}
