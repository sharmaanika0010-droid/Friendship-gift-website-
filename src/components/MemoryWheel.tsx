import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, HelpCircle, Gift, Sparkles, RefreshCw } from 'lucide-react';
import { WheelItem } from '../types';

interface MemoryWheelProps {
  items: WheelItem[];
}

export default function MemoryWheel({ items }: MemoryWheelProps) {
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [rotationDegrees, setRotationDegrees] = useState<number>(0);
  const [selectedItem, setSelectedItem] = useState<WheelItem | null>(null);
  const [showResult, setShowResult] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Quick procedural ticking sound for wheel ticks
  const playTickSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.04);

      gainNode.gain.setValueAtTime(0.04, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch (e) {
      // Audio fails are gracefully ignored
    }
  };

  const spinTheWheel = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setShowResult(false);
    setSelectedItem(null);

    // Dynamic rotation: minimum 5 full spins + randomized fraction
    const segmentDegree = 360 / items.length;
    const randomSegmentIndex = Math.floor(Math.random() * items.length);
    const targetSegmentOffset = (items.length - randomSegmentIndex) * segmentDegree - (segmentDegree / 2);
    const totalNewRotation = rotationDegrees + 1800 + targetSegmentOffset;

    // Simulate clicking ticks as the wheel spins
    let tickCount = 0;
    const maxTicks = 25;
    const intervalTime = 60; // ms between ticks
    const tickInterval = setInterval(() => {
      if (tickCount < maxTicks) {
        playTickSound();
        tickCount++;
      } else {
        clearInterval(tickInterval);
      }
    }, intervalTime);

    setRotationDegrees(totalNewRotation);

    // Anchor result after 3 seconds transit duration
    setTimeout(() => {
      setSelectedItem(items[randomSegmentIndex]);
      setIsSpinning(false);
      setShowResult(true);
      playTickSound(); // final stop bell sound
    }, 3100);
  };

  // Modern soft pastel color deck for the rotating wedges
  const colors = [
    '#fbcfe8', // Pink 200
    '#e9d5ff', // Purple 200
    '#bae6fd', // Sky 200
    '#bbf7d0', // Mint 200
    '#fef08a', // Yellow 200
    '#ffedd5', // Orange 100
  ];

  return (
    <div id="memory-wheel-section" className="flex flex-col items-center justify-center p-6 min-h-[500px]">
      <div className="text-center mb-10">
        <span className="px-3 py-1 bg-sky-100 text-sky-600 dark:bg-sky-950/40 dark:text-sky-300 rounded-full text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-1.5 shadow-sm">
          <RefreshCw className="w-3.5 h-3.5" />
          Creative Feature 5
        </span>
        <h3 className="text-3xl font-display font-bold text-gray-800 dark:text-slate-100 mt-2">
          Memory Ferris Wheel 🎡
        </h3>
        <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
          Need a random mood booster? Spin the wheel and let destiny select a memory, inside joke, or heartfelt gratitude.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-10 w-full max-w-3xl">
        
        {/* Spinner Panel */}
        <div className="relative flex flex-col items-center">
          {/* North Pin Arrow indicator */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 filter drop-shadow-md">
            <div className="w-6 h-8 bg-red-400 rounded-b-full rounded-t-lg relative flex items-center justify-center border-2 border-white">
              <span className="text-[10px]">📍</span>
            </div>
          </div>

          {/* Core Wheel */}
          <div 
            id="spinner-wheel"
            className="w-72 h-72 md:w-80 md:h-80 rounded-full border-8 border-white dark:border-slate-800 shadow-xl overflow-hidden relative"
            style={{
              transform: `rotate(${rotationDegrees}deg)`,
              transition: 'transform 3s cubic-bezier(0.1, 0.8, 0.25, 1)',
            }}
          >
            {/* Draw Wedges */}
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {items.map((item, index) => {
                const totalSegments = items.length;
                const angle = 360 / totalSegments;
                const startAngle = index * angle;
                const endAngle = startAngle + angle;

                // SVG coordinates for slice path
                const rad = Math.PI / 180;
                const x1 = 50 + 50 * Math.cos(startAngle * rad);
                const y1 = 50 + 50 * Math.sin(startAngle * rad);
                const x2 = 50 + 50 * Math.cos(endAngle * rad);
                const y2 = 50 + 50 * Math.sin(endAngle * rad);

                return (
                  <g key={item.id}>
                    <path
                      d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`}
                      fill={colors[index % colors.length]}
                    />
                    {/* Tiny labels near outer ring */}
                    <text
                      x={50 + 35 * Math.cos((startAngle + angle / 2) * rad)}
                      y={50 + 35 * Math.sin((startAngle + angle / 2) * rad)}
                      fill="#374151"
                      fontSize="5"
                      fontWeight="bold"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${(startAngle + angle / 2)}, ${50 + 35 * Math.cos((startAngle + angle / 2) * rad)}, ${50 + 35 * Math.sin((startAngle + angle / 2) * rad)})`}
                    >
                      {item.emoji}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Inner aesthetic center core anchor */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-md border-4 border-pink-100 flex items-center justify-center z-20">
              <Gift className="w-6 h-6 text-pink-400" />
            </div>
          </div>

          <button
            id="wheel-spin-btn"
            onClick={spinTheWheel}
            disabled={isSpinning}
            className={`mt-8 px-8 py-3 rounded-full font-sans font-bold shadow-lg text-sm tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
              isSpinning
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                : 'bg-gradient-to-r from-teal-400 via-sky-400 to-indigo-450 text-white hover:scale-105 active:scale-95 shadow-sky-100'
            }`}
          >
            <RefreshCw className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
            {isSpinning ? "Spinning..." : "Spin the Wheel!"}
          </button>
        </div>

        {/* Results Screen alongside Wheel details */}
        <div className="flex-1 w-full min-h-[220px] max-w-sm flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {showResult && selectedItem ? (
              <motion.div
                key={selectedItem.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="backdrop-blur-xl bg-white/80 border border-indigo-100 rounded-3xl p-6 shadow-md relative"
              >
                {/* Accent design bubble */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-400 text-sm">
                  <Sparkles className="w-4 h-4" />
                </div>

                <span className="text-[10px] font-mono font-bold text-indigo-500 uppercase tracking-widest block mb-1">
                  Wedge stopped at: {selectedItem.type}
                </span>

                <h4 className="text-xl font-display font-bold text-gray-800 flex items-center gap-2">
                  <span>{selectedItem.emoji}</span> {selectedItem.title}
                </h4>

                <p className="mt-3 text-sm text-gray-600 leading-relaxed font-handwritten text-lg font-semibold">
                  "{selectedItem.content}"
                </p>

                <div className="mt-4 pt-3 border-t border-indigo-100/40 text-[9px] font-mono text-gray-400 text-right">
                  WISH PORTAL ACTIVATED
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center p-8 border border-dashed border-sky-200/50 rounded-3xl bg-sky-50/20 backdrop-blur-sm">
                <Target className="w-12 h-12 text-sky-400 animate-pulse" />
                <h4 className="mt-3 font-semibold text-gray-700">Awaiting your spin!</h4>
                <p className="text-xs text-gray-400 mt-1">
                  Spin the wheel to trigger a heartwarming reflection, inside gag, or surprise letter from local storage!
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
