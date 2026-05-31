import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MailOpen, X, Sparkles, Heart } from 'lucide-react';
import { SecretEnvelope } from '../types';

interface SecretMessagesProps {
  envelopes: SecretEnvelope[];
}

export default function SecretMessages({ envelopes }: SecretMessagesProps) {
  const [activeEnvelopeId, setActiveEnvelopeId] = useState<string | null>(null);

  const getEnvelopeColor = (style: string) => {
    switch (style) {
      case 'pink':
        return 'bg-pink-100 hover:bg-pink-150 border-pink-200 text-pink-600';
      case 'sky':
        return 'bg-sky-100 hover:bg-sky-150 border-sky-200 text-sky-600';
      case 'mint':
        return 'bg-emerald-100 hover:bg-emerald-150 border-emerald-200 text-emerald-600';
      case 'lavender':
      default:
        return 'bg-purple-100 hover:bg-purple-150 border-purple-200 text-purple-600';
    }
  };

  const getLetterStyle = (style: string) => {
    switch (style) {
      case 'pink':
        return 'from-pink-50 to-pink-100/60 border-pink-200';
      case 'sky':
        return 'from-blue-50 to-sky-100/60 border-sky-200';
      case 'mint':
        return 'from-emerald-50 to-emerald-100/60 border-emerald-200';
      case 'lavender':
      default:
        return 'from-purple-50 to-purple-100/60 border-purple-200';
    }
  };

  // Get dynamic Framer Motion variants based on envelope index to achieve *different animations for each letter*
  const getVariantsForIndex = (index: number) => {
    switch (index) {
      case 0:
        // Envelope 1: Sliding Left-Shift Skew
        return {
          initial: { opacity: 0, scale: 0.3, x: -100, rotateY: -35 },
          animate: { opacity: 1, scale: 1, x: 0, rotateY: 0 },
          exit: { opacity: 0, scale: 0.3, x: -150, rotateY: -45 },
          transition: { type: "spring", stiffness: 100, damping: 15 }
        };
      case 1:
        // Envelope 2: Spinning Whirl & Drop
        return {
          initial: { opacity: 0, scale: 0.5, rotate: 180, y: -150 },
          animate: { opacity: 1, scale: 1, rotate: 0, y: 0 },
          exit: { opacity: 0, scale: 0.5, rotate: -180, y: 150 },
          transition: { type: "tween", duration: 0.45, ease: "easeOut" }
        };
      case 2:
        // Envelope 3: Elastic Bouncing Scale-Up
        return {
          initial: { opacity: 0, scale: 0.1, y: 100 },
          animate: { opacity: 1, scale: [0.1, 1.15, 0.95, 1], y: 0 },
          exit: { opacity: 0, scale: 0.1, y: -100 },
          transition: { duration: 0.6, times: [0, 0.5, 0.75, 1] }
        };
      case 3:
      default:
        // Envelope 4: Horizontal Accordion Unroll-slide
        return {
          initial: { opacity: 0, scaleX: 0, rotate: -15 },
          animate: { opacity: 1, scaleX: 1, rotate: 0 },
          exit: { opacity: 0, scaleX: 0, rotate: 15 },
          transition: { type: "spring", stiffness: 120, damping: 12 }
        };
    }
  };

  const selectedEnvelope = envelopes.find((e) => e.id === activeEnvelopeId);
  const selectedIndex = envelopes.findIndex((e) => e.id === activeEnvelopeId);

  return (
    <div id="secret-letters-section" className="flex flex-col items-center justify-center p-6 min-h-[500px]">
      <div className="text-center mb-10">
        <span className="px-3 py-1 bg-rose-100 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300 rounded-full text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-1.5 shadow-sm">
          <Mail className="w-3.5 h-3.5" />
          Creative Feature 4
        </span>
        <h3 className="text-3xl font-display font-bold text-gray-800 dark:text-slate-100 mt-2">
          Secret Wax Envelopes 💌
        </h3>
        <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
          These letters carry personal letters, secrets, and warm promises. Tap on an envelope lock to break the seal.
        </p>
      </div>

      {/* Floating Envelopes Deck */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-4xl justify-center items-center">
        {envelopes.map((env, i) => {
          const isOpenState = env.id === activeEnvelopeId;
          return (
            <motion.div
              key={env.id}
              whileHover={{ scale: 1.08, rotate: i % 2 === 0 ? 3 : -3 }}
              whileActive={{ scale: 0.95 }}
              onClick={() => setActiveEnvelopeId(env.id)}
              className={`backdrop-blur-md border border-white/60 p-5 rounded-2xl flex flex-col items-center justify-center cursor-pointer text-center aspect-[4/3] relative group transition-shadow shadow-sm hover:shadow-lg ${getEnvelopeColor(
                env.style
              )}`}
            >
              {/* Envelope flap aesthetic triangles inside HTML */}
              <div className="absolute top-0 left-0 right-0 h-[30%] bg-gradient-to-b from-white/10 to-transparent rounded-t-2xl pointer-events-none" />
              
              {/* Wax seal heart icon */}
              <div className="w-12 h-12 rounded-full bg-white/80 shadow-md flex items-center justify-center text-xl relative z-10 transition-transform group-hover:scale-110">
                {env.emoji}
              </div>

              <h4 className="font-display font-bold text-xs mt-4 tracking-wide uppercase">
                {env.title}
              </h4>
              
              <div className="mt-2 flex items-center gap-1 text-[9px] font-mono opacity-60">
                <Mail className="w-3 h-3 text-gray-400" />
                <span>TAP TO OPEN</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Animated Modal overlay rendering the letter itself */}
      <AnimatePresence>
        {activeEnvelopeId && selectedEnvelope && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              key={selectedEnvelope.id}
              {...getVariantsForIndex(selectedIndex)}
              className="relative w-full max-w-md backdrop-blur-2xl bg-white rounded-3xl p-8 border border-pink-100 shadow-2xl flex flex-col select-none"
            >
              <button
                id="close-letter-modal-btn"
                onClick={() => setActiveEnvelopeId(null)}
                className="absolute top-4 right-4 p-2 hover:bg-pink-50 rounded-full transition-colors font-sans"
                title="Seal letter"
              >
                <X className="w-5 h-5 text-gray-400 hover:text-pink-500" />
              </button>

              {/* Decorative Header Stamp */}
              <div className="flex items-center gap-3 border-b border-pink-100 pb-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-pink-100/50 flex items-center justify-center text-rose-500">
                  <MailOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-gray-800 text-sm">
                    {selectedEnvelope.title}
                  </h4>
                  <p className="text-[10px] text-gray-400 font-mono tracking-wider">
                    SEAL BROKEN • REVELATION {selectedIndex + 1}
                  </p>
                </div>
              </div>

              {/* Holographic Letter Sheet */}
              <div className={`p-6 border rounded-2xl bg-gradient-to-b ${getLetterStyle(selectedEnvelope.style)}`}>
                {/* Vintage lines background */}
                <div 
                  className="space-y-4 relative"
                  style={{
                    backgroundImage: 'radial-gradient(circle, #f3e8f2 1px, transparent 1px)',
                    backgroundSize: '12px 12px'
                  }}
                >
                  <span className="text-2xl block mb-2">{selectedEnvelope.emoji}</span>
                  <p className="font-handwritten text-xl text-gray-700 leading-relaxed font-semibold">
                    {selectedEnvelope.content}
                  </p>
                  
                  <div className="flex justify-end pt-4 border-t border-pink-100/50 mt-4">
                    <span className="font-handwritten text-lg font-bold text-pink-500 flex items-center gap-1.5">
                      <Heart className="w-4 h-4 fill-pink-400 text-pink-400" />
                      Forever yours.
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Stamp Label */}
              <div className="mt-5 flex items-center justify-between text-[9px] font-mono text-gray-400">
                <span>POSTAGE PAID • FRIENDSHIP DEED</span>
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-yellow-400" /> CONFIDENTIAL
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
