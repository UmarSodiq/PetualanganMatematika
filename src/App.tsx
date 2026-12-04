/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Table2, Trophy, Medal, Smile } from 'lucide-react';
import { AdaptiveTier, DifficultyLevel, MathOperation, MascotId, PlayerStats, Question, QuizHistoryItem, QuizResult } from './types/game';
import { generateAdaptiveQuestion, generateQuizSet } from './utils/mathGenerator';
import { getInitialStats, recordQuizCompletion, savePlayerStats, claimDailyQuestReward } from './utils/storage';
import { sound } from './utils/sound';
import { TopNav, AppNavTab } from './components/TopNav';
import { BottomTabBar } from './components/BottomTabBar';
import { QuizSetup } from './components/QuizSetup';
import { isBossStage } from './utils/bossBattleData';

const QuizCard = lazy(() => import('./components/QuizCard').then((m) => ({ default: m.QuizCard })));
const ResultModal = lazy(() => import('./components/ResultModal').then((m) => ({ default: m.ResultModal })));
const BadgesGallery = lazy(() => import('./components/BadgesGallery').then((m) => ({ default: m.BadgesGallery })));
const ScoreBoard = lazy(() => import('./components/ScoreBoard').then((m) => ({ default: m.ScoreBoard })));
const CharacterSelect = lazy(() => import('./components/CharacterSelectModal').then((m) => ({ default: m.CharacterSelect })));
const AdventureMap = lazy(() => import('./components/AdventureMap').then((m) => ({ default: m.AdventureMap })));
const MascotWardrobe = lazy(() => import('./components/MascotWardrobe').then((m) => ({ default: m.MascotWardrobe })));
const MathPuzzles = lazy(() => import('./components/MathPuzzles').then((m) => ({ default: m.MathPuzzles })));
const MultiplicationTable = lazy(() => import('./components/MultiplicationTable').then((m) => ({ default: m.MultiplicationTable })));
const BossBattle = lazy(() => import('./components/BossBattle').then((m) => ({ default: m.BossBattle })));

function TabLoadingFallback() {
  return (
    <div className="w-full max-w-2xl mx-auto my-8 p-8 bg-white/80 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col items-center justify-center gap-3 text-slate-500">
      <div className="w-9 h-9 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin" />
      <p className="font-fun text-sm font-bold text-slate-600">Memuat arena belajar...</p>
    </div>
  );
}

export default function App() {
  const [stats, setStats] = useState<PlayerStats>(getInitialStats());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(sound.isEnabled());

  // Navigation tab
  const [activeTab, setActiveTab] = useState<AppNavTab>('kuis');

  // Game state
  const [gameState, setGameState] = useState<'SETUP' | 'PLAYING' | 'RESULT'>('SETUP');

  // Quiz running state
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [quizHistory, setQuizHistory] = useState<QuizHistoryItem[]>([]);
  const [quizStartTime, setQuizStartTime] = useState<number>(0);
  const [quizDifficulty, setQuizDifficulty] = useState<DifficultyLevel>('kelas1_2');
  const [quizOperation, setQuizOperation] = useState<MathOperation>('campur');
  const [isTimeAttack, setIsTimeAttack] = useState<boolean>(false);
  const [isAdaptiveMode, setIsAdaptiveMode] = useState<boolean>(true);
  const [adaptiveTier, setAdaptiveTier] = useState<AdaptiveTier>(2);
  const [consecutiveWrong, setConsecutiveWrong] = useState<number>(0);
  const [adaptiveChange, setAdaptiveChange] = useState<'up' | 'down' | null>(null);
  const [activeAdventureStageId, setActiveAdventureStageId] = useState<string | null>(null);
  const [activeBossStageId, setActiveBossStageId] = useState<string | null>(null);
  const [justCompletedStageId, setJustCompletedStageId] = useState<string | null>(null);
  const [justCompletedStars, setJustCompletedStars] = useState<number>(0);
  const [finalResult, setFinalResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    // Keep sound state in sync
    setSoundEnabled(sound.isEnabled());
  }, []);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    sound.setEnabled(next);
    setSoundEnabled(next);
  };

  const handleSelectMascot = (mascot: MascotId) => {
    const updated = { ...stats, selectedMascot: mascot };
    setStats(updated);
    savePlayerStats(updated);
  };

  const handleClaimDailyQuest = () => {
    const { updatedStats, success } = claimDailyQuestReward(stats);
    if (success) {
      setStats(updatedStats);
    }
  };

  const handleStartQuiz = (
    difficulty: DifficultyLevel,
    operation: MathOperation,
    questionCount: number,
    timeAttackMode: boolean = false,
    adaptiveMode: boolean = true
  ) => {
    // For Time Attack, prepare a large pool of 60 questions so the 60s never runs dry
    const poolSize = timeAttackMode ? 60 : questionCount;
    const newQuestions = generateQuizSet(difficulty, operation, poolSize, 2);
    setQuestions(newQuestions);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setQuizHistory([]);
    setQuizDifficulty(difficulty);
    setQuizOperation(operation);
    setIsTimeAttack(timeAttackMode);
    setIsAdaptiveMode(adaptiveMode);
    setAdaptiveTier(2);
    setConsecutiveWrong(0);
    setAdaptiveChange(null);
    setQuizStartTime(Date.now());
    setGameState('PLAYING');
    setActiveTab('kuis');
  };

  const handleLaunchStage = (
    difficulty: DifficultyLevel,
    operation: MathOperation,
    questionCount: number,
    stageId: string
  ) => {
    setActiveAdventureStageId(stageId);
    setJustCompletedStageId(null);
    if (isBossStage(stageId)) {
      setActiveBossStageId(stageId);
      setActiveTab('peta');
    } else {
      setActiveBossStageId(null);
      handleStartQuiz(difficulty, operation, questionCount, false);
    }
  };

  const handleRewardPuzzleStar = (earnedStars: number = 1) => {
    const updated: PlayerStats = {
      ...stats,
      totalStars: stats.totalStars + earnedStars,
      starsAvailable: (stats.starsAvailable || 0) + earnedStars,
    };
    setStats(updated);
    savePlayerStats(updated);
  };

  const handleAnswerSubmit = (
    userAnswer: number,
    isCorrect: boolean,
    timeSpentMs: number
  ) => {
    const currentQ = questions[currentIndex];
    const newHistoryItem: QuizHistoryItem = {
      question: currentQ,
      userAnswer,
      isCorrect,
      timeSpentMs,
    };
    const updatedHistory = [...quizHistory, newHistoryItem];
    setQuizHistory(updatedHistory);

    let nextTier: AdaptiveTier = adaptiveTier;
    let tierChange: 'up' | 'down' | null = null;

    if (isCorrect) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setMaxStreak((prev) => Math.max(prev, nextStreak));
      setConsecutiveWrong(0);

      // Calculate score with streak multiplier + Double XP in Time Attack + Adaptive Tier 3 Bonus!
      const multiplier = nextStreak >= 5 ? 3 : nextStreak >= 3 ? 2 : 1;
      const basePoints = quizDifficulty === 'kelas5_6' ? 20 : quizDifficulty === 'kelas3_4' ? 15 : 10;
      const adaptiveBonus = isAdaptiveMode && adaptiveTier === 3 ? 5 : 0;
      const xpMultiplier = isTimeAttack ? 2 : 1; // 2x XP in Time Attack
      setScore((prev) => prev + (basePoints + adaptiveBonus) * multiplier * xpMultiplier);

      if (isAdaptiveMode) {
        if (adaptiveTier === 1 && nextStreak >= 2) {
          nextTier = 2;
          tierChange = 'up';
        } else if (adaptiveTier === 2 && nextStreak >= 3) {
          nextTier = 3;
          tierChange = 'up';
        }
      }
    } else {
      setStreak(0);
      const nextWrong = consecutiveWrong + 1;
      setConsecutiveWrong(nextWrong);

      if (isAdaptiveMode) {
        if (adaptiveTier === 3) {
          nextTier = 2;
          tierChange = 'down';
          setConsecutiveWrong(0);
        } else if (adaptiveTier === 2 && nextWrong >= 2) {
          nextTier = 1;
          tierChange = 'down';
          setConsecutiveWrong(0);
        }
      }
    }

    setAdaptiveTier(nextTier);
    setAdaptiveChange(tierChange);

    // Dynamically regenerate the upcoming question at the updated AdaptiveTier
    if (isAdaptiveMode && currentIndex + 1 < questions.length) {
      const nextIdx = currentIndex + 1;
      const adaptedNextQ = generateAdaptiveQuestion(
        quizDifficulty,
        quizOperation,
        nextIdx,
        nextTier
      );
      setQuestions((prev) => {
        const copy = [...prev];
        copy[nextIdx] = adaptedNextQ;
        return copy;
      });
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Quiz Finished! Calculate summary
      finishQuiz();
    }
  };

  const finishQuiz = (historyOverride?: QuizHistoryItem[]) => {
    const activeHistory = historyOverride || quizHistory;
    const totalQ = isTimeAttack ? activeHistory.length : questions.length;
    const correctCount = activeHistory.filter((h) => h.isCorrect).length;

    let stars: 1 | 2 | 3 = 1;
    if (isTimeAttack) {
      // Time Attack stars based on speed & accuracy in 60s
      if (correctCount >= 10) stars = 3;
      else if (correctCount >= 5) stars = 2;
      else stars = 1;
    } else {
      const percentage = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;
      if (percentage >= 90) stars = 3;
      else if (percentage >= 60) stars = 2;
    }

    const timeSeconds = Math.max(1, Math.round((Date.now() - quizStartTime) / 1000));

    const resultData: QuizResult = {
      score,
      correctCount,
      totalQuestions: Math.max(1, totalQ),
      stars,
      maxStreak,
      timeSeconds: isTimeAttack ? 60 : timeSeconds,
      difficulty: quizDifficulty,
      operation: quizOperation,
      isTimeAttack,
      history: activeHistory,
      newlyUnlockedBadges: [],
    };

    // Record stats and unlock badges
    const { updatedStats, newBadges } = recordQuizCompletion(
      stats,
      resultData,
      stats.selectedMascot
    );
    resultData.newlyUnlockedBadges = newBadges;

    // If played from an adventure stage, record stage progress!
    if (activeAdventureStageId) {
      const currentAdventureProgress = { ...(updatedStats.adventureProgress || {}) };
      currentAdventureProgress[activeAdventureStageId] = Math.max(
        currentAdventureProgress[activeAdventureStageId] || 0,
        stars
      );
      updatedStats.adventureProgress = currentAdventureProgress;
      savePlayerStats(updatedStats);

      if (stars >= 1) {
        setJustCompletedStageId(activeAdventureStageId);
        setJustCompletedStars(stars);
      }
    }

    setStats(updatedStats);
    setFinalResult(resultData);
    setGameState('RESULT');
  };

  const handleTimeUp = () => {
    finishQuiz(quizHistory);
  };

  const handlePlayAgain = () => {
    handleStartQuiz(
      quizDifficulty,
      quizOperation,
      questions.length || 10,
      isTimeAttack,
      isAdaptiveMode
    );
  };

  const handleGoHome = () => {
    setActiveAdventureStageId(null);
    setGameState('SETUP');
    setActiveTab('kuis');
  };

  return (
    <div className="min-h-screen bg-slate-50 game-pattern-bg text-slate-800 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Top Navigation Bar with 3-Zone Contract */}
      <TopNav
        currentTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'kuis' && gameState === 'PLAYING') {
            // keep game in background or let them browse
          }
        }}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        totalStars={stats.totalStars}
        dailyQuest={stats.dailyQuest}
        onOpenDailyQuest={() => {
          setActiveTab('kuis');
          setGameState('SETUP');
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-4 py-3 md:py-6 pb-24 md:pb-8 flex flex-col print:p-0 print:max-w-none">
        {/* Sub-menu Asah Otak (Teka-Teki vs Tabel) with animated glider */}
        {(activeTab === 'teka_teki' || activeTab === 'tabel') && (
          <div className="flex justify-center mb-4 sm:mb-5 print:hidden">
            <div className="inline-flex p-1 sm:p-1.5 bg-white border border-slate-200/90 rounded-2xl shadow-xs gap-1 relative max-w-full overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setActiveTab('teka_teki');
                }}
                className={`relative min-h-[44px] px-3.5 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-fun font-bold transition-all flex items-center gap-1.5 cursor-pointer touch-manipulation active:scale-95 z-10 ${
                  activeTab === 'teka_teki'
                    ? 'text-white font-black'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {activeTab === 'teka_teki' && (
                  <motion.div
                    layoutId="asahOtakTabGlider"
                    className="absolute inset-0 bg-indigo-600 rounded-xl shadow-xs -z-10"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <Target className="w-4 h-4 shrink-0" strokeWidth={2.4} />
                <span>Teka-Teki Logika</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setActiveTab('tabel');
                }}
                className={`relative min-h-[44px] px-3.5 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-fun font-bold transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer touch-manipulation active:scale-95 z-10 ${
                  activeTab === 'tabel'
                    ? 'text-white font-black'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {activeTab === 'tabel' && (
                  <motion.div
                    layoutId="asahOtakTabGlider"
                    className="absolute inset-0 bg-indigo-600 rounded-xl shadow-xs -z-10"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <Table2 className="w-4 h-4 shrink-0" strokeWidth={2.4} />
                <span>Tabel Perkalian 1-10</span>
              </button>
            </div>
          </div>
        )}

        {/* Sub-menu Prestasi, Skor & Maskot with animated glider */}
        {(activeTab === 'lencana' || activeTab === 'skor' || activeTab === 'karakter') && (
          <div className="flex justify-center mb-4 sm:mb-5 print:hidden">
            <div className="inline-flex p-1 sm:p-1.5 bg-white border border-slate-200/90 rounded-2xl shadow-xs gap-1 relative max-w-full overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setActiveTab('lencana');
                }}
                className={`relative min-h-[44px] px-2.5 sm:px-4 md:px-5 py-2 rounded-xl text-xs sm:text-sm font-fun font-bold transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer touch-manipulation active:scale-95 z-10 ${
                  activeTab === 'lencana'
                    ? 'text-white font-black'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {activeTab === 'lencana' && (
                  <motion.div
                    layoutId="prestasiTabGlider"
                    className="absolute inset-0 bg-indigo-600 rounded-xl shadow-xs -z-10"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <Trophy className="w-4 h-4 shrink-0" strokeWidth={2.4} />
                <span>Lencana</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setActiveTab('skor');
                }}
                className={`relative min-h-[44px] px-2.5 sm:px-4 md:px-5 py-2 rounded-xl text-xs sm:text-sm font-fun font-bold transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer touch-manipulation active:scale-95 z-10 ${
                  activeTab === 'skor'
                    ? 'text-white font-black'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {activeTab === 'skor' && (
                  <motion.div
                    layoutId="prestasiTabGlider"
                    className="absolute inset-0 bg-indigo-600 rounded-xl shadow-xs -z-10"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <Medal className="w-4 h-4 shrink-0" strokeWidth={2.4} />
                <span>Papan Skor</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setActiveTab('karakter');
                }}
                className={`relative min-h-[44px] px-2.5 sm:px-4 md:px-5 py-2 rounded-xl text-xs sm:text-sm font-fun font-bold transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer touch-manipulation active:scale-95 z-10 ${
                  activeTab === 'karakter'
                    ? 'text-white font-black'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {activeTab === 'karakter' && (
                  <motion.div
                    layoutId="prestasiTabGlider"
                    className="absolute inset-0 bg-indigo-600 rounded-xl shadow-xs -z-10"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <Smile className="w-4 h-4 shrink-0" strokeWidth={2.4} />
                <span>Pilih Maskot</span>
              </button>
            </div>
          </div>
        )}

        {/* Smooth framer-motion Animated Tab & Sub-Menu Content Transition */}
        <Suspense fallback={<TabLoadingFallback />}>
          <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}_${activeTab === 'kuis' ? gameState : ''}_${activeBossStageId || ''}`}
            initial={
              activeTab === 'peta' && !activeBossStageId
                ? { opacity: 0, scale: 0.88, filter: 'blur(8px)', y: 10 }
                : { opacity: 0, y: 16 }
            }
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={
              activeTab === 'peta' && !activeBossStageId
                ? { opacity: 0, scale: 1.05, filter: 'blur(6px)' }
                : { opacity: 0, y: -12 }
            }
            transition={
              activeTab === 'peta' && !activeBossStageId
                ? { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
                : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
            }
            className="w-full flex-1 flex flex-col"
          >
            {/* TAB 1: Kuis Ceria */}
            {activeTab === 'kuis' && (
              <>
                {gameState === 'SETUP' && (
                  <QuizSetup
                    mascotId={stats.selectedMascot}
                    onStartQuiz={(diff, op, cnt, isTA, isAdapt) => {
                      setActiveAdventureStageId(null);
                      handleStartQuiz(diff, op, cnt, isTA, isAdapt);
                    }}
                    onOpenCharacterSelect={() => setActiveTab('karakter')}
                    dailyQuest={stats.dailyQuest}
                    onClaimDailyQuest={handleClaimDailyQuest}
                    equippedAccessories={stats.equippedAccessories}
                  />
                )}

                {gameState === 'PLAYING' && questions[currentIndex] && (
                  <div className="flex flex-col">
                    <div className="flex items-center justify-between mb-2 px-1">
                      <button
                        onClick={() => {
                          sound.playPop();
                          setGameState('SETUP');
                          if (activeAdventureStageId) {
                            setActiveTab('peta');
                          }
                        }}
                        className="min-h-[44px] flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
                      >
                        <span>←</span>
                        <span>{activeAdventureStageId ? 'Kembali ke Peta Petualangan' : 'Kembali ke Pilihan Kelas'}</span>
                      </button>
                      <span className="text-xs font-semibold text-slate-400">
                        {activeAdventureStageId
                          ? 'Tantangan Pos Petualangan'
                          : quizDifficulty === 'kelas1_2'
                          ? 'SD Kelas 1 - 2'
                          : quizDifficulty === 'kelas3_4'
                          ? 'SD Kelas 3 - 4'
                          : 'SD Kelas 5 - 6'}
                      </span>
                    </div>

                    <QuizCard
                      question={questions[currentIndex]}
                      currentIndex={currentIndex}
                      totalQuestions={questions.length}
                      score={score}
                      streak={streak}
                      mascotId={stats.selectedMascot}
                      isTimeAttack={isTimeAttack}
                      isAdaptiveMode={isAdaptiveMode}
                      adaptiveTier={adaptiveTier}
                      adaptiveChange={adaptiveChange}
                      onAnswerSubmit={handleAnswerSubmit}
                      onNextQuestion={handleNextQuestion}
                      onTimeUp={handleTimeUp}
                      isLastQuestion={currentIndex === questions.length - 1}
                      equippedAccessories={stats.equippedAccessories}
                    />
                  </div>
                )}

                {gameState === 'RESULT' && finalResult && (
                  <ResultModal
                    result={finalResult}
                    mascotId={stats.selectedMascot}
                    onPlayAgain={handlePlayAgain}
                    onGoHome={handleGoHome}
                    onGoAdventureMap={() => {
                      setActiveAdventureStageId(null);
                      setGameState('SETUP');
                      setActiveTab('peta');
                    }}
                    dailyQuest={stats.dailyQuest}
                    onClaimDailyQuest={handleClaimDailyQuest}
                    equippedAccessories={stats.equippedAccessories}
                    adventureStageId={activeAdventureStageId}
                  />
                )}
              </>
            )}

            {/* FITUR 1: Peta Petualangan Pulau Angka & Boss Battle */}
            {activeTab === 'peta' && (
              activeBossStageId ? (
                <BossBattle
                  stageId={activeBossStageId}
                  stats={stats}
                  onVictory={(updatedStats) => {
                    setStats(updatedStats);
                    setJustCompletedStageId(activeBossStageId);
                    setJustCompletedStars(3);
                  }}
                  onExit={() => {
                    setActiveBossStageId(null);
                    setActiveAdventureStageId(null);
                  }}
                  onViewBadges={() => {
                    setActiveBossStageId(null);
                    setActiveAdventureStageId(null);
                    setActiveTab('lencana');
                  }}
                />
              ) : (
                <AdventureMap
                  stats={stats}
                  onLaunchStage={handleLaunchStage}
                  justCompletedStageId={justCompletedStageId}
                  justCompletedStars={justCompletedStars}
                  onClearCompleted={() => {
                    setJustCompletedStageId(null);
                    setJustCompletedStars(0);
                  }}
                />
              )
            )}

            {/* FITUR 2: Toko Kostum / Aksesoris Maskot */}
            {activeTab === 'toko' && (
              <MascotWardrobe
                stats={stats}
                onUpdateStats={(newStats) => setStats(newStats)}
              />
            )}

            {/* Teka-Teki Logika & Timbangan Angka */}
            {activeTab === 'teka_teki' && (
              <MathPuzzles onRewardStar={handleRewardPuzzleStar} />
            )}

            {/* Tabel Perkalian Interaktif 1-10 */}
            {activeTab === 'tabel' && (
              <MultiplicationTable />
            )}

            {/* TAB: Lencana Prestasi */}
            {activeTab === 'lencana' && <BadgesGallery stats={stats} />}

            {/* TAB: Papan Skor */}
            {activeTab === 'skor' && (
              <ScoreBoard stats={stats} onUpdateStats={(s) => setStats(s)} />
            )}

            {/* TAB: Pilih Maskot */}
            {activeTab === 'karakter' && (
              <CharacterSelect
                selectedMascot={stats.selectedMascot}
                onSelectMascot={handleSelectMascot}
                equippedAccessories={stats.equippedAccessories}
                ownedMascotIds={stats.ownedMascotIds}
                onGoToShop={() => {
                  sound.playPop();
                  setActiveTab('toko');
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
        </Suspense>
      </main>

      {/* Clean, Non-Slop Footer (Hidden on mobile when bottom bar is present) */}
      <footer className="hidden md:block w-full border-t border-slate-200/80 bg-white/70 py-4 mt-auto print:hidden">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p className="font-semibold text-slate-700">
            Petualangan Matematika Cilik · Game Edukasi Interaktif SD
          </p>
          <div className="flex items-center gap-3">
            <span>Kelas 1 - 6 SD</span>
            <span aria-hidden="true">·</span>
            <span>Bebas Gangguan Iklan</span>
            <span aria-hidden="true">·</span>
            <span>Audio & Karakter Ceria</span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar for One-Handed Thumb Ergonomics */}
      <BottomTabBar
        currentTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'kuis' && gameState === 'PLAYING') {
            // Keep active playing state
          }
        }}
      />
    </div>
  );
}
