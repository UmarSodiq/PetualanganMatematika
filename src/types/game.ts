export type GradeChoice =
  | 'kelas1'
  | 'kelas2'
  | 'kelas3'
  | 'kelas4'
  | 'kelas5'
  | 'kelas6';

export type KurikulumElement =
  | 'bilangan'
  | 'aljabar'
  | 'pengukuran'
  | 'geometri'
  | 'data_peluang';

export type DifficultyLevel =
  | GradeChoice
  | 'kelas1_2'
  | 'kelas3_4'
  | 'kelas5_6';

export type MathOperation =
  | 'campur'
  | KurikulumElement
  | 'tambah'
  | 'kurang'
  | 'kali'
  | 'bagi'
  | 'uang'
  | 'pecahan'
  | 'waktu'
  | 'bangun_datar'
  | 'satuan';

export type AdaptiveTier = 1 | 2 | 3;

export type RupiahDenom = 1000 | 2000 | 5000 | 10000 | 20000 | 50000 | 100000;

export type GeometryShape =
  | 'square'
  | 'rectangle'
  | 'triangle'
  | 'circle'
  | 'parallelogram'
  | 'trapezoid'
  | 'pentagon'
  | 'hexagon';

export type Solid3DShape = 'cube' | 'cuboid' | 'sphere' | 'cylinder';

export type ContextualVisualData =
  | {
      kind: 'rupiah';
      banknotes: { denom: RupiahDenom; count: number }[];
      itemLabel?: string;
      itemPrice?: number;
      mode?: 'total' | 'change' | 'exchange';
    }
  | {
      kind: 'fraction';
      shape: 'pizza' | 'chocolate';
      numerator: number;
      denominator: number;
      secondNumerator?: number;
      operator?: '+' | '-';
    }
  | {
      kind: 'clock';
      hour: number;
      minute: number;
      deltaMinutes?: number;
      activityLabel?: string;
    }
  | {
      kind: 'geometry';
      shape: GeometryShape;
      metric: 'identify' | 'sides' | 'corners' | 'perimeter' | 'area';
      width: number;
      height?: number;
      topBase?: number;
      sides?: [number, number, number];
      unit?: string;
      showUnitGrid?: boolean;
      shapeName: string;
      hideShapeName?: boolean;
    }
  | {
      kind: 'measurement';
      tool: 'ruler' | 'scale';
      mode: 'read' | 'convert' | 'combine';
      objectName: string;
      value: number;
      unit: 'cm' | 'm' | 'km' | 'g' | 'kg' | 'liter' | 'ml' | 'kotak';
      secondaryValue?: number;
      secondaryUnit?: 'cm' | 'm' | 'g' | 'kg' | 'liter' | 'ml';
      combineOperator?: '+' | '-';
      targetUnit: 'cm' | 'm' | 'km' | 'g' | 'kg' | 'liter' | 'ml' | 'kotak';
      maxScale?: number;
    }
  | {
      kind: 'chart';
      chartType: 'pictogram' | 'bar' | 'line' | 'data_list' | 'probability';
      title: string;
      items: { label: string; value: number; color?: string }[];
      unit?: string;
      iconSymbol?: 'star' | 'apple' | 'book' | 'marble';
      numbers?: number[];
    }
  | {
      kind: 'solid3d';
      shape: Solid3DShape;
      mode: 'identify' | 'properties' | 'volume' | 'surface_area';
      length?: number;
      width?: number;
      height?: number;
      unit?: string;
      shapeName: string;
      hideShapeName?: boolean;
    }
  | {
      kind: 'grid_map';
      title: string;
      targetName: string;
      points: { name: string; col: number; row: number; color: string; highlight?: boolean }[];
    }
  | {
      kind: 'angle';
      degrees: number;
      showProtractor?: boolean;
      mode: 'classify' | 'measure';
    }
  | {
      kind: 'pattern';
      mode: 'shapes' | 'numbers' | 'place_value' | 'compare' | 'ratio';
      title: string;
      tokens?: { label: string; color: string }[];
      tens?: number;
      ones?: number;
      leftVal?: number;
      rightVal?: number;
      ratioLeft?: number;
      ratioRight?: number;
      ratioLeftLabel?: string;
      ratioRightLabel?: string;
    };

export type QuizMode = 'standard' | 'time_attack';

export type MascotId = 'kiko' | 'robi' | 'bubu' | 'draco' | 'luna' | 'leo' | 'astra';

export type MascotMood = 'idle' | 'thinking' | 'happy' | 'celebrating' | 'encouraging';

export interface Question {
  id: string;
  text: string;
  num1: number;
  operator: '+' | '-' | '×' | '÷';
  num2: number;
  answer: number;
  options: number[];
  hint: string;
  explanation: string;
  storyContext?: string;
  visualCounterType?: 'apples' | 'stars' | 'balloons' | 'candies';
  adaptiveTier?: AdaptiveTier;
  optionLabels?: Record<number, string>;
  contextualVisual?: ContextualVisualData;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  color: string;
  category: 'pemula' | 'streak' | 'skor' | 'operasi' | 'semangat' | 'boss';
}

export interface BossBattleConfig {
  stageId: string;
  islandId: string;
  islandName: string;
  bossName: string;
  bossTitle: string;
  bossSubtitle: string;
  badgeId: string;
  badgeTitle: string;
  maxHp: number;
  timeLimitPerQuestionSec: number;
  themeColor: string;
  bgGradient: string;
  borderColor: string;
  introQuote: string;
  defeatQuote: string;
}

export interface BossQuestion {
  id: string;
  text: string;
  answer: number;
  options: number[];
  explanation: string;
  hint: string;
  stepGuide?: string;
}

export interface DailyQuestProgress {
  date: string; // YYYY-MM-DD
  quizzesCompleted: number; // target: 3
  correctAnswers: number; // target: 15
  claimed: boolean;
  rewardStars: number;
}

export interface PlayerStats {
  playerName: string;
  selectedMascot: MascotId;
  totalGames: number;
  totalCorrect: number;
  totalQuestions: number;
  totalScore: number; // accumulated lifetime points
  highestScore: number;
  highestStreak: number;
  totalStars: number;
  starsAvailable: number; // for wardrobe store purchases
  unlockedBadgeIds: string[];
  playedLevels: DifficultyLevel[];
  playedMascots?: MascotId[];
  topicStats?: Record<string, { correct: number; total: number }>;
  adventureProgress: Record<string, number>; // stageId -> stars (1-3)
  ownedMascotIds?: MascotId[];
  ownedAccessoryIds: string[];
  equippedAccessories: {
    hat?: string;
    glasses?: string;
    necklace?: string;
  };
  dailyQuest?: DailyQuestProgress;
  completedLessonIds?: string[];
  lastPlayedAt: string;
}

export interface AdventureStage {
  id: string;
  islandId: 'island_1' | 'island_2' | 'island_3' | 'island_4';
  islandName: string;
  title: string;
  subtitle: string;
  difficulty: DifficultyLevel;
  operation: MathOperation;
  requiredPrevStageId?: string;
  questionCount: number;
  rewardStars: number;
}

export interface MascotAccessory {
  id: string;
  name: string;
  category: 'hat' | 'glasses' | 'necklace';
  costStars: number;
  description: string;
  rarity?: 'biasa' | 'langka' | 'epik' | 'legendaris';
}

export type PuzzleType = 'balance' | 'sequence' | 'pyramid';

export interface BalancePuzzle {
  id: string;
  leftValues: number[]; // e.g. [14, 6] -> sum 20
  rightKnown: number[]; // e.g. [12]
  missingValue: number; // 8
  options: number[];
  hint: string;
}

export interface SequencePuzzle {
  id: string;
  sequence: (number | null)[]; // e.g. [3, 6, null, 12, 15]
  missingIndex: number;
  answer: number;
  ruleExplanation: string;
  options: number[];
}

export interface PyramidPuzzle {
  id: string;
  // Tier 1: bottom 3 numbers [a, b, c]
  // Tier 2: middle 2 numbers [a+b, b+c]
  // Tier 3: top 1 number [(a+b) + (b+c)]
  bottom: [number, number, number];
  middle: [number, number];
  top: number;
  hiddenPosition: 'top' | 'mid_left' | 'mid_right' | 'bot_mid';
  missingAnswer: number;
  options: number[];
  hint: string;
}

export interface QuizHistoryItem {
  question: Question;
  userAnswer: number;
  isCorrect: boolean;
  timeSpentMs: number;
}

export interface QuizResult {
  score: number;
  correctCount: number;
  totalQuestions: number;
  stars: 1 | 2 | 3;
  maxStreak: number;
  timeSeconds: number;
  difficulty: DifficultyLevel;
  operation: MathOperation;
  isTimeAttack?: boolean;
  history: QuizHistoryItem[];
  newlyUnlockedBadges: Badge[];
}

export interface TeacherProfile {
  id: number;
  username: string;
  name: string;
  schoolName: string;
}

export interface TeacherCustomQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  hint?: string;
  explanation?: string;
}

export interface TeacherAssignment {
  code: string;
  title: string;
  teacherName: string;
  difficulty: DifficultyLevel;
  operation: MathOperation;
  questionCount: number;
  isTimeAttack: boolean;
  customQuestions?: TeacherCustomQuestion[];
  createdAt: string;
  submissionCount?: number;
  avgAccuracy?: number;
}

export interface AssignmentSubmission {
  id: number;
  assignmentCode: string;
  studentName: string;
  studentClass: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  accuracy: number;
  stars: number;
  timeSeconds: number;
  wrongQuestions: string[];
  submittedAt: string;
}

export interface ActiveAssignmentSession {
  assignment: TeacherAssignment;
  studentName: string;
  studentClass: string;
}

export type InteractiveDemoKind =
  | 'place_value'
  | 'fraction'
  | 'clock'
  | 'angle'
  | 'rectangle_area'
  | 'cuboid_volume'
  | 'number_pattern'
  | 'ratio_mix'
  | 'probability_bag'
  | 'unit_converter'
  | 'kpk_fpb'
  | 'coordinate_map'
  | 'data_chart_builder'
  | 'stats_3m'
  | 'jkw_speed'
  | 'shape_explorer'
  | 'missing_box'
  | 'kabataku_order';

export interface LessonComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface LessonCommonMistake {
  wrong: string;
  right: string;
  why: string;
}

export interface LessonSection {
  title: string;
  explanation: string;
  keyPoints: string[];
  visual?: ContextualVisualData;
  interactiveDemo?: InteractiveDemoKind;
  realLifeTip?: string;
  commonMistake?: LessonCommonMistake;
  comparisonTable?: LessonComparisonTable;
}

export interface LessonWorkedExample {
  title?: string;
  problem: string;
  visual?: ContextualVisualData;
  steps: string[];
  finalAnswer: string;
}

export interface LessonCheckQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  visual?: ContextualVisualData;
}

export interface LearningLesson {
  id: string;
  grade: GradeChoice;
  phase: 'Fase A' | 'Fase B' | 'Fase C';
  element: KurikulumElement;
  title: string;
  summary: string;
  objectives: string[];
  formulaBox?: {
    label: string;
    content: string;
  };
  sections: LessonSection[];
  workedExamples: LessonWorkedExample[];
  checkQuestions: LessonCheckQuestion[];
}
