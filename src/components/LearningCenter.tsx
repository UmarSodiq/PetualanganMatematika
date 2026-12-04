import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Compass,
  Eye,
  GitBranch,
  Hash,
  Lightbulb,
  Play,
  Ruler,
  Shapes,
  Sparkles,
  Star,
} from 'lucide-react';
import type {
  GradeChoice,
  KurikulumElement,
  LearningLesson,
  MathOperation,
  PlayerStats,
} from '../types/game';
import {
  ALL_LEARNING_LESSONS,
  ELEMENT_CURRICULUM_META,
  ELEMENT_ORDER,
  GRADE_CURRICULUM_META,
  GRADE_ORDER,
  getLessonByGradeAndElement,
  getLessonsByGrade,
} from '../data/learningLessons';
import { sound } from '../utils/sound';
import { MascotCharacter } from './MascotCharacter';
import { ContextualMathVisual } from './ContextualMathVisual';
import { LessonInteractiveDemo } from './LessonInteractiveDemo';

interface LearningCenterProps {
  stats: PlayerStats;
  initialTarget?: { grade: GradeChoice; element?: KurikulumElement } | null;
  onConsumeInitialTarget?: () => void;
  onCompleteLesson: (lessonId: string) => { isFirstCompletion: boolean; rewardStars: number };
  onStartQuizForLesson: (grade: GradeChoice, operation: MathOperation) => void;
  onOpenCharacterSelect: () => void;
}

function ElementIcon({ element, className = 'w-5 h-5' }: { element: KurikulumElement; className?: string }) {
  switch (element) {
    case 'bilangan':
      return <Hash className={className} strokeWidth={2.5} />;
    case 'aljabar':
      return <GitBranch className={className} strokeWidth={2.4} />;
    case 'pengukuran':
      return <Ruler className={className} strokeWidth={2.4} />;
    case 'geometri':
      return <Shapes className={className} strokeWidth={2.4} />;
    case 'data_peluang':
      return <BarChart3 className={className} strokeWidth={2.4} />;
  }
}

export const LearningCenter: React.FC<LearningCenterProps> = ({
  stats,
  initialTarget,
  onConsumeInitialTarget,
  onCompleteLesson,
  onStartQuizForLesson,
  onOpenCharacterSelect,
}) => {
  const [selectedGrade, setSelectedGrade] = useState<GradeChoice>('kelas1');
  const [activeLesson, setActiveLesson] = useState<LearningLesson | null>(null);
  const [stageIndex, setStageIndex] = useState<number>(0);

  // Worked examples progressive steps (supports 2+ worked examples)
  const [activeExampleIdx, setActiveExampleIdx] = useState<number>(0);
  const [revealedStepsMap, setRevealedStepsMap] = useState<Record<number, number>>({ 0: 1, 1: 1 });
  const [showFormulaPeek, setShowFormulaPeek] = useState<boolean>(false);

  // Guided check questions state: qIdx -> selected option index
  const [checkSelections, setCheckSelections] = useState<Record<number, number>>({});
  const [completionInfo, setCompletionInfo] = useState<{
    lessonId: string;
    isFirstCompletion: boolean;
    rewardStars: number;
  } | null>(null);

  const completedSet = new Set(stats.completedLessonIds || []);

  const resetLessonReaderState = () => {
    setStageIndex(0);
    setActiveExampleIdx(0);
    setRevealedStepsMap({ 0: 1, 1: 1 });
    setShowFormulaPeek(false);
    setCheckSelections({});
    setCompletionInfo(null);
  };

  const openLesson = (lesson: LearningLesson) => {
    sound.playPop();
    setSelectedGrade(lesson.grade);
    setActiveLesson(lesson);
    resetLessonReaderState();
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Handle jump from QuizSetup ("Pelajari Materi Dulu")
  useEffect(() => {
    if (!initialTarget) return;
    setSelectedGrade(initialTarget.grade);
    if (initialTarget.element) {
      const targetLesson = getLessonByGradeAndElement(initialTarget.grade, initialTarget.element);
      if (targetLesson) {
        setActiveLesson(targetLesson);
        resetLessonReaderState();
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    } else {
      setActiveLesson(null);
    }
    onConsumeInitialTarget?.();
  }, [initialTarget, onConsumeInitialTarget]);

  const goToStage = (nextStage: number) => {
    sound.playPop();
    setStageIndex(nextStage);
    setShowFormulaPeek(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Trigger completion reward once when entering the final stage
  useEffect(() => {
    if (!activeLesson) return;
    const finishStage = activeLesson.sections.length + 2;
    if (stageIndex === finishStage && completionInfo?.lessonId !== activeLesson.id) {
      const result = onCompleteLesson(activeLesson.id);
      setCompletionInfo({
        lessonId: activeLesson.id,
        isFirstCompletion: result.isFirstCompletion,
        rewardStars: result.rewardStars,
      });
    }
  }, [activeLesson, stageIndex, completionInfo, onCompleteLesson]);

  // =========================================================================
  // LESSON READER MODE
  // =========================================================================
  if (activeLesson) {
    const gradeMeta = GRADE_CURRICULUM_META[activeLesson.grade];
    const elemMeta = ELEMENT_CURRICULUM_META[activeLesson.element];
    const sectionCount = activeLesson.sections.length;
    const exampleStage = sectionCount;
    const checkStage = sectionCount + 1;
    const finishStage = sectionCount + 2;
    const totalStages = sectionCount + 3;

    const allChecksCorrect = activeLesson.checkQuestions.every(
      (cq, idx) => checkSelections[idx] === cq.correctIndex
    );

    const currentElemIdx = ELEMENT_ORDER.indexOf(activeLesson.element);
    const nextElement =
      currentElemIdx >= 0 && currentElemIdx < ELEMENT_ORDER.length - 1
        ? ELEMENT_ORDER[currentElemIdx + 1]
        : null;
    const nextLesson = nextElement
      ? getLessonByGradeAndElement(activeLesson.grade, nextElement)
      : undefined;

    return (
      <div className="w-full max-w-3xl mx-auto my-2 sm:my-3 space-y-4">
        {/* Sticky Top Reader Bar */}
        <div className="bg-white rounded-3xl p-4 border-2 border-slate-200 border-b-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                setActiveLesson(null);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-fun font-black text-slate-700 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Daftar Materi</span>
            </button>

            <div className="flex items-center gap-1.5 flex-wrap">
              <span className={`text-[11px] font-fun font-black px-2.5 py-1 rounded-full ${gradeMeta.badgeBg}`}>
                {gradeMeta.label} · {activeLesson.phase}
              </span>
              <span className={`text-[11px] font-fun font-black px-2.5 py-1 rounded-full border ${elemMeta.pillBg}`}>
                {elemMeta.label}
              </span>
            </div>
          </div>

          <div>
            <h1 className="font-fun text-lg sm:text-xl font-black text-slate-800 leading-snug">
              {activeLesson.title}
            </h1>
          </div>

          {/* Clickable Stage Progress Dots + Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
              <span>
                {stageIndex < sectionCount
                  ? `Konsep ${stageIndex + 1} dari ${sectionCount}`
                  : stageIndex === exampleStage
                  ? `Contoh Langkah demi Langkah (${activeLesson.workedExamples.length} Contoh)`
                  : stageIndex === checkStage
                  ? `Cek Pemahaman (${activeLesson.checkQuestions.length} Soal)`
                  : 'Materi Selesai!'}
              </span>
              <span>
                Langkah {stageIndex + 1}/{totalStages}
              </span>
            </div>
            <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${totalStages}, minmax(0, 1fr))` }}>
              {Array.from({ length: totalStages }).map((_, idx) => {
                const isActive = idx === stageIndex;
                const isPast = idx < stageIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Langkah ${idx + 1}`}
                    onClick={() => {
                      // Allow jumping back freely or forward up to check stage
                      if (idx <= checkStage || completedSet.has(activeLesson.id)) {
                        goToStage(idx);
                      }
                    }}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#1CB0F6]'
                        : isPast
                        ? 'bg-[#58CC02]'
                        : 'bg-slate-200 hover:bg-slate-300'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* STAGE A: CONCEPT CARDS */}
        {stageIndex < sectionCount && (() => {
          const section = activeLesson.sections[stageIndex];
          const isLastConceptCard = stageIndex === sectionCount - 1;

          return (
            <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-slate-200 border-b-4 space-y-4">
              {/* Objectives on card 0 */}
              {stageIndex === 0 && (
                <div className="p-3.5 rounded-2xl bg-teal-50/80 border-2 border-teal-200 space-y-1.5">
                  <p className="font-fun text-xs font-black text-teal-800 uppercase tracking-wide flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Tujuan Belajar Hari Ini</span>
                  </p>
                  <ul className="space-y-1">
                    {activeLesson.objectives.map((obj, idx) => (
                      <li key={idx} className="text-xs sm:text-sm font-semibold text-teal-950 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-sky-100 text-sky-800 font-fun text-xs font-black">
                  Bagian Konsep {stageIndex + 1}
                </span>
                <h2 className="font-fun text-lg sm:text-xl font-black text-slate-800">
                  {section.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  {section.explanation}
                </p>
              </div>

              {section.visual && <ContextualMathVisual visual={section.visual} />}
              {section.interactiveDemo && <LessonInteractiveDemo kind={section.interactiveDemo} />}

              {/* Key Points Checklist */}
              <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200/90 space-y-2">
                <p className="font-fun text-xs font-black text-slate-700 uppercase tracking-wide">
                  Poin Penting
                </p>
                <ul className="space-y-1.5">
                  {section.keyPoints.map((kp, i) => (
                    <li key={i} className="text-xs sm:text-sm font-bold text-slate-700 flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#58CC02] text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span>{kp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Comparison / Summary Table */}
              {section.comparisonTable && (
                <div className="rounded-2xl border-2 border-sky-200 overflow-hidden bg-white">
                  <div className="px-4 py-2.5 bg-sky-50 border-b border-sky-200">
                    <p className="font-fun text-xs font-black text-sky-900 uppercase tracking-wide">
                      {section.comparisonTable.title}
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200">
                          {section.comparisonTable.headers.map((hdr, hIdx) => (
                            <th key={hIdx} className="px-3.5 py-2.5 font-fun font-black text-slate-700 whitespace-nowrap">
                              {hdr}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.comparisonTable.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={`border-b last:border-b-0 border-slate-100 ${
                              rIdx % 2 === 1 ? 'bg-slate-50/60' : 'bg-white'
                            }`}
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-3.5 py-2 font-semibold text-slate-700 ${
                                  cIdx === 0 ? 'font-fun font-black text-slate-800' : ''
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Common Mistake Callout */}
              {section.commonMistake && (
                <div className="p-4 rounded-2xl bg-rose-50/60 border-2 border-rose-200 space-y-2.5">
                  <p className="font-fun text-xs font-black text-rose-800 uppercase tracking-wide flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>Hati-Hati, Jangan Keliru!</span>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-xl bg-white border border-rose-200">
                      <span className="inline-block text-[10px] font-fun font-black uppercase px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 mb-1">
                        ❌ Keliru
                      </span>
                      <p className="text-xs sm:text-sm font-bold text-slate-700">
                        {section.commonMistake.wrong}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-emerald-200">
                      <span className="inline-block text-[10px] font-fun font-black uppercase px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 mb-1">
                        ✅ Yang Benar
                      </span>
                      <p className="text-xs sm:text-sm font-bold text-slate-800">
                        {section.commonMistake.right}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                    <strong>Kenapa begitu?</strong> {section.commonMistake.why}
                  </p>
                </div>
              )}

              {/* Real Life Tip Callout */}
              {section.realLifeTip && (
                <div className="p-4 rounded-2xl bg-teal-50/75 border-2 border-teal-200 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-teal-200 text-teal-900 flex items-center justify-center shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-fun text-xs font-black text-teal-900 uppercase tracking-wide">
                      Contoh di Sekitarmu
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-teal-950 mt-0.5 leading-relaxed">
                      {section.realLifeTip}
                    </p>
                  </div>
                </div>
              )}

              {/* Formula Box on last concept card */}
              {isLastConceptCard && activeLesson.formulaBox && (
                <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-200 text-amber-900 flex items-center justify-center shrink-0">
                    <Lightbulb className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-fun text-xs font-black text-amber-900 uppercase tracking-wide">
                      {activeLesson.formulaBox.label}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-amber-950 mt-0.5 leading-relaxed">
                      {activeLesson.formulaBox.content}
                    </p>
                  </div>
                </div>
              )}

              {/* Footer Navigation */}
              <div className="pt-2 flex items-center justify-between gap-3">
                {stageIndex > 0 ? (
                  <button
                    type="button"
                    onClick={() => goToStage(stageIndex - 1)}
                    className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200 border-b-4 text-slate-700 font-fun font-black text-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Sebelumnya</span>
                  </button>
                ) : (
                  <div />
                )}

                <button
                  type="button"
                  onClick={() => goToStage(stageIndex + 1)}
                  className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#1CB0F6] hover:bg-[#149EE0] border-b-4 border-[#0284C7] text-white font-fun font-black text-sm sm:text-base flex items-center gap-2 cursor-pointer"
                >
                  <span>{isLastConceptCard ? 'Lihat Contoh Soal' : 'Konsep Berikutnya'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })()}

        {/* STAGE B: STEP-BY-STEP WORKED EXAMPLES (MULTIPLE EXAMPLES) */}
        {stageIndex === exampleStage && (() => {
          const examples = activeLesson.workedExamples;
          const safeIdx = Math.min(activeExampleIdx, Math.max(0, examples.length - 1));
          const activeEx = examples[safeIdx];
          const revealedSteps = revealedStepsMap[safeIdx] || 1;
          const isAllRevealed = revealedSteps >= activeEx.steps.length;

          return (
            <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-slate-200 border-b-4 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1">
                  <span className="inline-block px-3 py-1 rounded-full bg-violet-100 text-violet-800 font-fun text-xs font-black">
                    Contoh Langkah demi Langkah
                  </span>
                  <h2 className="font-fun text-lg sm:text-xl font-black text-slate-800">
                    Yuk Lihat Cara Mengerjakannya!
                  </h2>
                </div>

                {activeLesson.formulaBox && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setShowFormulaPeek((prev) => !prev);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 font-fun text-xs font-black cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>{showFormulaPeek ? 'Tutup Rumus' : 'Lihat Rumus'}</span>
                  </button>
                )}
              </div>

              {showFormulaPeek && activeLesson.formulaBox && (
                <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-xs sm:text-sm font-bold text-amber-950">
                  <span className="font-fun font-black uppercase text-amber-800 mr-1.5">
                    {activeLesson.formulaBox.label}:
                  </span>
                  {activeLesson.formulaBox.content}
                </div>
              )}

              {/* Switcher tabs Contoh 1 vs Contoh 2 */}
              {examples.length > 1 && (
                <div className="inline-flex p-1 bg-slate-100 rounded-2xl border-2 border-slate-200 gap-1">
                  {examples.map((ex, idx) => {
                    const exDone = (revealedStepsMap[idx] || 1) >= ex.steps.length;
                    const isSelected = safeIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          sound.playPop();
                          setActiveExampleIdx(idx);
                        }}
                        className={`px-3.5 py-2 rounded-xl font-fun font-black text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-violet-600 text-white shadow-2xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <span>Contoh {idx + 1}</span>
                        {exDone && (
                          <Check className={`w-3.5 h-3.5 ${isSelected ? 'text-emerald-200' : 'text-[#58CC02]'}`} strokeWidth={3} />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="p-4 rounded-2xl bg-violet-50/75 border-2 border-violet-200">
                <p className="font-fun text-xs font-black text-violet-700 uppercase tracking-wide mb-1">
                  {activeEx.title || `Soal Contoh ${safeIdx + 1}`}
                </p>
                <p className="text-sm sm:text-base font-bold text-slate-800 leading-relaxed">
                  {activeEx.problem}
                </p>
              </div>

              {activeEx.visual && <ContextualMathVisual visual={activeEx.visual} />}

              <div className="space-y-2.5">
                {activeEx.steps.slice(0, revealedSteps).map((step, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 flex items-start gap-3"
                  >
                    <span className="w-7 h-7 rounded-xl bg-violet-600 text-white font-fun text-xs font-black flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-sm font-semibold text-slate-700 leading-relaxed pt-0.5">
                      {step}
                    </p>
                  </div>
                ))}
              </div>

              {!isAllRevealed ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setRevealedStepsMap((prev) => ({
                        ...prev,
                        [safeIdx]: Math.min(activeEx.steps.length, (prev[safeIdx] || 1) + 1),
                      }));
                    }}
                    className="min-h-[44px] px-4 py-2 rounded-2xl bg-violet-600 hover:bg-violet-700 border-b-4 border-violet-800 text-white font-fun font-black text-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Buka Langkah Berikutnya ({revealedSteps}/{activeEx.steps.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setRevealedStepsMap((prev) => ({
                        ...prev,
                        [safeIdx]: activeEx.steps.length,
                      }));
                    }}
                    className="min-h-[44px] px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-fun font-black text-xs cursor-pointer"
                  >
                    Buka Semua
                  </button>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-[#58CC02] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#58CC02] text-white flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" strokeWidth={3} />
                    </div>
                    <div>
                      <p className="font-fun text-xs font-black text-emerald-700 uppercase">Jawaban Akhir</p>
                      <p className="font-fun text-base sm:text-lg font-black text-emerald-950">
                        {activeEx.finalAnswer}
                      </p>
                    </div>
                  </div>
                  {safeIdx < examples.length - 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        sound.playPop();
                        setActiveExampleIdx(safeIdx + 1);
                      }}
                      className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-fun text-xs font-black flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Lanjut Contoh {safeIdx + 2}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}

              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => goToStage(stageIndex - 1)}
                  className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200 border-b-4 text-slate-700 font-fun font-black text-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali ke Konsep</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowFormulaPeek(false);
                    goToStage(checkStage);
                  }}
                  className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#1CB0F6] hover:bg-[#149EE0] border-b-4 border-[#0284C7] text-white font-fun font-black text-sm sm:text-base flex items-center gap-2 cursor-pointer"
                >
                  <span>Coba Cek Paham</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })()}

        {/* STAGE C: GUIDED CHECK QUESTIONS */}
        {stageIndex === checkStage && (() => {
          const correctCount = activeLesson.checkQuestions.filter(
            (cq, idx) => checkSelections[idx] === cq.correctIndex
          ).length;

          return (
          <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-slate-200 border-b-4 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-fun text-xs font-black">
                    Cek Pemahaman (Tanpa Kurang Nyawa!)
                  </span>
                  <span className="inline-block px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 font-fun text-xs font-black">
                    {correctCount} / {activeLesson.checkQuestions.length} Benar
                  </span>
                </div>
                <h2 className="font-fun text-lg sm:text-xl font-black text-slate-800">
                  Jawab {activeLesson.checkQuestions.length} Pertanyaan Ringan Ini
                </h2>
              </div>

              {activeLesson.formulaBox && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playPop();
                    setShowFormulaPeek((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 font-fun text-xs font-black cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{showFormulaPeek ? 'Tutup Rumus' : 'Intip Rumus'}</span>
                </button>
              )}
            </div>

            {showFormulaPeek && activeLesson.formulaBox && (
              <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-xs sm:text-sm font-bold text-amber-950">
                <span className="font-fun font-black uppercase text-amber-800 mr-1.5">
                  {activeLesson.formulaBox.label}:
                </span>
                {activeLesson.formulaBox.content}
              </div>
            )}

            <div className="space-y-4">
              {activeLesson.checkQuestions.map((cq, qIdx) => {
                const chosen = checkSelections[qIdx];
                const hasChosen = typeof chosen === 'number';
                const isCorrect = chosen === cq.correctIndex;

                return (
                  <div key={qIdx} className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-3">
                    <p className="font-fun text-sm sm:text-base font-black text-slate-800">
                      {qIdx + 1}. {cq.question}
                    </p>
                    {cq.visual && <ContextualMathVisual visual={cq.visual} />}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {cq.options.map((opt, optIdx) => {
                        const selectedThis = chosen === optIdx;
                        let btnStyle =
                          'bg-white hover:bg-sky-50 border-slate-200 border-b-slate-300 text-slate-700';
                        if (selectedThis && isCorrect) {
                          btnStyle = 'bg-emerald-50 border-[#58CC02] border-b-[#46A302] text-emerald-900';
                        } else if (selectedThis && !isCorrect) {
                          btnStyle = 'bg-rose-50 border-rose-400 border-b-rose-500 text-rose-900';
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => {
                              if (optIdx === cq.correctIndex) {
                                sound.playCorrect();
                              } else {
                                sound.playEncouragingWrong();
                              }
                              setCheckSelections((prev) => ({ ...prev, [qIdx]: optIdx }));
                            }}
                            className={`min-h-[46px] px-3.5 py-2 rounded-2xl border-2 border-b-4 font-fun font-bold text-xs sm:text-sm text-left transition-all cursor-pointer ${btnStyle}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {hasChosen && (
                      <div
                        className={`p-3 rounded-xl text-xs sm:text-sm font-semibold ${
                          isCorrect
                            ? 'bg-emerald-100/80 text-emerald-900 border border-emerald-200'
                            : 'bg-amber-100/80 text-amber-950 border border-amber-200'
                        }`}
                      >
                        <strong>{isCorrect ? 'Benar sekali!' : 'Hampir tepat — coba pilih lagi ya!'}</strong>{' '}
                        {isCorrect && cq.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goToStage(exampleStage)}
                className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200 border-b-4 text-slate-700 font-fun font-black text-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Lihat Contoh Lagi</span>
              </button>

              <button
                type="button"
                disabled={!allChecksCorrect}
                onClick={() => goToStage(finishStage)}
                className={`min-h-[50px] px-6 py-2.5 rounded-2xl border-b-4 font-fun font-black text-sm sm:text-base flex items-center justify-center gap-2 transition-all ${
                  allChecksCorrect
                    ? 'bg-[#58CC02] hover:bg-[#4FB802] border-[#46A302] text-white cursor-pointer'
                    : 'bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>
                  {allChecksCorrect
                    ? 'Selesaikan Materi →'
                    : `Jawab Benar Semua (${correctCount}/${activeLesson.checkQuestions.length})`}
                </span>
              </button>
            </div>
          </div>
          );
        })()}

        {/* STAGE D: LESSON COMPLETED CELEBRATION */}
        {stageIndex === finishStage && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 border-b-4 text-center space-y-5">
            <div className="flex justify-center">
              <MascotCharacter
                mascotId={stats.selectedMascot}
                mood="celebrating"
                size="md"
                showSpeech={false}
                equippedAccessories={stats.equippedAccessories}
              />
            </div>

            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-200 font-fun text-xs font-black text-amber-800">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
                <span>
                  {completionInfo?.isFirstCompletion
                    ? `+${completionInfo.rewardStars} Bintang Emas Belajar!`
                    : 'Materi Berhasil Diulang!'}
                </span>
              </span>

              <h2 className="font-fun text-2xl sm:text-3xl font-black text-slate-800">
                Hebat! Konsep Sudah Dikuasai!
              </h2>
              <p className="text-sm text-slate-500 font-semibold max-w-md mx-auto">
                Kamu sudah memahami <strong>{activeLesson.title}</strong> ({gradeMeta.label}). Sekarang ayo uji kemampuanmu di kuis seru!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  onStartQuizForLesson(activeLesson.grade, activeLesson.element);
                }}
                className="min-h-[54px] px-6 py-3 rounded-2xl bg-[#58CC02] hover:bg-[#4FB802] border-b-4 border-[#46A302] text-white font-fun font-black text-base flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-white" />
                <span>MULAI KUIS MATERI INI!</span>
              </button>

              {nextLesson && (
                <button
                  type="button"
                  onClick={() => openLesson(nextLesson)}
                  className="min-h-[54px] px-5 py-3 rounded-2xl bg-[#1CB0F6] hover:bg-[#149EE0] border-b-4 border-[#0284C7] text-white font-fun font-black text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Materi Berikutnya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setActiveLesson(null);
                }}
                className="min-h-[54px] px-5 py-3 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200 border-b-4 text-slate-700 font-fun font-black text-sm cursor-pointer"
              >
                Daftar Materi
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // CATALOG MODE (DEFAULT VIEW)
  // =========================================================================
  const gradeLessons = getLessonsByGrade(selectedGrade);
  const gradeMeta = GRADE_CURRICULUM_META[selectedGrade];
  const gradeCompletedCount = gradeLessons.filter((l) => completedSet.has(l.id)).length;
  const totalCompletedCount = ALL_LEARNING_LESSONS.filter((l) => completedSet.has(l.id)).length;
  const gradePct = Math.round((gradeCompletedCount / Math.max(1, gradeLessons.length)) * 100);

  return (
    <div className="w-full max-w-3xl mx-auto my-2 sm:my-3 space-y-4">
      {/* Header Card */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-slate-200 border-b-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onOpenCharacterSelect();
            }}
            className="relative w-16 h-16 rounded-2xl bg-teal-50 border-2 border-teal-200 overflow-hidden flex items-center justify-center shrink-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform"
            title="Ganti Maskot"
            aria-label="Ganti Maskot"
          >
            <div className="scale-[0.58] origin-center pointer-events-none">
              <MascotCharacter
                mascotId={stats.selectedMascot}
                mood="happy"
                size="sm"
                showSpeech={false}
                equippedAccessories={stats.equippedAccessories}
              />
            </div>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-fun text-xl sm:text-2xl font-black text-slate-800 leading-tight">
                Ruang Belajar Matematika
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-teal-100 border border-teal-200 font-fun text-[11px] font-black text-teal-800">
                {totalCompletedCount} / {ALL_LEARNING_LESSONS.length} Modul
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5">
              Pahami konsep &amp; alat peraga visual Kurikulum Merdeka Kelas 1–6 sebelum kuis!
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            sound.playPop();
            onStartQuizForLesson(selectedGrade, 'campur');
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[#58CC02] hover:bg-[#4FB802] border-b-4 border-[#46A302] text-xs font-fun font-black text-white transition-all cursor-pointer shrink-0"
        >
          <Play className="w-3.5 h-3.5 fill-white" />
          <span>Langsung Kuis</span>
        </button>
      </div>

      {/* Grade Selector Card */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-slate-200 border-b-4 space-y-4">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {GRADE_ORDER.map((gId) => {
            const meta = GRADE_CURRICULUM_META[gId];
            const lessonsInG = getLessonsByGrade(gId);
            const doneInG = lessonsInG.filter((l) => completedSet.has(l.id)).length;
            const isSelected = selectedGrade === gId;

            return (
              <button
                key={gId}
                type="button"
                onClick={() => {
                  sound.playPop();
                  setSelectedGrade(gId);
                }}
                className={`relative rounded-2xl py-2.5 px-2 border-2 border-b-4 transition-all active:translate-y-0.5 active:border-b-2 flex flex-col items-center text-center cursor-pointer touch-manipulation ${
                  isSelected
                    ? meta.activeStyle
                    : 'bg-white hover:bg-slate-50 border-slate-200 border-b-slate-300 text-slate-700'
                }`}
              >
                <span className={`text-[10px] font-extrabold uppercase tracking-wide ${meta.phaseTint}`}>
                  {meta.phase}
                </span>
                <span className="font-fun text-sm sm:text-base font-black leading-tight mt-0.5">
                  {meta.label}
                </span>
                <span className="text-[10px] font-bold text-slate-500 mt-0.5">
                  {doneInG}/5 materi
                </span>
              </button>
            );
          })}
        </div>

        {/* Phase Focus Banner & Progress */}
        <div className="p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200/80 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`text-xs font-fun font-black px-2.5 py-0.5 rounded-full ${gradeMeta.badgeBg}`}>
              {gradeMeta.label} · {gradeMeta.phase}
            </span>
            <span className="text-xs font-fun font-black text-slate-700">
              Progres {gradeMeta.label}: {gradeCompletedCount}/5 Modul ({gradePct}%)
            </span>
          </div>
          <p className="text-xs text-slate-600 font-semibold leading-relaxed">
            {gradeMeta.phaseFocus}
          </p>
          <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#58CC02] rounded-full transition-all duration-300"
              style={{ width: `${gradePct}%` }}
            />
          </div>
        </div>
      </div>

      {/* 5 Element Lesson Cards */}
      <div className="space-y-3">
        {ELEMENT_ORDER.map((elem) => {
          const lesson = getLessonByGradeAndElement(selectedGrade, elem);
          if (!lesson) return null;
          const elemMeta = ELEMENT_CURRICULUM_META[elem];
          const isDone = completedSet.has(lesson.id);

          return (
            <div
              key={lesson.id}
              className={`bg-white rounded-3xl p-4 sm:p-5 border-2 border-b-4 transition-all ${
                isDone ? 'border-emerald-300 bg-emerald-50/20' : `border-slate-200 ${elemMeta.borderAccent}`
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${elemMeta.iconBg}`}
                  >
                    <ElementIcon element={elem} className="w-6 h-6" />
                  </div>

                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[11px] font-fun font-black px-2.5 py-0.5 rounded-full border ${elemMeta.pillBg}`}>
                        {elemMeta.label}
                      </span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-fun font-black px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                          <Check className="w-3 h-3" strokeWidth={3} />
                          <span>Selesai (+2 ★)</span>
                        </span>
                      )}
                    </div>

                    <h2 className="font-fun text-base sm:text-lg font-black text-slate-800 leading-snug">
                      {lesson.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
                      {lesson.summary}
                    </p>
                    <p className="text-[11px] font-bold text-slate-400">
                      {lesson.sections.length} Konsep · Lab Interaktif · {lesson.workedExamples.length} Contoh · {lesson.checkQuestions.length} Cek Paham
                    </p>
                  </div>
                </div>

                <div className="flex sm:flex-col items-stretch gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openLesson(lesson)}
                    className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2 rounded-2xl bg-[#1CB0F6] hover:bg-[#149EE0] border-b-4 border-[#0284C7] text-white font-fun font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>{isDone ? 'Baca Ulang' : 'Pelajari Materi'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      onStartQuizForLesson(lesson.grade, lesson.element);
                    }}
                    className="min-h-[40px] px-3.5 py-1.5 rounded-2xl bg-white hover:bg-emerald-50 border-2 border-slate-200 hover:border-emerald-300 text-slate-700 hover:text-emerald-800 font-fun font-black text-xs flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Kuis</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Mixed Quiz CTA */}
      <div className="bg-gradient-to-r from-emerald-50 to-sky-50 rounded-3xl p-5 border-2 border-emerald-200 border-b-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <h3 className="font-fun text-base sm:text-lg font-black text-slate-800">
            Siap menguji semua materi {gradeMeta.label}?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 font-semibold mt-0.5">
            Gabungkan soal Bilangan, Aljabar, Pengukuran, Geometri, dan Data dalam satu tantangan seru!
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            sound.playPop();
            onStartQuizForLesson(selectedGrade, 'campur');
          }}
          className="w-full sm:w-auto min-h-[50px] px-5 py-3 rounded-2xl bg-[#58CC02] hover:bg-[#4FB802] border-b-4 border-[#46A302] text-white font-fun font-black text-sm flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>MULAI KUIS CAMPUR {gradeMeta.label.toUpperCase()}</span>
        </button>
      </div>
    </div>
  );
};
