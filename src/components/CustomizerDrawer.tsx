import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, X, RefreshCw, UploadCloud, Heart, User, Sparkles } from 'lucide-react';
import { UserCustomData } from '../types';

interface CustomizerDrawerProps {
  data: UserCustomData;
  onUpdate: (newData: UserCustomData) => void;
  onReset: () => void;
}

export default function CustomizerDrawer({ data, onUpdate, onReset }: CustomizerDrawerProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleTextChange = (field: keyof UserCustomData, value: string) => {
    onUpdate({
      ...data,
      [field]: value
    });
  };

  return (
    <>
      {/* Floating Gear Trigger Button in the top header circle margin */}
      <div id="settings-trigger-anchor" className="fixed top-6 right-6 z-55">
        <button
          onClick={() => setIsOpen(true)}
          className="p-3 rounded-full bg-white/80 backdrop-blur-xl border border-pink-100 shadow-md text-pink-500 hover:text-pink-600 hover:scale-105 active:scale-95 transition-all text-sm group cursor-pointer"
          title="Open Customizer Portal"
        >
          <Settings className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Modal Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-50 pointer-events-auto"
            />

            {/* Sidebar Sliding Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 22, stiffness: 180 }}
              className="fixed top-0 right-0 h-full w-full max-w-sm bg-white border-l border-pink-55 shadow-2xl z-55 flex flex-col pointer-events-auto"
            >
              {/* Header inside drawer */}
              <div className="p-6 border-b border-pink-100/60 flex justify-between items-center bg-gradient-to-r from-pink-50/20 to-indigo-50/20">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🛠️</span>
                  <div>
                    <h4 className="font-display font-medium text-gray-800 text-sm">
                      Gift Customizer Portal
                    </h4>
                    <p className="text-[10px] text-gray-400 font-mono tracking-wider uppercase">
                      Configure your surprise live!
                    </p>
                  </div>
                </div>
                
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-pink-100/30 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* Central Customization inputs parameters */}
              <div className="p-6 flex-1 overflow-y-auto space-y-6">
                <div className="p-4 bg-pink-50/35 border border-pink-100 rounded-2xl flex gap-3 text-xs text-pink-700">
                  <Sparkles className="w-6 h-6 text-pink-400 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Modify these settings to customize the website for <strong>your actual best friend</strong>! All changes are synchronized safely and saved on this browser.
                  </p>
                </div>

                {/* Form fields */}
                <div className="space-y-4">
                  <div>
                    <label className="text-[11px] font-mono font-bold text-gray-400 tracking-wider flex items-center gap-1.5 uppercase mb-1.5">
                      <User className="w-3.5 h-3.5 text-pink-400" /> Best Friend's Name
                    </label>
                    <input
                      type="text"
                      value={data.friendName}
                      onChange={(e) => handleTextChange('friendName', e.target.value)}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl text-xs text-gray-700 font-medium focus:bg-white focus:outline-pink-300"
                      placeholder="e.g. Anika"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-mono font-bold text-gray-400 tracking-wider flex items-center gap-1.5 uppercase mb-1.5">
                      <User className="w-3.5 h-3.5 text-indigo-400" /> Your Name (Sender)
                    </label>
                    <input
                      type="text"
                      value={data.yourName}
                      onChange={(e) => handleTextChange('yourName', e.target.value)}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl text-xs text-gray-700 font-medium focus:bg-white focus:outline-pink-300"
                      placeholder="e.g. Arjun"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-mono font-bold text-gray-400 tracking-wider flex items-center gap-1.5 uppercase mb-1.5">
                      <Heart className="w-3.5 h-3.5 text-rose-400" /> Relationship Tag / Vibe
                    </label>
                    <input
                      type="text"
                      value={data.relationshipName}
                      onChange={(e) => handleTextChange('relationshipName', e.target.value)}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl text-xs text-gray-700 font-medium focus:bg-white focus:outline-pink-300"
                      placeholder="partners in crime 💖"
                    />
                  </div>
                </div>

                {/* Bottom actions: Reset to factory defaults */}
                <div className="border-t border-gray-100 pt-5 space-y-3">
                  <button
                    onClick={() => {
                      if (window.confirm("Are you sure you want to clear your changes and restore initial beautiful examples?")) {
                        onReset();
                        setIsOpen(false);
                      }
                    }}
                    className="w-full py-2.5 border border-pink-200 hover:bg-pink-50 text-pink-500 font-sans font-medium text-xs tracking-wider uppercase rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Reset to Defaults
                  </button>
                </div>
              </div>

              {/* Drawer Footer Stamp info */}
              <div className="p-6 border-t border-gray-100 text-center bg-gray-50 text-[10px] text-gray-450 font-mono">
                <span className="flex items-center justify-center gap-1">
                  <Heart className="w-3 h-3 text-pink-500 fill-pink-500" /> Crafted for True Friends • 2026
                </span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
