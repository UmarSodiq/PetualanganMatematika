/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Table2, Trophy, Medal, Smile, Shirt, GraduationCap } from 'lucide-react';
import {
  ActiveAssignmentSession,
  AdaptiveTier,
  DifficultyLevel,
  GradeChoice,
  KurikulumElement,
  MathOperation,
  MascotId,
  PlayerStats,
  Question,
  QuizHistoryItem,
  QuizResult,
  TeacherAssignment,
} from './types/game';
import { generateAdaptiveQuestion, generateQuizSet } from './utils/mathGenerator';
import { convertCustomQuestionsToQuiz } from './utils/customQuestionAdapter';
import { getInitialStats, recordQuizCompletion, savePlayerStats, claimDailyQuestReward, recordLessonCompletion } from './utils/storage';
import { sound } from './utils/sound';
import { TopNav, AppNavTab } from './components/TopNav';
import { BottomTabBar } from './components/BottomTabBar';
import { QuizSetup } from './components/QuizSetup';
import { isBossStage } from './utils/bossBattleData';

const LearningCenter = lazy(() => import('./components/LearningCenter').then((m) => ({ default: m.LearningCenter })));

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
const TeacherDashboard = lazy(() => import('./components/TeacherDashboard').then((m) => ({ default: m.TeacherDashboard })));
const StudentAssignmentGate = lazy(() => import('./components/StudentAssignmentGate').then((m) => ({ default: m.StudentAssignmentGate })));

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

  // Navigation tab (default to Ruang Belajar)
  const [activeTab, setActiveTab] = useState<AppNavTab>('belajar');
  const [pendingLessonTarget, setPendingLessonTarget] = useState<{
    grade: GradeChoice;
    element?: KurikulumElement;
  } | null>(null);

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

  // Teacher Assignment (?tugas=CODE) & Submission State
  const [pendingAssignmentCode, setPendingAssignmentCode] = useState<string | null>(null);
  const [loadedAssignment, setLoadedAssignment] = useState<TeacherAssignment | null>(null);
  const [assignmentLoading, setAssignmentLoading] = useState<boolean>(false);
  const [assignmentLoadError, setAssignmentLoadError] = useState<string | null>(null);
  const [activeAssignmentSession, setActiveAssignmentSession] = useState<ActiveAssignmentSession | null>(null);
  const [assignmentSubmitState, setAssignmentSubmitState] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');

  useEffect(() => {
    setSoundEnabled(sound.isEnabled());

    // Detect ?tugas=CODE or ?guru=1 from URL
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const tugasCode = params.get('tugas')?.trim().toUpperCase();
      const guruFlag = params.get('guru');

      if (tugasCode) {
        setPendingAssignmentCode(tugasCode);
        setAssignmentLoading(true);
        setAssignmentLoadError(null);
        fetch(`/api/assignments?code=${encodeURIComponent(tugasCode)}`)
          .then(async (res) => {
            const data = await res.json();
            if (!res.ok) {
              throw new Error(data.message || 'Kode tugas tidak ditemukan.');
            }
            setLoadedAssignment(data.assignment);
          })
          .catch((err) => {
            setAssignmentLoadError(err instanceof Error ? err.message : 'Gagal memuat tugas.');
          })
          .finally(() => {
            setAssignmentLoading(false);
          });
      } else if (guruFlag === '1' || guruFlag === 'true') {
        setActiveTab('guru');
      }
    }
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
      const basePoints =
        quizDifficulty === 'kelas5' || quizDifficulty === 'kelas6' || quizDifficulty === 'kelas5_6'
          ? 20
          : quizDifficulty === 'kelas3' || quizDifficulty === 'kelas4' || quizDifficulty === 'kelas3_4'
          ? 15
          : 10;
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

    if (activeAssignmentSession) {
      submitAssignmentResult(activeAssignmentSession, resultData);
    }
  };

  const submitAssignmentResult = async (
    session: ActiveAssignmentSession,
    resultData: QuizResult
  ) => {
    setAssignmentSubmitState('submitting');
    try {
      const wrongQuestions = resultData.history
        .filter((h) => !h.isCorrect)
        .map((h) => h.question.text);
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assignmentCode: session.assignment.code,
          studentName: session.studentName,
          studentClass: session.studentClass,
          score: resultData.score,
          correctCount: resultData.correctCount,
          totalQuestions: resultData.totalQuestions,
          stars: resultData.stars,
          timeSeconds: resultData.timeSeconds,
          wrongQuestions,
        }),
      });
      if (!res.ok) throw new Error('Submit failed');
      setAssignmentSubmitState('submitted');
    } catch {
      setAssignmentSubmitState('error');
    }
  };

  const buildAssignmentQuestions = (assignment: TeacherAssignment): Question[] => {
    const customList = assignment.customQuestions || [];
    const customQs = convertCustomQuestionsToQuiz(customList, assignment.teacherName);
    const remainingCount = Math.max(0, assignment.questionCount - customQs.length);
    const autoQs =
      remainingCount > 0
        ? generateQuizSet(assignment.difficulty, assignment.operation, remainingCount, 2)
        : [];
    return [...customQs, ...autoQs];
  };

  const handleStartStudentAssignment = (studentName: string, studentClass: string) => {
    if (!loadedAssignment) return;
    const updatedStats: PlayerStats = { ...stats, playerName: studentName };
    setStats(updatedStats);
    savePlayerStats(updatedStats);

    setActiveAssignmentSession({
      assignment: loadedAssignment,
      studentName,
      studentClass,
    });
    setAssignmentSubmitState('idle');
    setPendingAssignmentCode(null);
    setActiveAdventureStageId(null);

    const assignmentQuestions = buildAssignmentQuestions(loadedAssignment);
    setQuestions(assignmentQuestions);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setQuizHistory([]);
    setQuizDifficulty(loadedAssignment.difficulty);
    setQuizOperation(loadedAssignment.operation);
    setIsTimeAttack(
      (loadedAssignment.customQuestions?.length || 0) > 0 ? false : loadedAssignment.isTimeAttack
    );
    setIsAdaptiveMode(false);
    setAdaptiveTier(2);
    setConsecutiveWrong(0);
    setAdaptiveChange(null);
    setQuizStartTime(Date.now());
    setGameState('PLAYING');
    setActiveTab('kuis');
  };

  const handleCancelPendingAssignment = () => {
    setPendingAssignmentCode(null);
    setLoadedAssignment(null);
    setAssignmentLoadError(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('tugas');
      window.history.replaceState({}, '', url.pathname + url.search);
    }
  };

  const handleRetryWrongQuestions = () => {
    if (!finalResult) return;
    const wrongItems = finalResult.history
      .filter((h) => !h.isCorrect)
      .map((h, idx) => ({
        ...h.question,
        id: `retry_${Date.now()}_${idx}`,
      }));
    if (wrongItems.length === 0) return;

    setActiveAssignmentSession(null);
    setQuestions(wrongItems);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setQuizHistory([]);
    setIsTimeAttack(false);
    setIsAdaptiveMode(false);
    setAdaptiveChange(null);
    setQuizStartTime(Date.now());
    setGameState('PLAYING');
    setActiveTab('kuis');
  };

  const handlePracticeTopic = (operation: MathOperation) => {
    setActiveAssignmentSession(null);
    setActiveAdventureStageId(null);
    const diff: DifficultyLevel =
      (operation === 'kali' || operation === 'bagi') &&
      (quizDifficulty === 'kelas1' || quizDifficulty === 'kelas2' || quizDifficulty === 'kelas1_2')
        ? 'kelas3'
        : quizDifficulty;
    handleStartQuiz(diff, operation, 10, false, true);
  };

  const handleOpenLessonFromQuizSetup = (grade: GradeChoice, op: MathOperation) => {
    const validElements: KurikulumElement[] = ['bilangan', 'aljabar', 'pengukuran', 'geometri', 'data_peluang'];
    const matchedElem = validElements.find((e) => e === op);
    setPendingLessonTarget({ grade, element: matchedElem });
    setActiveTab('belajar');
  };

  const handleCompleteLesson = (lessonId: string) => {
    const { updatedStats, isFirstCompletion, rewardStars } = recordLessonCompletion(stats, lessonId);
    if (isFirstCompletion) {
      sound.playTriumph();
      setStats(updatedStats);
    }
    return { isFirstCompletion, rewardStars };
  };

  const handleTimeUp = () => {
    finishQuiz(quizHistory);
  };

  const handlePlayAgain = () => {
    setAssignmentSubmitState('idle');
    if (activeAssignmentSession) {
      const assignmentQs = buildAssignmentQuestions(activeAssignmentSession.assignment);
      setQuestions(assignmentQs);
      setCurrentIndex(0);
      setScore(0);
      setStreak(0);
      setMaxStreak(0);
      setQuizHistory([]);
      setIsTimeAttack(
        (activeAssignmentSession.assignment.customQuestions?.length || 0) > 0
          ? false
          : activeAssignmentSession.assignment.isTimeAttack
      );
      setIsAdaptiveMode(false);
      setAdaptiveTier(2);
      setConsecutiveWrong(0);
      setAdaptiveChange(null);
      setQuizStartTime(Date.now());
      setGameState('PLAYING');
      setActiveTab('kuis');
      return;
    }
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
    setActiveAssignmentSession(null);
    setAssignmentSubmitState('idle');
    setGameState('SETUP');
    setActiveTab('kuis');
    if (typeof window !== 'undefined' && window.location.search.includes('tugas=')) {
      const url = new URL(window.location.href);
      url.searchParams.delete('tugas');
      window.history.replaceState({}, '', url.pathname + url.search);
    }
  };

  const isFocusMode =
    Boolean(pendingAssignmentCode) ||
    (activeTab === 'kuis' && gameState === 'PLAYING') ||
    (activeTab === 'peta' && Boolean(activeBossStageId));

  const isProfilTab =
    activeTab === 'karakter' ||
    activeTab === 'toko' ||
    activeTab === 'lencana' ||
    activeTab === 'skor';

  return (
    <div
      className={`min-h-screen text-slate-800 flex flex-col font-sans selection:bg-sky-100 selection:text-sky-900 ${
        isFocusMode ? 'bg-[#F7F9FC]' : 'bg-[#F7F9FC] game-pattern-bg'
      }`}
    >
      {/* Top Navigation Bar (Hidden during Quiz & Boss Focus Mode) */}
      {!isFocusMode && (
        <TopNav
          currentTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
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
      )}

      {/* Main Content Area */}
      <main
        className={`flex-1 w-full mx-auto px-3 sm:px-4 flex flex-col print:p-0 print:max-w-none ${
          isFocusMode
            ? 'max-w-4xl py-4 sm:py-6 justify-center'
            : 'max-w-5xl py-3 md:py-5 pb-24 md:pb-8'
        }`}
      >
        {/* Sub-menu Latihan (Teka-Teki vs Tabel) */}
        {!isFocusMode && (activeTab === 'teka_teki' || activeTab === 'tabel') && (
          <div className="flex justify-center mb-4">
            <div className="inline-flex p-1.5 bg-white border-2 border-slate-200 rounded-2xl gap-1.5 relative max-w-full overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setActiveTab('teka_teki');
                }}
                className={`relative min-h-[42px] px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-fun font-extrabold transition-all flex items-center gap-1.5 cursor-pointer z-10 ${
                  activeTab === 'teka_teki' ? 'text-white' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {activeTab === 'teka_teki' && (
                  <motion.div
                    layoutId="asahOtakTabGlider"
                    className="absolute inset-0 bg-violet-600 rounded-xl -z-10"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <Target className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                <span>Teka-Teki</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setActiveTab('tabel');
                }}
                className={`relative min-h-[42px] px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-fun font-extrabold transition-all flex items-center gap-1.5 cursor-pointer z-10 ${
                  activeTab === 'tabel' ? 'text-white' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {activeTab === 'tabel' && (
                  <motion.div
                    layoutId="asahOtakTabGlider"
                    className="absolute inset-0 bg-violet-600 rounded-xl -z-10"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <Table2 className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                <span>Tabel 1–10</span>
              </button>
            </div>
          </div>
        )}

        {/* Sub-menu Profilku (Maskot, Toko, Lencana, Skor) */}
        {!isFocusMode && isProfilTab && (
          <div className="flex justify-center mb-4 print:hidden">
            <div className="inline-flex p-1.5 bg-white border-2 border-slate-200 rounded-2xl gap-1 relative max-w-full overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'karakter', label: 'Maskot', Icon: Smile },
                  { id: 'toko', label: 'Toko', Icon: Shirt },
                  { id: 'lencana', label: 'Lencana', Icon: Trophy },
                  { id: 'skor', label: 'Skor', Icon: Medal },
                ] as const
              ).map(({ id, label, Icon }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setActiveTab(id);
                    }}
                    className={`relative min-h-[42px] px-3 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-fun font-extrabold transition-all flex items-center gap-1.5 cursor-pointer z-10 shrink-0 ${
                      isActive ? 'text-white' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="profilTabGlider"
                        className="absolute inset-0 bg-amber-500 rounded-xl -z-10"
                        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      />
                    )}
                    <Icon className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                    <span>{label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setActiveTab('guru');
                }}
                className="min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm font-fun font-extrabold text-[#1CB0F6] hover:bg-sky-50 flex items-center gap-1.5 cursor-pointer shrink-0 border-l border-slate-200 ml-0.5 pl-3"
                title="Buka Mode Guru (Buat Tugas & Pantau Nilai)"
              >
                <GraduationCap className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                <span className="hidden sm:inline">Guru</span>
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
            {/* Student Assignment Entry Gate (?tugas=CODE) */}
            {pendingAssignmentCode ? (
              <StudentAssignmentGate
                assignmentCode={pendingAssignmentCode}
                assignment={loadedAssignment}
                loading={assignmentLoading}
                error={assignmentLoadError}
                defaultStudentName={stats.playerName}
                onStartAssignment={handleStartStudentAssignment}
                onCancel={handleCancelPendingAssignment}
              />
            ) : (
            <>
            {/* TAB 0: Ruang Belajar Kurikulum Merdeka (Kelas 1 - 6) */}
            {activeTab === 'belajar' && (
              <LearningCenter
                stats={stats}
                initialTarget={pendingLessonTarget}
                onConsumeInitialTarget={() => setPendingLessonTarget(null)}
                onCompleteLesson={handleCompleteLesson}
                onStartQuizForLesson={(grade, op) => {
                  setActiveAdventureStageId(null);
                  handleStartQuiz(grade, op, 10, false, true);
                }}
                onOpenCharacterSelect={() => setActiveTab('karakter')}
              />
            )}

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
                    onOpenLesson={handleOpenLessonFromQuizSetup}
                    onOpenCharacterSelect={() => setActiveTab('karakter')}
                    dailyQuest={stats.dailyQuest}
                    onClaimDailyQuest={handleClaimDailyQuest}
                    equippedAccessories={stats.equippedAccessories}
                  />
                )}

                {gameState === 'PLAYING' && questions[currentIndex] && (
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
                    onExitQuiz={() => {
                      setGameState('SETUP');
                      if (activeAdventureStageId) {
                        setActiveTab('peta');
                      }
                    }}
                    isLastQuestion={currentIndex === questions.length - 1}
                    equippedAccessories={stats.equippedAccessories}
                  />
                )}

                {gameState === 'RESULT' && finalResult && (
                  <ResultModal
                    result={finalResult}
                    mascotId={stats.selectedMascot}
                    onPlayAgain={handlePlayAgain}
                    onRetryWrongQuestions={handleRetryWrongQuestions}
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
                    assignmentTitle={activeAssignmentSession?.assignment.title}
                    assignmentSubmitState={assignmentSubmitState}
                    onRetrySubmitAssignment={
                      activeAssignmentSession && finalResult
                        ? () => submitAssignmentResult(activeAssignmentSession, finalResult)
                        : undefined
                    }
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
              <ScoreBoard
                stats={stats}
                onUpdateStats={(s) => setStats(s)}
                onPracticeTopic={handlePracticeTopic}
              />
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

            {/* MODE GURU: Buat Tugas & Pantau Nilai Siswa */}
            {activeTab === 'guru' && (
              <TeacherDashboard
                onBackToStudentMode={() => {
                  setActiveTab('kuis');
                  setGameState('SETUP');
                }}
              />
            )}
            </>
            )}
          </motion.div>
        </AnimatePresence>
        </Suspense>
      </main>

      {/* Minimal Footer with Subtle Teacher Mode Access */}
      {!isFocusMode && (
        <footer className="hidden md:block w-full border-t border-slate-200/80 bg-white/70 py-3.5 mt-auto print:hidden">
          <div className="max-w-5xl mx-auto px-4 flex items-center justify-between gap-2 text-xs text-slate-500">
            <p className="font-fun font-bold text-slate-700">
              Petualangan Matematika Cilik · Kelas 1 – 6 SD
            </p>
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                setActiveTab('guru');
              }}
              className="inline-flex items-center gap-1.5 font-fun font-extrabold text-[#1CB0F6] hover:text-[#0284C7] transition-colors cursor-pointer"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Mode Guru (Buat Tugas &amp; Pantau Nilai)</span>
            </button>
          </div>
        </footer>
      )}

      {/* Mobile Bottom Tab Bar (Hidden during Focus Mode) */}
      {!isFocusMode && (
        <BottomTabBar
          currentTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
          }}
        />
      )}
    </div>
  );
}
