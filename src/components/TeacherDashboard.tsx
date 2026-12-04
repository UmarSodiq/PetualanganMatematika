import React, { useState, useEffect, useCallback } from 'react';
import {
  GraduationCap,
  PlusCircle,
  ClipboardList,
  Copy,
  Check,
  RefreshCw,
  Trash2,
  Download,
  Users,
  Award,
  Trophy,
  Lock,
  LogOut,
  Share2,
  Database,
  AlertTriangle,
  ArrowLeft,
  KeyRound,
  User,
  School,
  UserPlus,
  LogIn,
  ShieldCheck,
  Eye,
  FileText,
} from 'lucide-react';
import {
  AssignmentSubmission,
  DifficultyLevel,
  MathOperation,
  TeacherAssignment,
  TeacherCustomQuestion,
  TeacherProfile,
} from '../types/game';
import { sound } from '../utils/sound';
import { CustomQuestionEditor } from './CustomQuestionEditor';

type AuthViewMode = 'loading' | 'db_unconfigured' | 'auth' | 'authenticated';
type AuthTab = 'login' | 'register';
type QuestionSourceMode = 'auto' | 'custom' | 'mixed';

const GRADE_OPTIONS: { id: DifficultyLevel; label: string }[] = [
  { id: 'kelas1', label: 'Kelas 1 SD (Fase A)' },
  { id: 'kelas2', label: 'Kelas 2 SD (Fase A)' },
  { id: 'kelas3', label: 'Kelas 3 SD (Fase B)' },
  { id: 'kelas4', label: 'Kelas 4 SD (Fase B)' },
  { id: 'kelas5', label: 'Kelas 5 SD (Fase C)' },
  { id: 'kelas6', label: 'Kelas 6 SD (Fase C)' },
  { id: 'kelas1_2', label: 'Fase A (Kelas 1 – 2)' },
  { id: 'kelas3_4', label: 'Fase B (Kelas 3 – 4)' },
  { id: 'kelas5_6', label: 'Fase C (Kelas 5 – 6)' },
];

const TOPIC_OPTIONS: { id: MathOperation; label: string }[] = [
  { id: 'campur', label: 'Campur (Semua 5 Elemen)' },
  { id: 'bilangan', label: 'Bilangan (Hitung, Pecahan, BI)' },
  { id: 'aljabar', label: 'Aljabar (Pola, □ / x, Rasio)' },
  { id: 'pengukuran', label: 'Pengukuran (Satuan, Jam, Volume)' },
  { id: 'geometri', label: 'Geometri (Bangun Datar & Ruang)' },
  { id: 'data_peluang', label: 'Analisis Data & Peluang' },
  { id: 'uang', label: 'Khusus: Uang Rupiah (BI)' },
  { id: 'bangun_datar', label: 'Khusus: Bangun Datar' },
  { id: 'satuan', label: 'Khusus: Pengukuran Satuan' },
];

const TOPIC_LABEL_MAP: Record<string, string> = Object.fromEntries(
  TOPIC_OPTIONS.map((t) => [t.id, t.label])
);

const GRADE_LABEL_MAP: Record<string, string> = Object.fromEntries(
  GRADE_OPTIONS.map((g) => [g.id, g.label])
);

interface TeacherDashboardProps {
  onBackToStudentMode: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  onBackToStudentMode,
}) => {
  const [authView, setAuthView] = useState<AuthViewMode>('loading');
  const [authTab, setAuthTab] = useState<AuthTab>('login');
  const [teacher, setTeacher] = useState<TeacherProfile | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState<boolean>(false);

  // Login form state
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register form state
  const [regName, setRegName] = useState('');
  const [regSchool, setRegSchool] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  // Change password state
  const [showChangePwPanel, setShowChangePwPanel] = useState<boolean>(false);
  const [oldPwInput, setOldPwInput] = useState('');
  const [newPwInput, setNewPwInput] = useState('');
  const [confirmNewPwInput, setConfirmNewPwInput] = useState('');
  const [changePwMsg, setChangePwMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [changingPw, setChangingPw] = useState<boolean>(false);

  const [activeView, setActiveView] = useState<'list' | 'create'>('list');

  // Create form state
  const [title, setTitle] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('kelas4');
  const [operation, setOperation] = useState<MathOperation>('campur');
  const [questionSource, setQuestionSource] = useState<QuestionSourceMode>('auto');
  const [customQuestions, setCustomQuestions] = useState<TeacherCustomQuestion[]>([]);
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [isTimeAttack, setIsTimeAttack] = useState<boolean>(false);
  const [creating, setCreating] = useState<boolean>(false);
  const [newlyCreated, setNewlyCreated] = useState<TeacherAssignment | null>(null);

  // List & detail state
  const [assignments, setAssignments] = useState<TeacherAssignment[]>([]);
  const [loadingList, setLoadingList] = useState<boolean>(false);
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [submissions, setSubmissions] = useState<AssignmentSubmission[]>([]);
  const [summary, setSummary] = useState({ totalSubmissions: 0, avgAccuracy: 0, highestScore: 0 });
  const [loadingDetail, setLoadingDetail] = useState<boolean>(false);
  const [showCustomPreview, setShowCustomPreview] = useState<boolean>(false);

  // Status & errors
  const [dbUnconfigured, setDbUnconfigured] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Initial session check on mount
  useEffect(() => {
    let cancelled = false;

    const checkSession = async () => {
      try {
        const res = await fetch('/api/teacher-auth', {
          credentials: 'same-origin',
        });
        const data = await res.json();
        if (cancelled) return;

        if (res.status === 503 && data.error === 'DATABASE_NOT_CONFIGURED') {
          setDbUnconfigured(true);
          setAuthView('db_unconfigured');
          return;
        }
        if (!res.ok) {
          setErrorMsg(data.message || 'Gagal memeriksa sesi Mode Guru.');
          setAuthView('auth');
          return;
        }

        if (data.authenticated && data.teacher) {
          setTeacher(data.teacher);
          setTeacherName(data.teacher.name || '');
          setAuthView('authenticated');
        } else {
          setTeacher(null);
          setAuthView('auth');
        }
      } catch {
        if (!cancelled) {
          setErrorMsg('API server tidak terjangkau. Pastikan dijalankan di deployment Vercel.');
          setAuthView('auth');
        }
      }
    };

    checkSession();
    return () => {
      cancelled = true;
    };
  }, []);

  const buildShareUrl = (code: string) => {
    if (typeof window === 'undefined') return `?tugas=${code}`;
    return `${window.location.origin}/?tugas=${encodeURIComponent(code)}`;
  };

  const handleCopyLink = async (code: string) => {
    sound.playPop();
    const url = buildShareUrl(code);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2200);
    } catch {
      window.prompt('Salin tautan tugas ini:', url);
    }
  };

  const handleShareWhatsApp = (assignment: TeacherAssignment) => {
    sound.playPop();
    const url = buildShareUrl(assignment.code);
    const customCount = assignment.customQuestions?.length || 0;
    const topicLabel =
      customCount > 0 && customCount >= assignment.questionCount
        ? 'Soal Khusus Guru'
        : TOPIC_LABEL_MAP[assignment.operation] || assignment.operation;

    const text = `Halo anak-anak! Silakan kerjakan tugas matematika "${assignment.title}" (${
      GRADE_LABEL_MAP[assignment.difficulty] || assignment.difficulty
    } · ${topicLabel}) melalui link berikut:\n${url}\n\nKode Tugas: ${
      assignment.code
    } — dari ${assignment.teacherName}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleSessionExpired = useCallback((message?: string) => {
    setTeacher(null);
    setAuthView('auth');
    setAssignments([]);
    setSubmissions([]);
    setSelectedCode(null);
    setShowChangePwPanel(false);
    setErrorMsg(message || 'Sesi login Anda berakhir. Silakan masuk kembali.');
  }, []);

  const fetchAssignments = useCallback(async () => {
    setLoadingList(true);
    setErrorMsg(null);
    setDbUnconfigured(false);
    try {
      const res = await fetch('/api/assignments', {
        credentials: 'same-origin',
      });
      const data = await res.json();
      if (res.status === 503 && data.error === 'DATABASE_NOT_CONFIGURED') {
        setDbUnconfigured(true);
        setAuthView('db_unconfigured');
        setAssignments([]);
        return;
      }
      if (res.status === 401) {
        handleSessionExpired(data.message);
        return;
      }
      if (!res.ok) {
        setErrorMsg(data.message || 'Gagal memuat daftar tugas.');
        return;
      }
      setAssignments(data.assignments || []);
    } catch {
      setErrorMsg('API server tidak terjangkau. Pastikan dijalankan di deployment Vercel.');
    } finally {
      setLoadingList(false);
    }
  }, [handleSessionExpired]);

  const fetchSubmissions = useCallback(
    async (code: string) => {
      setLoadingDetail(true);
      setErrorMsg(null);
      try {
        const res = await fetch(`/api/submissions?code=${encodeURIComponent(code)}`, {
          credentials: 'same-origin',
        });
        const data = await res.json();
        if (res.status === 503 && data.error === 'DATABASE_NOT_CONFIGURED') {
          setDbUnconfigured(true);
          return;
        }
        if (res.status === 401) {
          handleSessionExpired(data.message);
          return;
        }
        if (!res.ok) {
          setErrorMsg(data.message || 'Gagal memuat nilai siswa.');
          return;
        }
        setSubmissions(data.submissions || []);
        setSummary(data.summary || { totalSubmissions: 0, avgAccuracy: 0, highestScore: 0 });
      } catch {
        setErrorMsg('Gagal terhubung ke server nilai.');
      } finally {
        setLoadingDetail(false);
      }
    },
    [handleSessionExpired]
  );

  useEffect(() => {
    if (authView === 'authenticated' && teacher) {
      fetchAssignments();
    }
  }, [authView, teacher, fetchAssignments]);

  useEffect(() => {
    if (selectedCode && authView === 'authenticated' && teacher) {
      setShowCustomPreview(false);
      fetchSubmissions(selectedCode);
    }
  }, [selectedCode, authView, teacher, fetchSubmissions]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginUsername.trim() || !loginPassword) {
      setErrorMsg('Username dan kata sandi wajib diisi.');
      return;
    }

    setAuthSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/teacher-auth', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'login',
          username: loginUsername.trim(),
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        sound.playEncouragingWrong();
        setErrorMsg(data.message || 'Username atau kata sandi salah.');
        return;
      }

      sound.playPop();
      setTeacher(data.teacher);
      setTeacherName(data.teacher.name || '');
      setAuthView('authenticated');
      setLoginPassword('');
    } catch {
      setErrorMsg('Gagal menghubungi server login.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUsername = regUsername.trim().toLowerCase();
    if (regName.trim().length < 2) {
      setErrorMsg('Nama guru minimal 2 karakter.');
      return;
    }
    if (!/^[a-z0-9._-]{3,32}$/.test(cleanUsername)) {
      setErrorMsg('Username harus 3–32 karakter (huruf, angka, titik, strip, atau underscore, tanpa spasi).');
      return;
    }
    if (regPassword.length < 6) {
      setErrorMsg('Kata sandi minimal 6 karakter.');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setErrorMsg('Konfirmasi kata sandi tidak sama.');
      return;
    }

    setAuthSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/teacher-auth', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'register',
          name: regName.trim(),
          schoolName: regSchool.trim(),
          username: cleanUsername,
          password: regPassword,
          confirmPassword: regConfirmPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        sound.playEncouragingWrong();
        setErrorMsg(data.message || 'Gagal mendaftar akun guru.');
        return;
      }

      sound.playTriumph();
      setTeacher(data.teacher);
      setTeacherName(data.teacher.name || '');
      setAuthView('authenticated');
      setRegPassword('');
      setRegConfirmPassword('');
    } catch {
      setErrorMsg('Gagal menghubungi server pendaftaran.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    sound.playPop();
    try {
      await fetch('/api/teacher-auth', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout' }),
      });
    } catch {
      // ignore network error during logout cleanup
    }
    setTeacher(null);
    setAuthView('auth');
    setSelectedCode(null);
    setAssignments([]);
    setSubmissions([]);
    setShowChangePwPanel(false);
    setErrorMsg(null);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setChangePwMsg(null);
    if (newPwInput.length < 6) {
      setChangePwMsg({ type: 'err', text: 'Kata sandi baru minimal 6 karakter.' });
      return;
    }
    if (newPwInput !== confirmNewPwInput) {
      setChangePwMsg({ type: 'err', text: 'Konfirmasi kata sandi baru tidak cocok.' });
      return;
    }

    setChangingPw(true);
    try {
      const res = await fetch('/api/teacher-auth', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'change_password',
          currentPassword: oldPwInput,
          newPassword: newPwInput,
          confirmNewPassword: confirmNewPwInput,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setChangePwMsg({ type: 'err', text: data.message || 'Gagal mengganti kata sandi.' });
        return;
      }

      sound.playTriumph();
      setOldPwInput('');
      setNewPwInput('');
      setConfirmNewPwInput('');
      setChangePwMsg({ type: 'ok', text: 'Kata sandi akun berhasil diperbarui!' });
    } catch {
      setChangePwMsg({ type: 'err', text: 'Gagal menghubungi server.' });
    } finally {
      setChangingPw(false);
    }
  };

  const validateCustomList = (list: TeacherCustomQuestion[]): string | null => {
    if (list.length === 0) {
      return 'Tambahkan minimal 1 soal custom terlebih dahulu.';
    }
    for (let i = 0; i < list.length; i++) {
      const q = list[i];
      if (!q.question.trim()) {
        return `Pertanyaan Soal Custom #${i + 1} belum diisi.`;
      }
      const trimmedOpts = q.options.map((o) => o.trim());
      if (trimmedOpts.some((o) => !o)) {
        return `Semua 4 pilihan (A, B, C, D) pada Soal Custom #${i + 1} wajib diisi.`;
      }
      if (new Set(trimmedOpts.map((o) => o.toLowerCase())).size !== 4) {
        return `Pilihan A–D pada Soal Custom #${i + 1} tidak boleh ada yang sama persis.`;
      }
    }
    return null;
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !teacherName.trim()) {
      setErrorMsg('Judul tugas dan nama guru wajib diisi.');
      return;
    }

    let payloadCustom: TeacherCustomQuestion[] = [];
    let finalCount = questionCount;
    let finalTimeAttack = isTimeAttack;

    if (questionSource === 'custom' || questionSource === 'mixed') {
      const validationErr = validateCustomList(customQuestions);
      if (validationErr) {
        setErrorMsg(validationErr);
        return;
      }
      payloadCustom = customQuestions.map((q) => ({
        ...q,
        question: q.question.trim(),
        options: [
          q.options[0].trim(),
          q.options[1].trim(),
          q.options[2].trim(),
          q.options[3].trim(),
        ],
        hint: q.hint?.trim() || undefined,
        explanation: q.explanation?.trim() || undefined,
      }));
      finalTimeAttack = false;
      finalCount =
        questionSource === 'custom'
          ? payloadCustom.length
          : Math.max(payloadCustom.length, questionCount);
    }

    setCreating(true);
    setErrorMsg(null);
    setDbUnconfigured(false);
    try {
      const res = await fetch('/api/assignments', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          teacherName: teacherName.trim(),
          difficulty,
          operation,
          questionCount: finalCount,
          isTimeAttack: finalTimeAttack,
          customQuestions: payloadCustom,
        }),
      });
      const data = await res.json();
      if (res.status === 503 && data.error === 'DATABASE_NOT_CONFIGURED') {
        setDbUnconfigured(true);
        return;
      }
      if (res.status === 401) {
        handleSessionExpired(data.message);
        return;
      }
      if (!res.ok) {
        setErrorMsg(data.message || 'Gagal membuat tugas.');
        return;
      }
      sound.playTriumph();
      setNewlyCreated(data.assignment);
      setTitle('');
      setCustomQuestions([]);
      setQuestionSource('auto');
      setAssignments((prev) => [data.assignment, ...prev]);
    } catch {
      setErrorMsg('Gagal menghubungi server API. Fitur Mode Guru aktif di deployment Vercel.');
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteAssignment = async (code: string) => {
    if (!window.confirm(`Hapus tugas ${code} beserta seluruh data nilai siswanya?`)) return;
    sound.playPop();
    try {
      const res = await fetch(`/api/assignments?code=${encodeURIComponent(code)}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      if (res.status === 401) {
        const d = await res.json();
        handleSessionExpired(d.message);
        return;
      }
      if (res.ok) {
        setAssignments((prev) => prev.filter((a) => a.code !== code));
        if (selectedCode === code) {
          setSelectedCode(null);
          setSubmissions([]);
        }
      }
    } catch {
      setErrorMsg('Gagal menghapus tugas.');
    }
  };

  const handleExportCsv = () => {
    if (!selectedCode || submissions.length === 0) return;
    sound.playPop();
    const headers = ['No', 'Nama Siswa', 'Kelas', 'Skor', 'Benar', 'Total Soal', 'Akurasi (%)', 'Waktu (detik)', 'Waktu Kumpul', 'Soal Salah'];
    const escapeCsv = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
    const rows = submissions.map((s, idx) => [
      idx + 1,
      s.studentName,
      s.studentClass || '-',
      s.score,
      s.correctCount,
      s.totalQuestions,
      s.accuracy,
      s.timeSeconds,
      new Date(s.submittedAt).toLocaleString('id-ID'),
      s.wrongQuestions.join(' | '),
    ]);
    const csv = [headers.map(escapeCsv).join(','), ...rows.map((r) => r.map(escapeCsv).join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nilai-${selectedCode}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // =========================================================================
  // 1. LOADING VIEW
  // =========================================================================
  if (authView === 'loading') {
    return (
      <div className="w-full max-w-md mx-auto my-6 p-8 bg-white rounded-3xl border-2 border-slate-200 border-b-4 text-center space-y-3">
        <div className="w-10 h-10 mx-auto rounded-full border-4 border-sky-200 border-t-[#1CB0F6] animate-spin" />
        <p className="font-fun text-sm font-black text-slate-700">
          Memeriksa sesi akun Guru...
        </p>
      </div>
    );
  }

  // =========================================================================
  // 2. DB UNCONFIGURED VIEW
  // =========================================================================
  if (authView === 'db_unconfigured') {
    return (
      <div className="w-full max-w-lg mx-auto my-6 p-6 bg-white rounded-3xl border-2 border-amber-300 border-b-4 space-y-4">
        <div className="flex items-start gap-3">
          <Database className="w-7 h-7 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm text-amber-950">
            <h2 className="font-fun text-lg font-black">Database Neon Postgres Belum Terhubung</h2>
            <p className="font-semibold">
              Hubungkan Neon Postgres pada proyek Vercel Anda agar akun guru, soal custom, dan nilai siswa tersimpan aman.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            sound.playPop();
            onBackToStudentMode();
          }}
          className="w-full py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 font-fun font-black text-xs text-slate-700 flex items-center justify-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Mode Siswa</span>
        </button>
      </div>
    );
  }

  // =========================================================================
  // 3. MULTI-TEACHER LOGIN & REGISTER GATE
  // =========================================================================
  if (authView === 'auth' || !teacher) {
    return (
      <div className="w-full max-w-md mx-auto my-4 p-5 sm:p-6 bg-white rounded-3xl border-2 border-slate-200 border-b-4 space-y-5">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-sky-100 text-[#1CB0F6] flex items-center justify-center">
            <GraduationCap className="w-7 h-7" />
          </div>
          <h2 className="font-fun text-2xl font-black text-slate-800">
            Portal Akun Guru
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
            Setiap guru memiliki dashboard, bank soal custom, link tugas, dan daftar nilai siswanya sendiri.
          </p>
        </div>

        {/* Switcher Masuk vs Daftar Guru Baru */}
        <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-2xl border-2 border-slate-200 gap-1">
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setAuthTab('login');
              setErrorMsg(null);
            }}
            className={`min-h-[42px] rounded-xl font-fun font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              authTab === 'login'
                ? 'bg-white text-[#1CB0F6] shadow-2xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <LogIn className="w-4 h-4" />
            <span>Masuk</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setAuthTab('register');
              setErrorMsg(null);
            }}
            className={`min-h-[42px] rounded-xl font-fun font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              authTab === 'register'
                ? 'bg-white text-[#58CC02] shadow-2xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Daftar Guru Baru</span>
          </button>
        </div>

        {authTab === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-3.5">
            <div>
              <label className="block font-fun text-xs font-black text-slate-700 mb-1">
                Username Guru *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={loginUsername}
                  onChange={(e) => {
                    setLoginUsername(e.target.value);
                    setErrorMsg(null);
                  }}
                  maxLength={64}
                  placeholder="Contoh: pakumar atau ibu.rina"
                  autoComplete="username"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  className="w-full min-h-[46px] pl-10 pr-4 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-[#1CB0F6] focus:bg-white focus:outline-hidden font-bold text-sm"
                  autoFocus
                />
              </div>
            </div>

            <div>
              <label className="block font-fun text-xs font-black text-slate-700 mb-1">
                Kata Sandi *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => {
                    setLoginPassword(e.target.value);
                    setErrorMsg(null);
                  }}
                  placeholder="Masukkan kata sandi"
                  autoComplete="current-password"
                  className="w-full min-h-[46px] pl-10 pr-4 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-[#1CB0F6] focus:bg-white focus:outline-hidden font-bold text-sm"
                />
              </div>
            </div>

            {errorMsg && <p className="text-xs font-bold text-rose-600">{errorMsg}</p>}

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full min-h-[50px] py-3 px-6 bg-[#1CB0F6] hover:bg-[#149EE0] disabled:opacity-60 border-b-4 border-[#0284C7] active:border-b-0 active:translate-y-1 text-white font-fun font-black text-sm sm:text-base rounded-2xl cursor-pointer transition-all"
            >
              {authSubmitting ? 'MEMERIKSA AKUN...' : 'MASUK KE DASHBOARD GURU'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-3">
            <div>
              <label className="block font-fun text-xs font-black text-slate-700 mb-1">
                Nama Lengkap Guru *
              </label>
              <input
                type="text"
                value={regName}
                onChange={(e) => {
                  setRegName(e.target.value);
                  setErrorMsg(null);
                }}
                maxLength={60}
                placeholder="Contoh: Ibu Rina / Pak Umar"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-[#58CC02] focus:bg-white focus:outline-hidden font-bold text-sm"
                autoFocus
              />
            </div>

            <div>
              <label className="block font-fun text-xs font-black text-slate-700 mb-1">
                Asal Sekolah <span className="text-slate-400 font-semibold">(Opsional)</span>
              </label>
              <div className="relative">
                <School className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={regSchool}
                  onChange={(e) => setRegSchool(e.target.value)}
                  maxLength={80}
                  placeholder="Contoh: SDN 01 Harapan"
                  className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-[#58CC02] focus:bg-white focus:outline-hidden font-bold text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block font-fun text-xs font-black text-slate-700 mb-1">
                Username Guru *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={regUsername}
                  onChange={(e) => {
                    setRegUsername(e.target.value);
                    setErrorMsg(null);
                  }}
                  maxLength={32}
                  placeholder="Contoh: pakumar atau ibu.rina"
                  autoComplete="username"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-[#58CC02] focus:bg-white focus:outline-hidden font-bold text-sm"
                />
              </div>
              <p className="text-[11px] font-semibold text-slate-400 mt-1">
                Dipakai untuk masuk (3–32 karakter, tanpa spasi).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block font-fun text-xs font-black text-slate-700 mb-1">
                  Kata Sandi (min. 6) *
                </label>
                <input
                  type="password"
                  value={regPassword}
                  onChange={(e) => {
                    setRegPassword(e.target.value);
                    setErrorMsg(null);
                  }}
                  maxLength={64}
                  placeholder="Minimal 6 karakter"
                  autoComplete="new-password"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-[#58CC02] focus:bg-white focus:outline-hidden font-bold text-sm"
                />
              </div>
              <div>
                <label className="block font-fun text-xs font-black text-slate-700 mb-1">
                  Ulangi Sandi *
                </label>
                <input
                  type="password"
                  value={regConfirmPassword}
                  onChange={(e) => {
                    setRegConfirmPassword(e.target.value);
                    setErrorMsg(null);
                  }}
                  maxLength={64}
                  placeholder="Ketik ulang"
                  autoComplete="new-password"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-[#58CC02] focus:bg-white focus:outline-hidden font-bold text-sm"
                />
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2 text-[11px] font-semibold text-emerald-900">
              <ShieldCheck className="w-4 h-4 text-[#58CC02] shrink-0 mt-0.5" />
              <span>
                Setiap guru memiliki dashboard, soal custom, dan data nilai siswa yang terpisah sepenuhnya dari akun guru lain.
              </span>
            </div>

            {errorMsg && <p className="text-xs font-bold text-rose-600">{errorMsg}</p>}

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full min-h-[50px] py-3 px-6 bg-[#58CC02] hover:bg-[#4FB802] disabled:opacity-60 border-b-4 border-[#46A302] active:border-b-0 active:translate-y-1 text-white font-fun font-black text-sm sm:text-base rounded-2xl cursor-pointer transition-all"
            >
              {authSubmitting ? 'MENDAFTARKAN AKUN...' : 'BUAT AKUN & MASUK'}
            </button>
          </form>
        )}

        <button
          type="button"
          onClick={() => {
            sound.playPop();
            onBackToStudentMode();
          }}
          className="w-full py-2 text-xs font-bold text-slate-400 hover:text-slate-700 flex items-center justify-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Mode Siswa</span>
        </button>
      </div>
    );
  }

  // =========================================================================
  // 4. AUTHENTICATED TEACHER DASHBOARD
  // =========================================================================
  const selectedAssignment = assignments.find((a) => a.code === selectedCode) || null;
  const effectiveMixedCount =
    questionSource === 'mixed' ? Math.max(customQuestions.length, questionCount) : questionCount;

  return (
    <div className="w-full max-w-5xl mx-auto my-2 space-y-4">
      {/* Header Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-slate-200 border-b-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#1CB0F6] border-b-4 border-[#0284C7] text-white flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-fun text-xl sm:text-2xl font-black text-slate-800 leading-tight">
              Dashboard Guru
            </h2>
            <p className="text-xs text-slate-500 font-semibold">
              <strong className="text-slate-700">{teacher.name}</strong>
              {' · '}
              {teacher.schoolName ? teacher.schoolName : `@${teacher.username}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setActiveView('list');
              setNewlyCreated(null);
            }}
            className={`min-h-[42px] px-4 py-2 rounded-2xl font-fun font-black text-xs flex items-center gap-1.5 cursor-pointer border-2 transition-all ${
              activeView === 'list'
                ? 'bg-sky-50 border-[#1CB0F6] text-[#1CB0F6]'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            <span>Tugas Saya ({assignments.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setActiveView('create');
              setSelectedCode(null);
              setNewlyCreated(null);
              setErrorMsg(null);
            }}
            className="min-h-[42px] px-4 py-2 rounded-2xl font-fun font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all bg-[#58CC02] hover:bg-[#4FB802] border-b-4 border-[#46A302] text-white"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Buat Tugas</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setShowChangePwPanel((prev) => !prev);
              setChangePwMsg(null);
            }}
            className={`min-h-[42px] px-3 py-2 rounded-2xl border-2 font-fun font-bold text-xs flex items-center gap-1 cursor-pointer ${
              showChangePwPanel
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-slate-50 hover:bg-amber-50 border-slate-200 hover:border-amber-200 text-slate-600'
            }`}
            title="Ubah Kata Sandi"
          >
            <KeyRound className="w-4 h-4" />
            <span className="hidden sm:inline">Ubah Sandi</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="min-h-[42px] px-3 py-2 rounded-2xl bg-slate-50 hover:bg-rose-50 border-2 border-slate-200 hover:border-rose-200 text-slate-500 hover:text-rose-600 font-fun font-bold text-xs flex items-center gap-1 cursor-pointer"
            title="Keluar dari Akun Guru"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </div>

      {/* Inline Change Password Panel */}
      {showChangePwPanel && (
        <form
          onSubmit={handleChangePassword}
          className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-amber-200 border-b-4 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-fun text-sm sm:text-base font-black text-slate-800 flex items-center gap-1.5">
              <KeyRound className="w-4 h-4 text-amber-600" />
              <span>Ganti Kata Sandi (@{teacher.username})</span>
            </h3>
            <button
              type="button"
              onClick={() => setShowChangePwPanel(false)}
              className="text-xs font-bold text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              Tutup
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              type="password"
              value={oldPwInput}
              onChange={(e) => setOldPwInput(e.target.value)}
              placeholder="Kata Sandi Lama *"
              maxLength={64}
              className="min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-amber-400 focus:bg-white focus:outline-hidden text-xs font-bold"
            />
            <input
              type="password"
              value={newPwInput}
              onChange={(e) => setNewPwInput(e.target.value)}
              placeholder="Kata Sandi Baru (min 6) *"
              maxLength={64}
              className="min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-amber-400 focus:bg-white focus:outline-hidden text-xs font-bold"
            />
            <input
              type="password"
              value={confirmNewPwInput}
              onChange={(e) => setConfirmNewPwInput(e.target.value)}
              placeholder="Ulangi Kata Sandi Baru *"
              maxLength={64}
              className="min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-amber-400 focus:bg-white focus:outline-hidden text-xs font-bold"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            {changePwMsg ? (
              <p
                className={`text-xs font-bold ${
                  changePwMsg.type === 'ok' ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                {changePwMsg.text}
              </p>
            ) : (
              <span className="text-[11px] font-semibold text-slate-400">
                Daftar tugas dan nilai siswa di akun ini tetap tersimpan aman.
              </span>
            )}
            <button
              type="submit"
              disabled={changingPw}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-fun font-black text-xs cursor-pointer disabled:opacity-50"
            >
              {changingPw ? 'Menyimpan...' : 'Simpan Sandi Baru'}
            </button>
          </div>
        </form>
      )}

      {/* Database Not Configured Guide */}
      {dbUnconfigured && (
        <div className="p-4 sm:p-5 bg-amber-50 border-2 border-amber-300 rounded-3xl flex items-start gap-3">
          <Database className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-950 space-y-1">
            <p className="font-fun font-black text-base">
              Database Neon Postgres Belum Terhubung di Vercel
            </p>
            <p className="font-semibold">
              Buka dashboard proyek Vercel Anda → tab <strong>Storage</strong> → hubungkan <strong>Neon (Serverless Postgres)</strong> lalu redeploy.
            </p>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="p-3.5 bg-rose-50 border-2 border-rose-200 rounded-2xl flex items-center gap-2 text-xs sm:text-sm font-bold text-rose-800">
          <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* VIEW 1: CREATE ASSIGNMENT FORM */}
      {activeView === 'create' && (
        <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-slate-200 border-b-4 space-y-5">
          {newlyCreated ? (
            <div className="text-center space-y-4 py-2">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 text-[#58CC02] flex items-center justify-center">
                <Check className="w-8 h-8" strokeWidth={3} />
              </div>
              <div>
                <h3 className="font-fun text-2xl font-black text-slate-800">
                  Link Tugas Siap Dibagikan!
                </h3>
                <p className="text-sm text-slate-500 font-semibold mt-1">
                  {newlyCreated.title} · Kode <strong className="text-[#1CB0F6]">{newlyCreated.code}</strong>
                  {(newlyCreated.customQuestions?.length || 0) > 0 && (
                    <span className="ml-2 inline-block px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 text-xs font-black">
                      {newlyCreated.customQuestions!.length} Soal Custom
                    </span>
                  )}
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 border-2 border-slate-200 rounded-2xl font-mono text-xs sm:text-sm text-slate-700 break-all">
                {buildShareUrl(newlyCreated.code)}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopyLink(newlyCreated.code)}
                  className="min-h-[48px] px-5 py-2.5 bg-[#1CB0F6] hover:bg-[#149EE0] border-b-4 border-[#0284C7] text-white font-fun font-black text-sm rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copiedCode === newlyCreated.code ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedCode === newlyCreated.code ? 'LINK TERSALIN!' : 'SALIN LINK'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleShareWhatsApp(newlyCreated)}
                  className="min-h-[48px] px-5 py-2.5 bg-[#58CC02] hover:bg-[#4FB802] border-b-4 border-[#46A302] text-white font-fun font-black text-sm rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>KIRIM KE WHATSAPP</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCode(newlyCreated.code);
                    setActiveView('list');
                    setNewlyCreated(null);
                  }}
                  className="min-h-[48px] px-5 py-2.5 bg-white hover:bg-slate-50 border-2 border-slate-200 border-b-4 border-b-slate-300 text-slate-700 font-fun font-black text-sm rounded-2xl cursor-pointer"
                >
                  PANTAU NILAI
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCreateAssignment} className="space-y-4">
              <h3 className="font-fun text-lg sm:text-xl font-black text-slate-800">
                Buat Paket Tugas Baru
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-fun text-xs font-black text-slate-700 mb-1.5">
                    Judul Tugas *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength={80}
                    placeholder="Contoh: Ulangan Harian Pecahan Kelas 4"
                    className="w-full min-h-[46px] px-3.5 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-[#1CB0F6] focus:bg-white focus:outline-hidden font-bold text-sm"
                  />
                </div>
                <div>
                  <label className="block font-fun text-xs font-black text-slate-700 mb-1.5">
                    Nama Guru yang Tampil ke Siswa *
                  </label>
                  <input
                    type="text"
                    value={teacherName}
                    onChange={(e) => setTeacherName(e.target.value)}
                    maxLength={50}
                    placeholder="Contoh: Ibu Rina / Pak Umar"
                    className="w-full min-h-[46px] px-3.5 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-[#1CB0F6] focus:bg-white focus:outline-hidden font-bold text-sm"
                  />
                </div>
              </div>

              {/* Question Source Switcher */}
              <div className="space-y-1.5">
                <label className="block font-fun text-xs font-black text-slate-700">
                  Sumber Soal Tugas
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(
                    [
                      {
                        id: 'auto',
                        title: 'Soal Otomatis',
                        desc: 'Bank soal adaptif sistem',
                      },
                      {
                        id: 'custom',
                        title: 'Soal Custom Guru',
                        desc: '100% soal buatan Anda',
                      },
                      {
                        id: 'mixed',
                        title: 'Campuran',
                        desc: 'Soal custom + soal otomatis',
                      },
                    ] as const
                  ).map((mode) => {
                    const active = questionSource === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => {
                          sound.playPop();
                          setQuestionSource(mode.id);
                          if (mode.id !== 'auto') {
                            setIsTimeAttack(false);
                          }
                          setErrorMsg(null);
                        }}
                        className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-sky-50 border-[#1CB0F6] text-sky-950'
                            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        <span className="font-fun text-xs sm:text-sm font-black block">
                          {mode.title}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500">
                          {mode.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block font-fun text-xs font-black text-slate-700 mb-1.5">
                    Tingkat Kelas
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                    className="w-full min-h-[46px] px-3.5 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 font-bold text-sm text-slate-800"
                  >
                    {GRADE_OPTIONS.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-fun text-xs font-black text-slate-700 mb-1.5">
                    {questionSource === 'custom' ? 'Kategori Materi' : 'Elemen Kurikulum Merdeka'}
                  </label>
                  <select
                    value={operation}
                    onChange={(e) => setOperation(e.target.value as MathOperation)}
                    className="w-full min-h-[46px] px-3.5 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 font-bold text-sm text-slate-800"
                  >
                    {TOPIC_OPTIONS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-fun text-xs font-black text-slate-700 mb-1.5">
                    {questionSource === 'mixed' ? 'Total Soal (Custom + Auto)' : 'Jumlah Soal & Mode'}
                  </label>
                  {questionSource === 'custom' ? (
                    <div className="min-h-[46px] px-3.5 py-2 rounded-2xl bg-violet-50 border-2 border-violet-200 font-fun font-black text-sm text-violet-900 flex items-center">
                      {customQuestions.length} Soal Custom Guru
                    </div>
                  ) : (
                    <select
                      value={isTimeAttack ? 'time' : String(effectiveMixedCount)}
                      onChange={(e) => {
                        if (e.target.value === 'time') {
                          setIsTimeAttack(true);
                        } else {
                          setIsTimeAttack(false);
                          setQuestionCount(Number(e.target.value));
                        }
                      }}
                      className="w-full min-h-[46px] px-3.5 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 font-bold text-sm text-slate-800"
                    >
                      {[5, 10, 15, 20, 25]
                        .filter((n) => questionSource !== 'mixed' || n >= customQuestions.length)
                        .map((n) => (
                          <option key={n} value={n}>
                            {questionSource === 'mixed'
                              ? `Total ${n} Soal (${customQuestions.length} Custom + ${Math.max(0, n - customQuestions.length)} Auto)`
                              : `${n} Soal (Santai)`}
                          </option>
                        ))}
                      {questionSource === 'auto' && <option value="time">Kilat 60 Detik</option>}
                    </select>
                  )}
                </div>
              </div>

              {(questionSource === 'custom' || questionSource === 'mixed') && (
                <CustomQuestionEditor
                  questions={customQuestions}
                  onChange={setCustomQuestions}
                />
              )}

              <button
                type="submit"
                disabled={creating}
                className="w-full sm:w-auto min-h-[50px] px-7 py-3 bg-[#58CC02] hover:bg-[#4FB802] disabled:opacity-60 border-b-4 border-[#46A302] active:border-b-0 active:translate-y-1 text-white font-fun font-black text-sm sm:text-base rounded-2xl cursor-pointer transition-all"
              >
                {creating ? 'MEMBUAT LINK...' : 'BUAT LINK TUGAS'}
              </button>
            </form>
          )}
        </div>
      )}

      {/* VIEW 2: ASSIGNMENT LIST & STUDENT SUBMISSIONS MONITOR */}
      {activeView === 'list' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left Column: Assignments List */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-4 sm:p-5 border-2 border-slate-200 border-b-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-fun text-base font-black text-slate-800">
                Daftar Tugas Saya
              </h3>
              <button
                type="button"
                onClick={fetchAssignments}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border-2 border-slate-200 text-slate-500 cursor-pointer"
                title="Muat Ulang"
              >
                <RefreshCw className={`w-4 h-4 ${loadingList ? 'animate-spin' : ''}`} />
              </button>
            </div>

            {assignments.length === 0 && !loadingList ? (
              <div className="p-6 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 space-y-2">
                <p className="font-fun text-sm font-black text-slate-600">
                  Belum ada tugas di akun Anda
                </p>
                <p className="text-xs text-slate-400 font-semibold">
                  Klik tombol &ldquo;Buat Tugas&rdquo; untuk membuat link latihan pertama kelas Anda.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {assignments.map((a) => {
                  const isSelected = selectedCode === a.code;
                  const customLen = a.customQuestions?.length || 0;
                  const autoLen = Math.max(0, a.questionCount - customLen);

                  return (
                    <div
                      key={a.code}
                      onClick={() => {
                        sound.playPop();
                        setSelectedCode(a.code);
                      }}
                      className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-sky-50 border-[#1CB0F6]'
                          : 'bg-white hover:bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[11px] font-mono font-black text-[#1CB0F6]">
                              {a.code}
                            </span>
                            {customLen > 0 && (
                              <span className="px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 font-fun text-[10px] font-black">
                                {autoLen === 0 ? `${customLen} Custom` : `${customLen} Custom + ${autoLen} Auto`}
                              </span>
                            )}
                          </div>
                          <h4 className="font-fun text-sm font-black text-slate-800 truncate">
                            {a.title}
                          </h4>
                          <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
                            {GRADE_LABEL_MAP[a.difficulty] || a.difficulty} · {TOPIC_LABEL_MAP[a.operation] || a.operation}
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-fun text-xs font-black shrink-0">
                          {a.submissionCount ?? 0} siswa
                        </span>
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopyLink(a.code);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                          >
                            {copiedCode === a.code ? <Check className="w-3 h-3 text-[#58CC02]" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedCode === a.code ? 'Disalin' : 'Salin Link'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleShareWhatsApp(a);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                          >
                            <Share2 className="w-3 h-3" />
                            <span>WA</span>
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteAssignment(a.code);
                          }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="Hapus Tugas"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Submissions Monitor Table */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-4 sm:p-5 border-2 border-slate-200 border-b-4 space-y-4">
            {!selectedAssignment ? (
              <div className="py-12 text-center text-slate-400 space-y-2">
                <Users className="w-10 h-10 mx-auto opacity-40" />
                <p className="font-fun text-sm font-bold text-slate-500">
                  Pilih salah satu tugas di sebelah kiri untuk memantau nilai siswa.
                </p>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-100">
                  <div>
                    <span className="text-xs font-mono font-black text-[#1CB0F6]">
                      {selectedAssignment.code}
                    </span>
                    <h3 className="font-fun text-lg font-black text-slate-800">
                      {selectedAssignment.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {(selectedAssignment.customQuestions?.length || 0) > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          sound.playPop();
                          setShowCustomPreview((prev) => !prev);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-violet-50 hover:bg-violet-100 border-2 border-violet-200 text-violet-800 font-fun font-bold text-xs flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>
                          {showCustomPreview
                            ? 'Tutup Soal Custom'
                            : `Lihat Soal Custom (${selectedAssignment.customQuestions!.length})`}
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => fetchSubmissions(selectedAssignment.code)}
                      className="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border-2 border-slate-200 text-slate-600 font-fun font-bold text-xs flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${loadingDetail ? 'animate-spin' : ''}`} />
                      <span>Refresh</span>
                    </button>
                    <button
                      type="button"
                      disabled={submissions.length === 0}
                      onClick={handleExportCsv}
                      className="px-3 py-1.5 rounded-xl bg-[#58CC02] hover:bg-[#4FB802] disabled:opacity-40 border-b-3 border-[#46A302] text-white font-fun font-black text-xs flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Ekspor CSV</span>
                    </button>
                  </div>
                </div>

                {/* Collapsible Preview of Custom Questions */}
                {showCustomPreview && selectedAssignment.customQuestions && selectedAssignment.customQuestions.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-violet-50/70 border-2 border-violet-200 space-y-2.5">
                    <p className="font-fun text-xs font-black text-violet-900 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" />
                      <span>Daftar Soal Custom ({selectedAssignment.customQuestions.length} Soal)</span>
                    </p>
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                      {selectedAssignment.customQuestions.map((cq, idx) => (
                        <div key={cq.id || idx} className="p-2.5 rounded-xl bg-white border border-violet-200 text-xs">
                          <p className="font-fun font-black text-slate-800">
                            {idx + 1}. {cq.question}
                          </p>
                          <p className="text-emerald-700 font-bold mt-1">
                            Kunci: {['A', 'B', 'C', 'D'][cq.correctIndex]} ({cq.options[cq.correctIndex]})
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Summary Cards */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="p-3 rounded-2xl bg-sky-50 border-2 border-sky-200 text-center">
                    <Users className="w-4 h-4 text-[#1CB0F6] mx-auto mb-1" />
                    <p className="text-[11px] font-bold text-sky-700">Sudah Kumpul</p>
                    <p className="font-fun text-xl font-black text-sky-900 tabular-nums">
                      {summary.totalSubmissions}
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-center">
                    <Award className="w-4 h-4 text-[#58CC02] mx-auto mb-1" />
                    <p className="text-[11px] font-bold text-emerald-700">Rata-Rata Nilai</p>
                    <p className="font-fun text-xl font-black text-emerald-900 tabular-nums">
                      {summary.avgAccuracy}%
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-amber-50 border-2 border-amber-200 text-center">
                    <Trophy className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                    <p className="text-[11px] font-bold text-amber-700">Skor Tertinggi</p>
                    <p className="font-fun text-xl font-black text-amber-900 tabular-nums">
                      {summary.highestScore}
                    </p>
                  </div>
                </div>

                {/* Submissions Table */}
                {submissions.length === 0 ? (
                  <div className="p-8 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 space-y-2">
                    <p className="font-fun text-sm font-black text-slate-600">
                      Belum ada siswa yang mengumpulkan
                    </p>
                    <p className="text-xs text-slate-400 font-semibold">
                      Bagikan link tugas ke grup WhatsApp kelas, lalu klik Refresh untuk melihat nilai masuk.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b-2 border-slate-200 text-slate-500 font-bold">
                          <th className="py-2 pr-2">#</th>
                          <th className="py-2 pr-3">Siswa</th>
                          <th className="py-2 pr-3">Benar</th>
                          <th className="py-2 pr-3">Nilai</th>
                          <th className="py-2 pr-3">Skor</th>
                          <th className="py-2">Waktu</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {submissions.map((s, idx) => (
                          <tr key={s.id} className="hover:bg-slate-50">
                            <td className="py-2.5 pr-2 font-bold text-slate-400">{idx + 1}</td>
                            <td className="py-2.5 pr-3">
                              <p className="font-fun font-black text-slate-800">{s.studentName}</p>
                              {s.studentClass && (
                                <p className="text-[10px] text-slate-400 font-semibold">{s.studentClass}</p>
                              )}
                              {s.wrongQuestions.length > 0 && (
                                <p className="text-[10px] text-rose-600 font-semibold mt-0.5 line-clamp-1">
                                  Salah: {s.wrongQuestions.join(', ')}
                                </p>
                              )}
                            </td>
                            <td className="py-2.5 pr-3 font-bold text-slate-700 tabular-nums">
                              {s.correctCount}/{s.totalQuestions}
                            </td>
                            <td className="py-2.5 pr-3">
                              <span
                                className={`px-2 py-0.5 rounded-lg font-fun font-black tabular-nums ${
                                  s.accuracy >= 80
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : s.accuracy >= 60
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {s.accuracy}%
                              </span>
                            </td>
                            <td className="py-2.5 pr-3 font-fun font-black text-slate-800 tabular-nums">
                              {s.score}
                            </td>
                            <td className="py-2.5 text-slate-500 font-semibold whitespace-nowrap">
                              {s.timeSeconds}d ·{' '}
                              {new Date(s.submittedAt).toLocaleTimeString('id-ID', {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
