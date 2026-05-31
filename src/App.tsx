import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Sparkles, FolderHeart, Smile, Activity, Mail, 
  RefreshCw, BookOpen, Gamepad2, Star, ChevronDown, 
  ArrowRight, Landmark, Gift, MessageCircleHeart
} from 'lucide-react';

import { INITIAL_CUSTOM_DATA } from './data';
import { UserCustomData } from './types';

// Component imports
import AmbientBackground from './components/AmbientBackground';
import AudioSynthesizer from './components/AudioSynthesizer';
import MemoryBox from './components/MemoryBox';
import WhyYoureAmazing from './components/WhyYoureAmazing';
import SecretMessages from './components/SecretMessages';
import MemoryWheel from './components/MemoryWheel';
import VirtualScrapbook from './components/VirtualScrapbook';
import HappinessButton from './components/HappinessButton';
import FriendshipQuiz from './components/FriendshipQuiz';
import ReasonsCounter from './components/ReasonsCounter';
import StarrySkyWishes from './components/StarrySkyWishes';
import CustomizerDrawer from './components/CustomizerDrawer';

export default function App() {
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [activeFeature, setActiveFeature] = useState<number>(0);
  const [data, setData] = useState<UserCustomData>(INITIAL_CUSTOM_DATA);

  // Load from LocalStorage if exists
  useEffect(() => {
    try {
      const cached = localStorage.getItem('friendship_gift_cache');
      if (cached) {
        setData(JSON.parse(cached));
      }
    } catch (e) {
      // Ignore cache load errors
    }
  }, []);

  const handleUpdateData = (newData: UserCustomData) => {
    setData(newData);
    try {
      localStorage.setItem('friendship_gift_cache', JSON.stringify(newData));
    } catch (e) {
      // Ignore cache write errors
    }
  };

  const handleResetData = () => {
    setData(INITIAL_CUSTOM_DATA);
    try {
      localStorage.removeItem('friendship_gift_cache');
    } catch (e) {
      // Ignore cache delete errors
    }
  };

  const startExploring = () => {
    setHasStarted(true);
    // Smooth scrolling down to contents
    setTimeout(() => {
      document.getElementById('features-explorer')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // 9 Features list metadata for visual navigation maps
  const creativeFeaturesIndex = [
    { title: "Memory Box", desc: "Interactive treasure chest", icon: "📸", color: "from-pink-100 to-pink-200" },
    { title: "Why You're Amazing", desc: "Heartwarming truth reminders", icon: "🌸", color: "from-purple-100 to-purple-200" },
    { title: "Secret Messages", desc: "Wax envelopes with letter seals", icon: "💌", color: "from-rose-100 to-rose-200" },
    { title: "Memory Wheel", desc: "A spin of cute inside jokes & wishes", icon: "🎡", color: "from-sky-100 to-sky-200" },
    { title: "Virtual Scrapbook", desc: "Flippable binder journal pages", icon: "📖", color: "from-[#fffbeb] to-amber-200" },
    { title: "Happiness Button", desc: "Confetti dispenser for gray days", icon: "✨", color: "from-emerald-100 to-emerald-250" },
    { title: "Friendship Quiz", desc: "Inside joke compatibility trivia", icon: "🎮", color: "from-yellow-101 to-yellow-200" },
    { title: "Reasons Counter", desc: "100 tiny hearts reasons counting up", icon: "❤️", color: "from-red-100 to-red-200" },
    { title: "Starry Sky Wishes", desc: "A wishing sky where you plant stars", icon: "🌙", color: "from-slate-900 to-indigo-950" }
  ];

  return (
    <div className="relative min-h-screen text-gray-900 font-sans selection:bg-pink-200 overflow-x-hidden pb-12">
      
      {/* Dynamic atmosphere rendering (Stars, particles, canvas mouse trace trails) */}
      <AmbientBackground />

      {/* Floating Sound Synthesis Organ Orchestra ambient key */}
      <AudioSynthesizer />

      {/* Gift configuration drawer sidebar settings panel */}
      <CustomizerDrawer 
        data={data} 
        onUpdate={handleUpdateData} 
        onReset={handleResetData} 
      />

      {/* 1. HERO MAIN WELCOME COVER */}
      <div className="relative min-h-screen w-full flex flex-col justify-between items-center px-4 py-8 z-10">
        
        {/* Subtle decorative header branding */}
        <div className="flex items-center gap-1 opacity-90">
          <Heart className="w-4.5 h-4.5 text-pink-500 fill-pink-500 animate-pulse" />
          <span className="text-[10px] font-mono font-bold tracking-widest text-pink-600 uppercase">
            A Personalized Surprise Gift
          </span>
        </div>

        {/* Outer centered text card */}
        <div className="text-center flex flex-col items-center max-w-xl transition-transform hover:scale-[1.01]">
          {/* Animated floating sparkle emblem */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="w-16 h-16 rounded-full bg-white shadow-md border border-pink-150 flex items-center justify-center text-3xl mb-6 cursor-help"
            title="Click to release fairy magic sparkles!"
          >
            🎈
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight leading-tight text-gray-900">
            A Little Corner of the Internet <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600">
              Made Just For You, {data.friendName} ❤️
            </span>
          </h1>

          <p className="mt-5 text-sm md:text-md text-gray-750 font-semibold leading-relaxed max-w-md font-sans">
            "Because some people deserve something special without any reason." <br />
            <span className="text-pink-600 font-handwritten text-2xl font-black block mt-3">
              Love, {data.yourName} ✨ — {data.relationshipName}
            </span>
          </p>

          <button
            id="start-exploring-btn"
            onClick={startExploring}
            className="group mt-8 px-8 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-sans font-bold text-sm uppercase tracking-widest rounded-full shadow-lg shadow-pink-200 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Start Exploring</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Small scroll indicators */}
        <div className="flex flex-col items-center gap-1 opacity-90 animate-bounce cursor-pointer text-gray-750" onClick={startExploring}>
          <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-gray-700">Scroll to start</span>
          <ChevronDown className="w-5 h-5 text-gray-700" />
        </div>

      </div>

      {/* 2. MAIN SECTION: FEATURES EXPLORER PORTAL */}
      <div 
        id="features-explorer" 
        className="relative max-w-6xl mx-auto px-4 py-16 flex flex-col gap-12 z-10"
      >
        
        {/* Exploring Dashboard Ribbon Menu */}
        <div className="backdrop-blur-xl bg-white/50 border border-pink-100/45 p-6 rounded-3xl shadow-sm text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Gift className="w-5 h-5 text-pink-500 fill-pink-100" />
            <h4 className="font-display font-bold text-lg text-gray-800">
              Interactive Surprises Directory Box 🎁
            </h4>
          </div>
          <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
            Click on any of the cards below to load that specific creative magical surprise module into the visualizer screen!
          </p>

          {/* Staggered Grid Map Selectors */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mt-6">
            {creativeFeaturesIndex.map((feat, index) => {
              const representingActive = activeFeature === index;
              return (
                <button
                  key={index}
                  id={`feature-card-select-${index}`}
                  onClick={() => {
                    setActiveFeature(index);
                    setTimeout(() => {
                      document.getElementById('feature-module-canvas')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 50);
                  }}
                  className={`p-3 border rounded-2xl flex flex-col items-center justify-center text-center transition-all cursor-pointer hover:-translate-y-0.5 ${
                    representingActive
                      ? 'bg-gradient-to-tr from-pink-400 to-indigo-400 text-white border-pink-500 shadow-md scale-102'
                      : 'bg-white hover:bg-pink-50 border-gray-150/50'
                  }`}
                >
                  <span className="text-xl inline-block mb-1">{feat.icon}</span>
                  <span className="text-[11px] font-bold tracking-wide uppercase line-clamp-1">
                    {feat.title}
                  </span>
                  <span className={`text-[8px] font-mono mt-0.5 uppercase tracking-wider block ${representingActive ? 'text-white/80' : 'text-gray-400'}`}>
                    FEATURE {index + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. ACTIVE SURPRISE MODULE SCREEN CANVAS CONTAINER */}
        <div 
          id="feature-module-canvas"
          className="backdrop-blur-2xl bg-white/70 border border-white/80 rounded-[35px] shadow-xl overflow-hidden min-h-[480px] flex flex-col justify-center transition-shadow hover:shadow-2xl relative"
        >
          {/* Subtle frame corner lights */}
          <div className="absolute top-5 left-5 w-2 h-2 rounded-full bg-pink-400/60" />
          <div className="absolute top-5 right-5 w-2 h-2 rounded-full bg-indigo-400/60" />
          <div className="absolute bottom-5 left-5 w-2 h-2 rounded-full bg-purple-400/60" />
          <div className="absolute bottom-5 right-5 w-2 h-2 rounded-full bg-emerald-400/60" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFeature}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="w-full h-full"
            >
              {activeFeature === 0 && <MemoryBox photos={data.memoryPhotos} />}
              {activeFeature === 1 && <WhyYoureAmazing compliments={data.compliments} friendName={data.friendName} />}
              {activeFeature === 2 && <SecretMessages envelopes={data.envelopes} />}
              {activeFeature === 3 && <MemoryWheel items={data.wheelItems} />}
              {activeFeature === 4 && <VirtualScrapbook pages={data.scrapbook} />}
              {activeFeature === 5 && <HappinessButton contents={data.happiness} friendName={data.friendName} />}
              {activeFeature === 6 && <FriendshipQuiz questions={data.quiz} friendName={data.friendName} />}
              {activeFeature === 7 && <ReasonsCounter reasons={data.reasons} />}
              {activeFeature === 8 && <StarrySkyWishes initialStars={data.starWishes} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 4. PRETTY SURPRISE EXTRA FOOTER NOTES */}
        <div className="mt-12 text-center flex flex-col items-center">
          {/* Heart divider */}
          <div className="flex gap-1 bg-white/60 backdrop-blur-md border border-pink-100 rounded-full px-4 py-1 flex items-center gap-1.5 shadow-sm text-[10px] text-pink-400 font-mono tracking-widest uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-spin" style={{ animationDuration: '4s' }} />
            <span>Forever Companions</span>
            <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-spin" style={{ animationDuration: '4s' }} />
          </div>

          <p className="font-handwritten text-2xl md:text-3xl text-gray-800 leading-snug px-4 max-w-2xl font-bold">
            "Thank you for being part of my life. This little website may not show everything, but it holds a piece of how much you mean to me. ❤️"
          </p>

          <p className="text-[10px] text-gray-400 tracking-widest font-mono uppercase mt-4">
            Designed as a high-fidelity digital gift box • 2026 Live Release
          </p>
        </div>

      </div>

    </div>
  );
}
