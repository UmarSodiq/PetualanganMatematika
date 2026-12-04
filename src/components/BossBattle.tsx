import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Flame,
  Zap,
  Heart,
  Timer,
  Volume2,
  Edit3,
  ArrowLeft,
  RotateCcw,
  Trophy,
  Sparkles,
  Shield,
  HelpCircle,
  Award,
  Map,
  Gift,
  Check,
  Crown,
  Swords,
  ShieldAlert,
  MessageSquare,
  Lightbulb,
} from 'lucide-react';
import { BossQuestion, MascotAccessory, PlayerStats } from '../types/game';
import { BOSS_CONFIGS, generateBossQuestions } from '../utils/bossBattleData';
import { recordBossVictory, openBossMysteryChest, savePlayerStats } from '../utils/storage';
import { sound } from '../utils/sound';
import { Scratchpad } from './Scratchpad';
import { MascotCharacter } from './MascotCharacter';
import { AccessoryIconBadge } from './MascotWardrobe';

interface BossBattleProps {
  stageId: string;
  stats: PlayerStats;
  onVictory: (updatedStats: PlayerStats) => void;
  onExit: () => void;
  onViewBadges?: () => void;
}

function getBossVectorCrest(stageId: string) {
  switch (stageId) {
    case 'stage_1_5':
      return { Icon: ShieldAlert, color: 'text-emerald-300', bg: 'from-emerald-700 to-teal-900 border-emerald-400' };
    case 'stage_1_10':
      return { Icon: Crown, color: 'text-amber-300', bg: 'from-emerald-800 via-teal-900 to-amber-900 border-amber-400' };
    case 'stage_2_5':
      return { Icon: Flame, color: 'text-orange-300', bg: 'from-amber-700 to-orange-950 border-orange-400' };
    case 'stage_2_10':
      return { Icon: Shield, color: 'text-yellow-300', bg: 'from-orange-800 to-red-950 border-amber-400' };
    case 'stage_3_5':
      return { Icon: Zap, color: 'text-cyan-300', bg: 'from-blue-700 to-indigo-950 border-cyan-400' };
    case 'stage_3_10':
      return { Icon: Crown, color: 'text-yellow-300', bg: 'from-sky-700 via-blue-900 to-indigo-950 border-yellow-400' };
    case 'stage_4_5':
      return { Icon: Swords, color: 'text-rose-300', bg: 'from-purple-700 to-rose-950 border-rose-400' };
    case 'stage_4_10':
    default:
      return { Icon: Crown, color: 'text-purple-300', bg: 'from-purple-800 via-rose-900 to-slate-950 border-purple-400' };
  }
}

export const BossBattle: React.FC<BossBattleProps> = ({
  stageId,
  stats,
  onVictory,
  onExit,
  onViewBadges,
}) => {
  const config = BOSS_CONFIGS[stageId] || BOSS_CONFIGS['stage_1_5'];

  const [questions, setQuestions] = useState<BossQuestion[]>(() => generateBossQuestions(stageId, 10));
  const [currentIdx, setCurrentIdx] = useState<number>(0);

  // Health
  const [bossHp, setBossHp] = useState<number>(config.maxHp);
  const [playerHearts, setPlayerHearts] = useState<number>(3);

  // Timer
  const [timeLeft, setTimeLeft] = useState<number>(config.timeLimitPerQuestionSec);

  // Interactive feedback
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerChecking, setIsAnswerChecking] = useState<boolean>(false);
  const [bossHitAnimation, setBossHitAnimation] = useState<boolean>(false);
  const [playerHurtAnimation, setPlayerHurtAnimation] = useState<boolean>(false);
  const [bossQuote, setBossQuote] = useState<string>(config.introQuote);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [isScratchpadOpen, setIsScratchpadOpen] = useState<boolean>(false);

  // Game End States
  const [battleState, setBattleState] = useState<'PLAYING' | 'VICTORY' | 'DEFEAT'>('PLAYING');
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [earnedScore, setEarnedScore] = useState<number>(0);

  // Mystery Chest Loot Drop States
  const [chestOpened, setChestOpened] = useState<boolean>(false);
  const [chestReward, setChestReward] = useState<{
    rewardAccessory: MascotAccessory | null;
    bonusStars: number;
  } | null>(null);
  const [equippedChestItem, setEquippedChestItem] = useState<boolean>(false);
  const [currentStats, setCurrentStats] = useState<PlayerStats>(stats);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const handleTimeExpiredRef = useRef<() => void>(() => {});

  // Play boss alert on mount
  useEffect(() => {
    sound.playBossAlert();
  }, []);

  const currentQ = questions[currentIdx] || questions[0];

  // Handle time expired
  const handleTimeExpired = () => {
    if (isAnswerChecking || battleState !== 'PLAYING') return;
    setIsAnswerChecking(true);
    sound.playPlayerHurt();
    setPlayerHurtAnimation(true);
    setTimeout(() => setPlayerHurtAnimation(false), 600);

    setBossQuote('Hahaha! Waktumu habis! Pikirkan hitunganmu lebih cepat!');

    const nextHearts = playerHearts - 1;
    setPlayerHearts(nextHearts);

    if (nextHearts <= 0) {
      setTimeout(() => {
        setBattleState('DEFEAT');
        sound.playTimeUp();
      }, 700);
      return;
    }

    setTimeout(() => {
      moveToNextQuestion();
    }, 1200);
  };

  handleTimeExpiredRef.current = handleTimeExpired;

  // Countdown timer loop
  useEffect(() => {
    if (battleState !== 'PLAYING' || isAnswerChecking) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        if (prev <= 4) {
          sound.playBossTick();
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [battleState, isAnswerChecking, currentIdx]);

  // Trigger expiry cleanly outside state updater
  useEffect(() => {
    if (battleState === 'PLAYING' && !isAnswerChecking && timeLeft === 0) {
      handleTimeExpiredRef.current();
    }
  }, [timeLeft, battleState, isAnswerChecking]);

  const moveToNextQuestion = () => {
    setShowHint(false);
    setSelectedOption(null);
    setIsAnswerChecking(false);
    setTimeLeft(config.timeLimitPerQuestionSec);

    // If ran out of generated pool, generate more
    if (currentIdx + 1 >= questions.length) {
      const more = generateBossQuestions(stageId, 6);
      setQuestions((prev) => [...prev, ...more]);
    }
    setCurrentIdx((prev) => prev + 1);
  };

  // Answer handler
  const handleSelectOption = (option: number) => {
    if (isAnswerChecking || battleState !== 'PLAYING') return;

    setSelectedOption(option);
    setIsAnswerChecking(true);

    const isCorrect = option === currentQ.answer;

    if (isCorrect) {
      sound.playBossHit();
      setBossHitAnimation(true);
      setTimeout(() => setBossHitAnimation(false), 500);

      const nextHp = bossHp - 1;
      setBossHp(nextHp);
      setCorrectCount((prev) => prev + 1);
      setEarnedScore((prev) => prev + 50 + timeLeft * 5);

      const taunts = [
        'Aduh! Serangan hitunganmu telak!',
        'Ugh! Rumusmu menembus pertahananku!',
        'Keren sekali! Tapi aku belum menyerah!',
        'Hampir saja! Sambut serangan berikutnya!',
      ];
      setBossQuote(taunts[Math.floor(Math.random() * taunts.length)]);

      // Check for Boss Defeat
      if (nextHp <= 0) {
        setTimeout(() => {
          handleBossDefeated();
        }, 600);
        return;
      }

      setTimeout(() => {
        moveToNextQuestion();
      }, 900);
    } else {
      sound.playPlayerHurt();
      setPlayerHurtAnimation(true);
      setTimeout(() => setPlayerHurtAnimation(false), 600);

      const nextHearts = playerHearts - 1;
      setPlayerHearts(nextHearts);
      setBossQuote(`Salah! Hasil yang benar adalah ${currentQ.answer}! Pertahananku tak terkalahkan!`);

      if (nextHearts <= 0) {
        setTimeout(() => {
          setBattleState('DEFEAT');
          sound.playTimeUp();
        }, 800);
        return;
      }

      setTimeout(() => {
        moveToNextQuestion();
      }, 1400);
    }
  };

  // Victory celebration
  const handleBossDefeated = () => {
    setBattleState('VICTORY');
    sound.playTriumph();

    // Multiple confetti bursts
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 100,
        origin: { y: 0.4 },
      });
    }, 400);

    const totalScore = Math.max(300, earnedScore + 200);
    const { updatedStats } = recordBossVictory(
      stats,
      stageId,
      config.badgeId,
      totalScore,
      correctCount + 1
    );

    setCurrentStats(updatedStats);
    onVictory(updatedStats);
  };

  const handleOpenChest = () => {
    sound.playChestOpen();
    confetti({
      particleCount: 90,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#F59E0B', '#FCD34D', '#10B981', '#6366F1', '#EC4899'],
    });
    const result = openBossMysteryChest(currentStats);
    setChestReward(result);
    setChestOpened(true);
    setCurrentStats(result.updatedStats);
    onVictory(result.updatedStats);
  };

  const handleEquipChestAccessory = (acc: MascotAccessory) => {
    sound.playTriumph();
    const updated: PlayerStats = {
      ...currentStats,
      equippedAccessories: {
        ...(currentStats.equippedAccessories || {}),
        [acc.category]: acc.id,
      },
    };
    setCurrentStats(updated);
    savePlayerStats(updated);
    onVictory(updated);
    setEquippedChestItem(true);
  };

  const handleRestartBattle = () => {
    sound.playPop();
    sound.playBossAlert();
    setBossHp(config.maxHp);
    setPlayerHearts(3);
    setTimeLeft(config.timeLimitPerQuestionSec);
    setQuestions(generateBossQuestions(stageId, 10));
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswerChecking(false);
    setShowHint(false);
    setEarnedScore(0);
    setCorrectCount(0);
    setBossQuote(config.introQuote);
    setBattleState('PLAYING');
  };

  // Percentage calculations
  const bossHpPercent = Math.max(0, Math.round((bossHp / config.maxHp) * 100));
  const timePercent = Math.round((timeLeft / config.timeLimitPerQuestionSec) * 100);

  return (
    <div className="w-full max-w-4xl mx-auto my-2 p-3 sm:p-5 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 rounded-3xl border-3 border-amber-500/80 shadow-2xl text-white relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header / Retreat button & Tools */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800/80 relative z-10">
        <button
          type="button"
          onClick={() => {
            sound.playPop();
            onExit();
          }}
          className="min-h-[44px] px-3.5 py-2 bg-slate-800/80 hover:bg-slate-700 active:bg-slate-600 text-slate-300 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border border-slate-700 touch-manipulation active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kabur ke Peta</span>
        </button>

        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/20 border border-amber-500/40 rounded-full text-amber-300 text-[11px] sm:text-xs font-black truncate">
          <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse shrink-0" />
          <span className="truncate">BOSS BATTLE: {config.islandName}</span>
        </div>

        <button
          type="button"
          onClick={() => {
            sound.playPop();
            setIsScratchpadOpen(true);
          }}
          className="min-h-[44px] px-3.5 py-2 bg-indigo-900/60 hover:bg-indigo-800 text-indigo-200 border border-indigo-700/60 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 touch-manipulation active:scale-95 cursor-pointer"
          title="Buka Papan Coret-Coret"
        >
          <Edit3 className="w-4 h-4 text-indigo-300" />
          <span className="hidden sm:inline">Coretan</span>
        </button>
      </div>

      {/* Arena Stage Area */}
      <div className="mt-4 relative z-10">
        {/* Boss Display Box */}
        <div className={`p-4 sm:p-5 rounded-2xl bg-gradient-to-b ${config.bgGradient} border-2 ${config.borderColor} shadow-lg transition-transform ${bossHitAnimation ? 'scale-95 ring-4 ring-rose-500/80' : ''}`}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Boss Avatar & Name */}
            <div className="flex items-center gap-3.5">
              {(() => {
                const crest = getBossVectorCrest(stageId);
                const CrestIcon = crest.Icon;
                return (
                  <div className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br ${crest.bg} border-2 flex items-center justify-center shadow-lg shrink-0 ${bossHitAnimation ? 'animate-bounce ring-4 ring-rose-400' : 'animate-float'}`}>
                    <CrestIcon className={`w-11 h-11 sm:w-13 sm:h-13 ${crest.color} drop-shadow-md`} strokeWidth={2.4} />
                    {bossHitAnimation && (
                      <div className="absolute inset-0 bg-rose-500/40 rounded-2xl flex items-center justify-center font-fun text-xl font-black text-white animate-ping">
                        -1 HP
                      </div>
                    )}
                  </div>
                );
              })()}

              <div>
                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-rose-500/30 text-rose-300 rounded-md text-[11px] font-bold uppercase tracking-wider mb-1 border border-rose-500/40">
                  <Shield className="w-3 h-3" />
                  <span>{config.bossTitle}</span>
                </div>
                <h3 className="font-fun text-xl sm:text-2xl font-black text-white leading-tight drop-shadow-md">
                  {config.bossName}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5 line-clamp-1">
                  {config.bossSubtitle}
                </p>
              </div>
            </div>

            {/* Boss HP Bar */}
            <div className="w-full sm:w-60 bg-black/50 p-3 rounded-xl border border-white/10 shrink-0">
              <div className="flex items-center justify-between mb-1.5 text-xs font-bold">
                <span className="text-rose-400 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" />
                  <span>Darah Bos (HP)</span>
                </span>
                <span className="font-fun text-sm font-black text-amber-300 tabular-nums">
                  {bossHp} / {config.maxHp}
                </span>
              </div>
              <div className="w-full h-3.5 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 via-rose-500 to-red-600 rounded-full transition-all duration-300 shadow-sm"
                  style={{ width: `${bossHpPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Boss Dialogue Bubble */}
          <div className="mt-3.5 pt-3 border-t border-white/10 flex items-start gap-2.5">
            <MessageSquare className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-amber-200 italic font-medium leading-snug">
              "{bossQuote}"
            </p>
          </div>
        </div>

        {/* Player Status Bar & Timer */}
        <div className="my-3 flex flex-col sm:flex-row items-center justify-between gap-3 p-3 bg-slate-900/90 rounded-2xl border border-slate-800">
          {/* Player Hearts */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center p-0.5 overflow-hidden">
                <MascotCharacter
                  mascotId={stats.selectedMascot}
                  mood={playerHurtAnimation ? 'encouraging' : 'happy'}
                  size="sm"
                  equippedAccessories={stats.equippedAccessories}
                />
              </div>
              <span className="text-xs font-bold text-slate-300">{stats.playerName}</span>
            </div>

            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((heartIndex) => (
                <Heart
                  key={heartIndex}
                  className={`w-5 h-5 transition-all ${
                    heartIndex <= playerHearts
                      ? 'fill-rose-500 text-rose-500 scale-110 drop-shadow-sm'
                      : 'fill-slate-700 text-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Strict Timer Bar */}
          <div className="w-full sm:w-72 flex items-center gap-2.5">
            <div className="flex items-center gap-1 text-xs font-bold text-amber-400 shrink-0">
              <Timer className={`w-4 h-4 ${timeLeft <= 4 ? 'text-rose-500 animate-spin' : ''}`} />
              <span className="tabular-nums font-fun text-sm">{timeLeft}s</span>
            </div>
            <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${
                  timeLeft <= 4
                    ? 'bg-rose-500 animate-pulse'
                    : 'bg-gradient-to-r from-emerald-400 to-amber-400'
                }`}
                style={{ width: `${timePercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Math Question Arena Box */}
        <div className="p-4 sm:p-6 bg-slate-900/95 rounded-2xl border-2 border-amber-500/40 shadow-xl flex flex-col items-center text-center relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-black px-2.5 py-0.5 bg-amber-500/30 text-amber-300 rounded-full border border-amber-500/40">
              Serangan Ke-{currentIdx + 1}
            </span>
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                sound.speakIndonesian(`Berapa hasil dari ${currentQ.text}?`);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-full text-xs font-bold transition-colors border border-slate-700"
              title="Dengarkan soal"
            >
              <Volume2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Suara</span>
            </button>
          </div>

          {/* Big Equation */}
          <div className="my-2 py-4 px-6 bg-black/40 rounded-2xl border border-white/10 w-full max-w-lg flex items-center justify-center">
            <span className="font-fun text-3xl sm:text-4xl md:text-5xl font-black text-amber-300 tracking-wider tabular-nums drop-shadow-md">
              {currentQ.text}
            </span>
          </div>

          {/* Hint Dropdown */}
          <div className="w-full max-w-lg mb-3">
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                setShowHint(!showHint);
              }}
              className="text-xs font-bold text-amber-400/90 hover:text-amber-300 inline-flex items-center gap-1.5 transition-colors py-1"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showHint ? 'Sembunyikan Tips Urutan' : 'Butuh Tips Urutan Hitung?'}</span>
            </button>

            {showHint && (
              <div className="mt-1.5 p-3 bg-amber-950/60 border border-amber-500/40 rounded-xl text-left text-xs text-amber-200 animate-star-pop">
                <p className="font-bold mb-1 flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{currentQ.hint}</span>
                </p>
                {currentQ.stepGuide && (
                  <p className="text-[11px] text-amber-300/80 font-mono mt-0.5">{currentQ.stepGuide}</p>
                )}
              </div>
            )}
          </div>

          {/* 4 Large Choice Buttons */}
          <div className="grid grid-cols-2 gap-3 w-full max-w-lg">
            {currentQ.options.map((option, optIdx) => {
              const isSelected = selectedOption === option;
              const isCorrect = option === currentQ.answer;

              let btnStyle = 'bg-slate-800/90 hover:bg-slate-700 text-white border-slate-700 hover:border-amber-400/80';
              if (isAnswerChecking) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-600 text-white border-emerald-400 ring-4 ring-emerald-400/50 scale-102';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-rose-600 text-white border-rose-400 ring-4 ring-rose-400/50';
                } else {
                  btnStyle = 'bg-slate-800/40 text-slate-500 border-slate-800 opacity-50';
                }
              }

              return (
                <button
                  key={`${option}-${optIdx}`}
                  type="button"
                  disabled={isAnswerChecking}
                  onClick={() => handleSelectOption(option)}
                  className={`min-h-[58px] sm:min-h-[64px] p-3 rounded-2xl border-2 font-fun text-xl sm:text-2xl font-black transition-all flex items-center justify-center active:scale-95 touch-manipulation shadow-md ${btnStyle}`}
                >
                  <span className="tabular-nums">{option}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* VICTORY MODAL OVERLAY */}
      {battleState === 'VICTORY' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-star-pop">
          <div className="bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border-3 border-amber-400 rounded-3xl max-w-md w-full p-5 sm:p-7 text-center shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center mb-2 shadow-lg animate-float">
              <Trophy className="w-9 h-9 text-amber-300" strokeWidth={2.4} />
            </div>

            <span className="text-xs font-black uppercase tracking-widest px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full border border-amber-500/40">
              Kemenangan Gemilang!
            </span>

            <h3 className="font-fun text-2xl sm:text-3xl font-black text-amber-300 mt-2">
              {config.bossName} Tumbang!
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed italic">
              "{config.defeatQuote}"
            </p>

            {/* Special Badge Unlocked Card */}
            <div className="my-3 p-3.5 bg-gradient-to-r from-amber-950/80 via-yellow-950/80 to-amber-950/80 border-2 border-amber-400/80 rounded-2xl flex items-center gap-3 text-left shadow-inner">
              <div className="w-11 h-11 rounded-xl bg-amber-500 flex items-center justify-center text-white shrink-0 shadow-md">
                <Award className="w-6 h-6 text-white" strokeWidth={2.4} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black uppercase text-amber-400 tracking-wider">
                  Lencana Khusus Terbuka!
                </p>
                <h4 className="font-fun text-sm sm:text-base font-black text-white truncate">
                  {config.badgeTitle}
                </h4>
                <p className="text-[11px] text-amber-200/90 leading-tight mt-0.5">
                  Lencana legendaris penakluk bos kini tersemat di profilmu!
                </p>
              </div>
            </div>

            {/* INTERACTIVE MYSTERY CHEST SECTION */}
            <div className="my-3 p-4 rounded-2xl bg-gradient-to-b from-amber-950/90 via-slate-900 to-amber-950/90 border-2 border-amber-400/80 shadow-md text-center">
              {!chestOpened ? (
                <div className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-amber-300 animate-bounce">
                    <Gift className="w-8 h-8 text-amber-300" strokeWidth={2.3} />
                  </div>
                  <div>
                    <h4 className="font-fun text-sm sm:text-base font-black text-amber-300">
                      Peti Harta Karun Bos Menantimu!
                    </h4>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Buka peti misteri bos untuk klaim aksesoris maskot acak & bonus bintang!
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleOpenChest}
                    className="mt-1 min-h-[44px] px-5 py-2.5 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-500 hover:to-yellow-500 text-amber-950 font-fun font-black text-xs sm:text-sm rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-2 cursor-pointer border-b-2 border-amber-600"
                  >
                    <Sparkles className="w-4 h-4 text-amber-950" />
                    <span>Buka Peti Hadiah Sekarang!</span>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 animate-star-pop">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-300">
                    <Sparkles className="w-7 h-7 text-yellow-300 animate-spin-slow" />
                  </div>
                  {chestReward?.rewardAccessory ? (
                    <div>
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <AccessoryIconBadge accessory={chestReward.rewardAccessory} size="sm" />
                        <span className="text-[10px] font-black uppercase text-amber-300 bg-amber-500/20 px-2.5 py-0.5 rounded-full border border-amber-500/40">
                          {chestReward.rewardAccessory.rarity
                            ? `AKSESORIS ${chestReward.rewardAccessory.rarity.toUpperCase()}!`
                            : 'AKSESORIS BARU!'}
                        </span>
                      </div>
                      <h4 className="font-fun text-base sm:text-lg font-black text-white mt-1">
                        {chestReward.rewardAccessory.name}
                      </h4>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {chestReward.rewardAccessory.description}
                      </p>
                      <p className="text-xs font-bold text-amber-300 mt-1">
                        +{chestReward.bonusStars} Bintang Emas juga ditambahkan!
                      </p>
                      {!equippedChestItem ? (
                        <button
                          type="button"
                          onClick={() => chestReward.rewardAccessory && handleEquipChestAccessory(chestReward.rewardAccessory)}
                          className="mt-2 min-h-[38px] px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-fun font-bold text-xs rounded-xl shadow-xs transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer mx-auto"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Pasang & Pakai ke Maskot Sekarang</span>
                        </button>
                      ) : (
                        <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-400/40">
                          <Check className="w-3.5 h-3.5" />
                          <span>Telah Dipakai pada Maskot!</span>
                        </span>
                      )}
                    </div>
                  ) : (
                    <div>
                      <span className="text-[10px] font-black uppercase text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/40">
                        JACKPOT BINTANG PENAKLUK!
                      </span>
                      <h4 className="font-fun text-base font-black text-yellow-300 mt-1">
                        +{chestReward?.bonusStars} Bintang Emas!
                      </h4>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Koleksi aksesorismu sudah lengkap! Peti memberikan banjir bintang bonus!
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  onExit();
                }}
                className="w-full min-h-[46px] py-2.5 px-5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 active:from-amber-700 text-white font-fun font-black text-sm sm:text-base rounded-2xl border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Map className="w-4 h-4 text-white" />
                <span>Lanjut ke Peta Petualangan</span>
              </button>

              {onViewBadges && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playPop();
                    onViewBadges();
                  }}
                  className="w-full min-h-[40px] py-2 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-fun font-bold text-xs rounded-xl border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
                >
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Lihat di Ruang Lencana</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* DEFEAT MODAL OVERLAY */}
      {battleState === 'DEFEAT' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-star-pop">
          <div className="bg-gradient-to-b from-slate-900 to-slate-950 border-3 border-rose-500/80 rounded-3xl max-w-sm sm:max-w-md w-full p-6 sm:p-7 text-center shadow-2xl relative">
            <div className="w-18 h-18 mx-auto rounded-3xl bg-rose-500/20 border-2 border-rose-500/50 flex items-center justify-center mb-3 shadow-lg">
              <Heart className="w-9 h-9 text-rose-400" strokeWidth={2.4} />
            </div>

            <span className="text-xs font-black uppercase tracking-widest px-3 py-1 bg-rose-500/20 text-rose-300 rounded-full border border-rose-500/40">
              Energi Habis
            </span>

            <h3 className="font-fun text-2xl font-black text-white mt-2">
              Bos Terlalu Tangguh Kali Ini!
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              Jangan berkecil hati! Pelajari kembali urutan operasi hitung matematika dan gunakan papan coretan untuk membantu menghitung.
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleRestartBattle}
                className="w-full min-h-[48px] py-3 px-5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 active:from-amber-700 text-white font-fun font-black text-base rounded-2xl border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 shadow-md transition-all flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tantang Bos Lagi!</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  onExit();
                }}
                className="w-full min-h-[44px] py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-fun font-bold text-sm rounded-xl border border-slate-700 transition-colors"
              >
                Kembali ke Peta Dulu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scratchpad Modal */}
      <Scratchpad isOpen={isScratchpadOpen} onClose={() => setIsScratchpadOpen(false)} />
    </div>
  );
};
