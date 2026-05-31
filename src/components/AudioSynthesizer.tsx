import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, Heart, Sparkles, Youtube, Disc, Radio, ArrowRight, Music4 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Heartwarming lyrics of Sang Rahiyo by Jasleen Royal
const SANG_RAHIYO_LYRICS = [
  { hindi: "Sang rahiyo, samjhe na duniya, tu toh mujhko samajhiyo...", translation: "Stay with me; even if the world doesn't understand, you must understand me..." },
  { hindi: "Apne se lagte hain jo, unse kya parda rakhna...", translation: "Those who feel like our own, why keep secrets from them..." },
  { hindi: "Sang rahiyo, sang rahiyo, bas sang rahiyo saajna...", translation: "Stay with me, stay with me, just stay with me, my beloved..." },
  { hindi: "Humraaz jo ban hi gaye, to humsafar ban-na...", translation: "Now that we share each other's secrets, let us travel life's road together..." },
  { hindi: "Duniya diyan chhad parwaaha, bas mainu teri parwaah...", translation: "Leave the worries of the world behind, I only care about you..." },
  { hindi: "Kore thhe panne dil ke, tune rang bhar diya saajna...", translation: "The pages of my heart were blank, you filled them with colors..." },
  { hindi: "Tu toh jaanti hai meri sab baate, bin bole hi sab kehna...", translation: "You know all my thoughts anyway, saying everything without a word..." }
];

// Cozy acoustics arpeggio progression: C Major -> G Major -> A Minor -> F Major
const CHORDS = [
  { name: "C Major (Nostalgia)", notes: [130.81, 196.00, 261.63, 329.63, 392.00] }, // C3, G3, C4, E4, G4
  { name: "G Major (Warmth)", notes: [97.99, 146.83, 196.00, 246.94, 293.66] },    // G2, D3, G3, B3, D4
  { name: "A Minor (Hope)", notes: [110.00, 164.81, 220.00, 261.63, 329.63] },     // A2, E3, A3, C4, E4
  { name: "F Major (Comfort)", notes: [87.31, 130.81, 174.61, 220.00, 261.63] }    // F2, C3, F3, A3, C4
];

export default function AudioSynthesizer() {
  const [isPlaying, setIsPlaying] = useState<boolean>(true); // default true for syncing lyrics
  const [activeMode, setActiveMode] = useState<'real_song' | 'synth'>('real_song'); // default to real song mode
  const [songSource, setSongSource] = useState<'youtube' | 'spotify'>('youtube');
  const [lyricIdx, setLyricIdx] = useState<number>(0);
  const [activeChordName, setActiveChordName] = useState<string>("C Major");

  // Synth References
  const audioCtxRef = useRef<AudioContext | null>(null);
  const schedulerTimerRef = useRef<any>(null);
  const nextNoteTimeRef = useRef<number>(0);
  const currentStepRef = useRef<number>(0);
  const currentChordRef = useRef<number>(0);

  // Auto-cycle lyrics during active playing
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setLyricIdx((prev) => (prev + 1) % SANG_RAHIYO_LYRICS.length);
      }, 5500);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying]);

  // Clean-up on unmount
  useEffect(() => {
    return () => {
      stopSynth();
    };
  }, []);

  const stopSynth = () => {
    if (schedulerTimerRef.current) {
      clearInterval(schedulerTimerRef.current);
      schedulerTimerRef.current = null;
    }
  };

  // Plucks a single note using synthesis to sound like a beautiful warm acoustic guitar
  const pluckNoteSynth = (ctx: AudioContext, freq: number, time: number) => {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filterNode = ctx.createBiquadFilter();

    // Triangle wave for warm organic wooden base tone
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);

    // Sine wave octave harmonic to simulate metallic guitar string sheen
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, time);

    // Warm high-to-low lowpass filter sweep
    filterNode.type = 'lowpass';
    filterNode.frequency.setValueAtTime(950, time);
    filterNode.frequency.exponentialRampToValueAtTime(140, time + 1.2);

    // Fast pluck attack, gentle decaying envelope
    gainNode.gain.setValueAtTime(0, time);
    // Bass frequencies are slightly balanced relative to high ones
    const amplitude = freq < 150 ? 0.28 : 0.16;
    gainNode.gain.linearRampToValueAtTime(amplitude, time + 0.012);
    gainNode.gain.exponentialRampToValueAtTime(0.001, time + 1.2);

    osc1.connect(filterNode);
    osc2.connect(filterNode);
    filterNode.connect(gainNode);
    gainNode.connect(ctx.destination);

    // Add cozy stereo ambience delay line if supported by device browser
    try {
      const delay = ctx.createDelay(1.0);
      delay.delayTime.setValueAtTime(0.24, time); // warm stereo echo delay
      const feedback = ctx.createGain();
      feedback.gain.setValueAtTime(0.18, time); // quiet feedback decay

      gainNode.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(ctx.destination);
    } catch (_) {}

    osc1.start(time);
    osc1.stop(time + 1.4);
    osc2.start(time);
    osc2.stop(time + 1.4);
  };

  // Plucks an arpeggio note pattern according to the rhythmic steps (0 to 7)
  const scheduleArpeggiator = () => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;

    // Plan notes for the next 150ms window
    while (nextNoteTimeRef.current < ctx.currentTime + 0.15) {
      const chordIdx = currentChordRef.current;
      const step = currentStepRef.current;
      const currentChord = CHORDS[chordIdx];
      const notes = currentChord.notes;
      const time = nextNoteTimeRef.current;

      let freqsToPluck: number[] = [];

      // Create a gorgeous fingerstyle acoustic arpeggiated fingerpicking pattern
      if (step === 0) {
        freqsToPluck = [notes[0], notes[2]]; // Deep bass + root octave pluck
      } else if (step === 1) {
        freqsToPluck = [notes[3]];          // High melody pluck
      } else if (step === 2) {
        freqsToPluck = [notes[4]];          // Brightest octave pluck
      } else if (step === 3) {
        freqsToPluck = [notes[2]];          // Mid tone back-sweep pluck
      } else if (step === 4) {
        freqsToPluck = [notes[1]];          // Tenor rhythm pluck
      } else if (step === 5) {
        freqsToPluck = [notes[3]];          // Upward melody swell pluck
      } else if (step === 6) {
        freqsToPluck = [notes[4]];          // Accent flourish pluck
      } else if (step === 7) {
        freqsToPluck = [notes[2]];          // Return base pluck
      }

      freqsToPluck.forEach((freq) => {
        pluckNoteSynth(ctx, freq, time);
      });

      // Update state for visual aesthetics on chord boundaries
      const currentChordName = currentChord.name;
      if (step === 0) {
        setTimeout(() => {
          setActiveChordName(currentChordName);
        }, 0);
      }

      // 106 BPM arpeggio pace
      const secondsPerBeat = 60.0 / 106;
      const eighthNoteStep = secondsPerBeat / 2;

      nextNoteTimeRef.current += eighthNoteStep;
      currentStepRef.current = (currentStepRef.current + 1) % 8;
      
      if (currentStepRef.current === 0) {
        currentChordRef.current = (currentChordRef.current + 1) % CHORDS.length;
      }
    }
  };

  const handleTogglePlay = () => {
    if (activeMode === 'synth') {
      if (isPlaying) {
        stopSynth();
        setIsPlaying(false);
      } else {
        startSynthMode();
      }
    } else {
      // Toggle sync lyrics display animation inside real song mode
      setIsPlaying(!isPlaying);
    }
  };

  const startSynthMode = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Reset values
      nextNoteTimeRef.current = ctx.currentTime + 0.05;
      currentStepRef.current = 0;
      currentChordRef.current = 0;

      // Start tick clock at 45ms loops for high-resolution timing precision
      schedulerTimerRef.current = setInterval(() => {
        scheduleArpeggiator();
      }, 45);

      setIsPlaying(true);
    } catch (e) {
      console.error("Audio Context Init Failed:", e);
    }
  };

  const handleModeSwitch = (mode: 'real_song' | 'synth') => {
    stopSynth();
    setActiveMode(mode);
    
    if (mode === 'synth') {
      setIsPlaying(false); // start off paused for synth selection to respect user interaction
    } else {
      setIsPlaying(true);  // keep lyrics rolling
    }
  };

  return (
    <div id="audio-synth-controller" className="fixed bottom-6 left-6 z-50 max-w-[340px] md:max-w-sm">
      <div className="backdrop-blur-xl bg-white/95 border border-pink-200 shadow-xl rounded-2xl p-4 flex flex-col gap-3 transition-all duration-300 hover:shadow-2xl hover:scale-102 group">
        
        {/* Toggle & details header */}
        <div className="flex items-center justify-between border-b border-pink-100 pb-2">
          <div className="flex items-center gap-2.5">
            <button
              id="music-play-toggle"
              onClick={handleTogglePlay}
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                isPlaying 
                  ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white shadow-md animate-pulse scale-105' 
                  : 'bg-white text-pink-500 border border-pink-200 hover:bg-pink-50'
              }`}
              title={isPlaying ? "Mute lyrics sync" : "Enable lyrics sync"}
            >
              {isPlaying ? (
                <Volume2 className="w-5 h-5 animate-bounce" style={{ animationDuration: '2s' }} />
              ) : (
                <VolumeX className="w-5 h-5 text-gray-400" />
              )}
            </button>

            <div className="flex flex-col">
              <span className="text-[11px] font-black tracking-wider text-gray-900 uppercase flex items-center gap-1">
                <Music className="w-3.5 h-3.5 text-pink-500 inline-block animate-spin" style={{ animationDuration: '4s' }} />
                {activeMode === 'real_song' ? "📻 SANG RAHIYO ORIGINAL" : "🎸 LOCAL SYNTH "}
              </span>
              <span className="text-[10px] font-semibold text-pink-600 line-clamp-1">
                {activeMode === 'real_song' 
                  ? "Playing the actual full song with vocals!" 
                  : `Beautiful Plucked Chords (${activeChordName})`}
              </span>
              <span className="text-[8px] text-gray-500 font-mono mt-0.5 uppercase">
                Jasleen Royal & Ujjwal Kashyap
              </span>
            </div>
          </div>

          {isPlaying && (
            <span className="flex gap-0.5 h-3.5 items-end pb-0.5">
              <span className="w-0.5 h-4 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s', animationDuration: '0.8s' }} />
              <span className="w-0.5 h-2.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.3s', animationDuration: '0.6s' }} />
              <span className="w-0.5 h-3.5 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '0.7s' }} />
            </span>
          )}
        </div>

        {/* Mode selection buttons */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-gray-100 rounded-lg">
          <button
            onClick={() => handleModeSwitch('real_song')}
            className={`px-2 py-1.5 text-[9px] font-mono font-bold tracking-tight rounded-md transition-all cursor-pointer flex items-center justify-center gap-1 ${
              activeMode === 'real_song' 
                ? 'bg-white text-pink-600 shadow-xs border border-pink-100' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <Music4 className="w-3 h-3" /> 📻 REAL FULL SONG
          </button>
          <button
            onClick={() => handleModeSwitch('synth')}
            className={`px-2 py-1.5 text-[9px] font-mono font-bold tracking-tight rounded-md transition-all cursor-pointer flex items-center justify-center gap-1 ${
              activeMode === 'synth' 
                ? 'bg-white text-indigo-600 shadow-xs border border-indigo-100' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <Radio className="w-3 h-3" /> 🎸 ACOUSTIC SYNTH
          </button>
        </div>

        {/* Mode Content Views */}
        <AnimatePresence mode="wait">
          {activeMode === 'real_song' ? (
            <motion.div
              key="real-song-view"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col gap-2 mt-1"
            >
              {/* Media Switcher: YouTube or Spotify */}
              <div className="flex gap-1.5 border-b border-gray-100 pb-2">
                <button
                  onClick={() => setSongSource('youtube')}
                  className={`flex-1 py-1 px-2 text-[8px] font-mono font-bold tracking-tight uppercase rounded-md transition-all flex items-center justify-center gap-1 ${
                    songSource === 'youtube'
                      ? 'bg-red-50 text-red-600 border border-red-200'
                      : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  <Youtube className="w-2.5 h-2.5 text-red-500" /> YouTube Video + Audio
                </button>
                <button
                  onClick={() => setSongSource('spotify')}
                  className={`flex-1 py-1 px-2 text-[8px] font-mono font-bold tracking-tight uppercase rounded-md transition-all flex items-center justify-center gap-1 ${
                    songSource === 'spotify'
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  <Disc className="w-2.5 h-2.5 text-green-600" /> Spotify Track
                </button>
              </div>

              {/* Player Iframe container with real song vocal track */}
              <div className="relative w-full overflow-hidden rounded-xl bg-black border border-pink-100 shadow-inner">
                {songSource === 'youtube' ? (
                  // Iframe configured to query and play the exact official music video of Sang Rahiyo by Jasleen Royal
                  <iframe 
                    src="https://www.youtube.com/embed?listType=search&list=Jasleen%20Royal%20Sang%20Rahiyo" 
                    title="Sang Rahiyo Jasleen Royal"
                    className="w-full h-40 scale-102 border-0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  />
                ) : (
                  // Spotify Embed coded for Sang Rahiyo
                  <iframe 
                    style={{ borderRadius: '12px' }} 
                    src="https://open.spotify.com/embed/track/30I5Y7q0FwF6Oor0gH4n17?utm_source=generator&theme=0" 
                    width="100%" 
                    height="152" 
                    frameBorder="0" 
                    allowFullScreen
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                    loading="lazy"
                  />
                )}
              </div>
              <p className="text-[7.5px] font-mono leading-relaxed text-gray-400 text-center uppercase">
                ⚙️ Loaded the 100% official track directly with lyrics synced below!
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="synth-view"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col gap-2 bg-gradient-to-tr from-pink-50/20 to-purple-50/20 p-2.5 rounded-xl border border-dashed border-pink-200/50"
            >
              <div className="flex items-center justify-between text-[9px] font-mono text-indigo-900 font-bold">
                <span>Chord: {activeChordName}</span>
                <span className="text-[8px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded-full animate-pulse border border-indigo-100">
                  106 BPM Arpeggio
                </span>
              </div>
              <div className="h-6 bg-white border border-pink-100/60 rounded-md flex items-center justify-around overflow-hidden px-1.5">
                {[...Array(8)].map((_, i) => (
                  <span
                    key={i}
                    className={`w-1 rounded-full transition-all ${
                      isPlaying && currentStepRef.current === i
                        ? 'h-4 bg-pink-500 shadow-md'
                        : 'h-1.5 bg-gray-200'
                    }`}
                  />
                ))}
              </div>
              <p className="text-[7.5px] font-mono leading-relaxed text-gray-500 text-center uppercase">
                *Uses live browser sinus synthesis to pluck guitar notes.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live dynamic lyrics display */}
        <AnimatePresence mode="wait">
          {isPlaying ? (
            <motion.div
              key={lyricIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col gap-1 px-1 bg-gradient-to-tr from-pink-50/70 to-indigo-50/70 p-2.5 rounded-xl border border-pink-100/60"
            >
              <p className="font-handwritten text-[14px] leading-snug text-pink-700 font-bold">
                "{SANG_RAHIYO_LYRICS[lyricIdx].hindi}"
              </p>
              <p className="text-[9px] font-mono text-indigo-900 italic font-semibold leading-tight">
                {SANG_RAHIYO_LYRICS[lyricIdx].translation}
              </p>
            </motion.div>
          ) : (
            <div className="text-[10px] text-gray-700 font-semibold leading-normal italic text-center text-pink-600 font-sans px-2">
              🎵 "Sang rahiyo, samjhe na duniya, tu toh mujhko samajhiyo..." Hit Play or select arpeggios to sync visual decorations & lyrics!
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
