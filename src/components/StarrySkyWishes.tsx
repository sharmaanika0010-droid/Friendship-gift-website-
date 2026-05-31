import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Sparkles, Heart, Compass, MessageCircleHeart, PlusCircle, X } from 'lucide-react';
import { StarWish } from '../types';

interface StarrySkyWishesProps {
  initialStars: StarWish[];
}

export default function StarrySkyWishes({ initialStars }: StarrySkyWishesProps) {
  const [stars, setStars] = useState<StarWish[]>(initialStars);
  const [selectedStarId, setSelectedStarId] = useState<string | null>(null);
  const [plantingCoordinates, setPlantingCoordinates] = useState<{ x: number; y: number } | null>(null);
  
  // Custom Star planting attributes
  const [inputTitle, setInputTitle] = useState<string>('');
  const [inputMessage, setInputMessage] = useState<string>('');
  const [inputType, setInputType] = useState<'wish' | 'memory' | 'compliment' | 'thanks'>('wish');

  const handleSkyClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent trigger if they are clicking a star or dialog box
    const target = e.target as HTMLElement;
    if (target.closest('.star-node') || target.closest('.no-sky-trigger')) return;

    // Get click percentages relative to target star map container
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setPlantingCoordinates({ x, y });
    setSelectedStarId(null);
  };

  const handlePlantStar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputTitle || !inputMessage || !plantingCoordinates) return;

    const newStar: StarWish = {
      id: `custom-star-${Date.now()}`,
      title: inputTitle,
      message: inputMessage,
      type: inputType,
      x: plantingCoordinates.x,
      y: plantingCoordinates.y,
      size: Math.random() * 6 + 13 // random size between 13 and 19 px
    };

    setStars((prev) => [...prev, newStar]);
    setSelectedStarId(newStar.id); // instantly view newly planted star note
    setPlantingCoordinates(null);
    setInputTitle('');
    setInputMessage('');
  };

  const getStarIcon = (type: string) => {
    switch (type) {
      case 'thanks':
        return <Heart className="w-3.5 h-3.5" />;
      case 'memory':
        return <Compass className="w-3.5 h-3.5" />;
      case 'compliment':
        return <Sparkles className="w-3.5 h-3.5" />;
      case 'wish':
      default:
        return <Star className="w-3.5 h-3.5" />;
    }
  };

  const getStarColor = (type: string) => {
    switch (type) {
      case 'thanks':
        return 'text-rose-300 drop-shadow-[0_0_8px_rgba(244,143,177,0.7)]';
      case 'memory':
        return 'text-sky-300 drop-shadow-[0_0_8px_rgba(129,212,250,0.7)]';
      case 'compliment':
        return 'text-yellow-250 drop-shadow-[0_0_8px_rgba(255,224,130,0.7)]';
      case 'wish':
      default:
        return 'text-indigo-200 drop-shadow-[0_0_8px_rgba(206,147,216,0.7)]';
    }
  };

  const activeStar = stars.find((s) => s.id === selectedStarId);

  return (
    <div id="starry-wishes-section" className="flex flex-col items-center justify-center p-6 min-h-[500px]">
      <div className="text-center mb-8">
        <span className="px-3 py-1 bg-indigo-950 text-indigo-300 border border-indigo-800 rounded-full text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-1.5 shadow-sm">
          <Star className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
          Creative Feature 10
        </span>
        <h3 className="text-3xl font-display font-bold text-gray-800 dark:text-slate-100 mt-2">
          Starry Sky Wishes 🌙
        </h3>
        <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
          Look up at the glittering night vault. Click any twinkling star to reveal its secret message. Tap on any empty dark space to **plant your own star wish**!
        </p>
      </div>

      {/* Main Night Sky Container Map */}
      <div 
        id="celestial-skymap"
        onClick={handleSkyClick}
        className="relative w-full max-w-3xl h-[420px] bg-gradient-to-b from-[#090916] via-[#11112d] to-[#1a1c3e] rounded-3xl overflow-hidden shadow-2xl border border-indigo-950/60 cursor-crosshair group flex items-center justify-center"
      >
        {/* Sky constellations or background stars */}
        <div 
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(white, rgba(255,255,255,.2) 2px, transparent 40px)',
            backgroundSize: '120px 120px'
          }}
        />

        {/* Floating instruction reminder overlay */}
        <div className="absolute top-4 left-4 text-[9px] font-mono text-indigo-400 tracking-wider pointer-events-none uppercase">
          ✦ Click any star node • Click empty space to plant ✦
        </div>

        {/* Existing Twinkling Stars */}
        {stars.map((s) => {
          const isSelected = s.id === selectedStarId;
          const randomTwinkleDelay = Math.random() * 3;

          return (
            <motion.button
              key={s.id}
              id={`star-node-${s.id}`}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedStarId(isSelected ? null : s.id);
                setPlantingCoordinates(null);
              }}
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
              }}
              animate={{
                scale: isSelected ? 1.4 : [1, 1.3, 1],
                opacity: isSelected ? 1 : [0.75, 1, 0.75]
              }}
              transition={{
                scale: isSelected ? { duration: 0.2 } : { repeat: Infinity, duration: 2.5 + Math.random(), delay: randomTwinkleDelay },
                opacity: isSelected ? { duration: 0.2 } : { repeat: Infinity, duration: 2.5 + Math.random(), delay: randomTwinkleDelay }
              }}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 star-node select-none flex items-center justify-center p-2"
              title={`Reveal ${s.title}`}
            >
              <div className={`${getStarColor(s.type)} transition-transform hover:scale-135 duration-150`}>
                <Star className="w-5 h-5 fill-current" />
              </div>
            </motion.button>
          );
        })}

        {/* Dynamic Star Revelation Overlay Modal */}
        <AnimatePresence>
          {selectedStarId && activeStar && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 15 }}
              className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-80 backdrop-blur-xl bg-white/95 text-gray-800 p-5 rounded-2xl shadow-2xl border border-indigo-200/50 z-30 no-sky-trigger"
            >
              <button
                id="close-star-wish-btn"
                onClick={() => setSelectedStarId(null)}
                className="absolute top-3 right-3 p-1.5 hover:bg-pink-50 rounded-full transition-colors"
                title="Dim star details"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>

              <div className="flex items-center gap-2 mb-2 pb-1.5 border-b border-indigo-50">
                <div className="text-indigo-500 bg-indigo-50 p-1.5 rounded-lg">
                  {getStarIcon(activeStar.type)}
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs capitalize text-gray-800">
                    {activeStar.title}
                  </h4>
                  <span className="text-[9px] font-mono tracking-widest text-indigo-400 uppercase">
                    CELESTIAL {activeStar.type} NODE
                  </span>
                </div>
              </div>

              <p className="font-handwritten text-lg text-gray-700 leading-snug font-semibold my-2">
                "{activeStar.message}"
              </p>

              <span className="text-[8px] font-mono text-gray-400 uppercase text-right block mt-2">
                Click elsewhere to dismiss
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Planting Star Form Menu Overlay */}
        <AnimatePresence>
          {plantingCoordinates && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="absolute inset-x-8 md:inset-x-auto md:w-80 backdrop-blur-xl bg-white/95 border border-indigo-200 p-6 rounded-2xl shadow-2xl z-35 no-sky-trigger"
            >
              <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                <span className="text-xs font-mono font-bold text-indigo-500 uppercase flex items-center gap-1">
                  <PlusCircle className="w-4 h-4 text-pink-400" /> Plant New Star Wish!
                </span>
                <button
                  onClick={() => setPlantingCoordinates(null)}
                  className="p-1 hover:bg-gray-100 rounded-full"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>

              <form onSubmit={handlePlantStar} className="mt-4 flex flex-col gap-3">
                <div>
                  <label className="text-[10px] font-mono font-bold text-gray-400 tracking-wider block mb-1">
                    STAR LABEL (e.g. A Big Dream)
                  </label>
                  <input
                    type="text"
                    required
                    value={inputTitle}
                    onChange={(e) => setInputTitle(e.target.value)}
                    placeholder="Wandering Dreams"
                    className="w-full px-3 py-2 border border-gray-150 rounded-xl text-xs bg-gray-50 focus:bg-white focus:outline-pink-300"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono font-bold text-gray-400 tracking-wider block mb-1">
                    STAR CONTENT TYPE
                  </label>
                  <select
                    value={inputType}
                    onChange={(e) => setInputType(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-150 bg-gray-50 rounded-xl text-xs focus:outline-none"
                  >
                    <option value="wish">💖 Secret Wish</option>
                    <option value="memory">⏳ Cozy Memory</option>
                    <option value="compliment">🌸 Compliment</option>
                    <option value="thanks">🤝 Thank-You Note</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-mono font-bold text-gray-400 tracking-wider block mb-1">
                    SECRET MESSAGE NOTES
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Write a sweet promise or recall an unforgettable roadtrip incident..."
                    className="w-full px-3 py-2 border border-gray-150 rounded-xl text-xs bg-gray-50 focus:bg-white focus:outline-pink-300 resize-none leading-snug"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-2.5 bg-gradient-to-r from-pink-400 to-indigo-400 text-white font-sans font-bold text-[10px] tracking-widest uppercase rounded-full shadow-md hover:scale-103 active:scale-97 transition-all cursor-pointer"
                >
                  🚀 Launch Twinkling Star!
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
