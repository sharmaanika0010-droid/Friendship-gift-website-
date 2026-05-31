import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, Sparkles, AlertCircle, RefreshCw, Trophy, Heart } from 'lucide-react';
import { QuizQuestion } from '../types';

interface FriendshipQuizProps {
  questions: QuizQuestion[];
  friendName: string;
}

export default function FriendshipQuiz({ questions, friendName }: FriendshipQuizProps) {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [gameState, setGameState] = useState<'lobby' | 'playing' | 'completed'>('lobby');

  const startQuiz = () => {
    setGameState('playing');
    setCurrentIdx(0);
    setScore(0);
    setSelectedOptIdx(null);
    setShowExplanation(false);
  };

  const handleOptionClick = (optIdx: number) => {
    if (selectedOptIdx !== null) return; // ignore multiple presses

    setSelectedOptIdx(optIdx);
    setShowExplanation(true);

    const isCorrect = optIdx === questions[currentIdx].correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    setShowExplanation(false);

    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setGameState('completed');
    }
  };

  // Get funny custom rank title based on score achievements
  const getFriendshipRank = (finalScore: number, total: number) => {
    const fraction = finalScore / total;
    if (fraction === 1) {
      return {
        title: "🛸 LEVEL 99: COSMIC TELEPATHS",
        desc: "You can literally hear each other's thinking frequencies across state lines. Absolute soul twins!"
      };
    } else if (fraction >= 0.5) {
      return {
        title: "🐸 LEVEL 50: MEMES RECYCLERS",
        desc: "A solid, hilarious affinity fueled by shared jokes, snack runs, and mutual enabling. Incredible!"
      };
    } else {
      return {
        title: "🌱 LEVEL 10: METROPOLITAN ACQUAINTANCES?",
        desc: "Wait, do we need to schedule a mandatory 4-hour cafe debrief immediately? Let's eat waffles and review our history!"
      };
    }
  };

  const activeQuestion = questions[currentIdx];

  return (
    <div id="trivia-quiz-section" className="flex flex-col items-center justify-center p-6 min-h-[500px]">
      <div className="text-center mb-8">
        <span className="px-3 py-1 bg-yellow-101 border border-pink-100/40 text-indigo-500 rounded-full text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-1.5 shadow-sm">
          <Gamepad2 className="w-3.5 h-3.5 animate-bounce" style={{ animationDuration: '3s' }} />
          Creative Feature 8
        </span>
        <h3 className="text-3xl font-display font-bold text-gray-800 dark:text-slate-100 mt-2">
          Friendship Telepathy Quiz 🎮
        </h3>
        <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
          Test your memory and knowledge on our inside jokes, historical failures, and hilarious habits!
        </p>
      </div>

      <div className="w-full max-w-lg min-h-[360px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          
          {/* LOBBY STATE */}
          {gameState === 'lobby' && (
            <motion.div
              key="lobby"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="backdrop-blur-xl bg-white/70 border border-indigo-150/50 p-8 rounded-3xl shadow-sm text-center flex flex-col items-center justify-center"
            >
              <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-400 text-3xl mb-4">
                🎮
              </div>
              <h4 className="text-xl font-display font-bold text-gray-800">
                Are you ready, {friendName}?
              </h4>
              <p className="text-sm text-gray-500 my-4 max-w-sm leading-relaxed">
                We have prepared some questions with extremely high-stakes inside jokes. Accuracy determines our soul compatibility score!
              </p>
              <button
                id="start-quiz-btn"
                onClick={startQuiz}
                className="px-8 py-3.5 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 text-white font-sans font-bold text-sm uppercase tracking-wider rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                Let's Play!
              </button>
            </motion.div>
          )}

          {/* PLAYING STATE */}
          {gameState === 'playing' && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="backdrop-blur-xl bg-white/80 border border-pink-200/60 p-6 md:p-8 rounded-3xl shadow-md relative flex flex-col justify-between"
            >
              {/* Question header tracker */}
              <div className="flex justify-between items-center pb-3 border-b border-gray-200 text-xs text-gray-500 font-mono">
                <span>QUESTION {currentIdx + 1} OF {questions.length}</span>
                <span className="font-bold text-pink-600">THOUGHT TRIVIA 🍉</span>
              </div>

              {/* Question Text */}
              <h4 className="text-lg font-display font-bold text-gray-900 my-5 leading-snug">
                {activeQuestion.question}
              </h4>

              {/* Options lists */}
              <div className="space-y-3">
                {activeQuestion.options.map((opt, oIdx) => {
                  const isSelected = selectedOptIdx === oIdx;
                  const hasAnswered = selectedOptIdx !== null;

                  let optBg = 'bg-white hover:bg-pink-50 border-pink-100 text-gray-900 font-medium';
                  let optText = 'text-gray-900';

                  if (hasAnswered) {
                    if (isSelected) {
                      optBg = 'bg-pink-100 border-pink-300 text-pink-950 font-bold';
                    } else {
                      optBg = 'bg-gray-100/50 border-gray-100 text-gray-400 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      id={`quiz-option-${oIdx}`}
                      disabled={hasAnswered}
                      onClick={() => handleOptionClick(oIdx)}
                      className={`w-full text-left px-5 py-3.5 border-1.5 rounded-xl text-sm transition-all flex items-center justify-between ${
                        hasAnswered ? 'cursor-default' : 'cursor-pointer hover:-translate-y-[1px] active:scale-98'
                      } ${optBg} ${optText}`}
                    >
                      <span>{opt}</span>
                      {hasAnswered && isSelected && (
                        <span className="text-pink-600 font-sans text-xs flex items-center gap-1 font-bold">♥ CHOSEN</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation & Next button footer reveals */}
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 pt-5 border-t border-gray-250"
                >
                  <p className="font-handwritten text-lg text-indigo-950 bg-indigo-50/70 p-3 rounded-xl border border-indigo-100 leading-snug font-bold">
                    💡 Backstory: {activeQuestion.explanation}
                  </p>
                  
                  <div className="flex justify-end mt-4">
                    <button
                      id="quiz-next-btn"
                      onClick={handleNext}
                      className="px-6 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-sans font-bold text-xs uppercase tracking-wider rounded-full shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    >
                      {currentIdx < questions.length - 1 ? "Next Question" : "Complete Quiz ⭐"}
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* COMPLETED RESULT STATE */}
          {gameState === 'completed' && (
            <motion.div
              key="completed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="backdrop-blur-xl bg-white/80 border border-pink-150 p-8 rounded-3xl shadow-xl text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center text-pink-500 text-3xl mb-4 relative animate-pulse">
                <Heart className="w-8 h-8 text-pink-500 fill-pink-500 mt-0.5" />
                <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-yellow-500 animate-spin" style={{ animationDuration: '3s' }} />
              </div>

              <h4 className="text-2xl font-display font-bold text-gray-900">
                You're Amazing, Sakshi! 👑
              </h4>

              {/* Heartwarming assessment */}
              <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-indigo-50 border border-pink-100 p-6 rounded-2xl my-6 max-w-sm">
                <span className="text-[10px] font-mono font-bold text-pink-600 uppercase tracking-widest block mb-1">
                  OFFICIAL FRIENDSHIP REPORT CARD
                </span>
                <span className="text-base font-sans font-bold text-indigo-900 block mt-2">
                  💖 LEVEL 99: COSMIC TELEPATHY
                </span>
                <p className="text-xs text-gray-700 font-medium mt-2.5 leading-relaxed">
                  Friendship isn't about rigid test scores or wrong answers—it's about the laughs, the late-night tea rants, and the dorky plans we share! You answered according to your deep, beautiful bond. Let's catch up soon, discuss your selections, and laugh over plates of fresh momos!
                </p>
              </div>

              <button
                id="quiz-restart-btn"
                onClick={startQuiz}
                className="px-6 py-3 bg-white hover:bg-pink-50 border border-pink-200 text-pink-600 font-sans font-bold text-xs uppercase tracking-wider rounded-full shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                Re-Explore My Trivia!
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
