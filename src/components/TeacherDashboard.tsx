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
} from 'lucide-react';
import {
  AssignmentSubmission,
  DifficultyLevel,
  MathOperation,
  TeacherAssignment,
} from '../types/game';
import { sound } from '../utils/sound';

const PIN_SESSION_KEY = 'math_kids_teacher_pin_v1';
const TEACHER_NAME_KEY = 'math_kids_teacher_name_v1';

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
  const [teacherPin, setTeacherPin] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return sessionStorage.getItem(PIN_SESSION_KEY) || '';
  });
  const [pinInput, setPinInput] = useState<string>('');
  const [activeView, setActiveView] = useState<'list' | 'create'>('list');

  // Create form state
  const [title, setTitle] = useState('');
  const [teacherName, setTeacherName] = useState(() => {
    if (typeof window === 'undefined') return '';
    return localStorage.getItem(TEACHER_NAME_KEY) || '';
  });
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('kelas4');
  const [operation, setOperation] = useState<MathOperation>('geometri');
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

  // Status & errors
  const [dbUnconfigured, setDbUnconfigured] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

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
    const text = `Halo anak-anak! Silakan kerjakan tugas matematika "${assignment.title}" (${
      GRADE_LABEL_MAP[assignment.difficulty] || assignment.difficulty
    } · ${TOPIC_LABEL_MAP[assignment.operation] || assignment.operation}) melalui link berikut:\n${url}\n\nKode Tugas: ${
      assignment.code
    } — dari ${assignment.teacherName}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const fetchAssignments = useCallback(async (pin: string) => {
    if (!pin) return;
    setLoadingList(true);
    setErrorMsg(null);
    setDbUnconfigured(false);
    try {
      const res = await fetch('/api/assignments', {
        headers: { 'x-teacher-pin': pin },
      });
      const data = await res.json();
      if (res.status === 503 && data.error === 'DATABASE_NOT_CONFIGURED') {
        setDbUnconfigured(true);
        setAssignments([]);
        return;
      }
      if (!res.ok) {
        setErrorMsg(data.message || 'Gagal memuat daftar tugas.');
        return;
      }
      setAssignments(data.assignments || []);
    } catch {
      setErrorMsg('API server tidak terjangkau. Pastikan dijalankan di Vercel (bukan dev statis biasa).');
    } finally {
      setLoadingList(false);
    }
  }, []);

  const fetchSubmissions = useCallback(async (code: string, pin: string) => {
    setLoadingDetail(true);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/submissions?code=${encodeURIComponent(code)}`, {
        headers: { 'x-teacher-pin': pin },
      });
      const data = await res.json();
      if (res.status === 503 && data.error === 'DATABASE_NOT_CONFIGURED') {
        setDbUnconfigured(true);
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
  }, []);

  useEffect(() => {
    if (teacherPin) {
      fetchAssignments(teacherPin);
    }
  }, [teacherPin, fetchAssignments]);

  useEffect(() => {
    if (selectedCode && teacherPin) {
      fetchSubmissions(selectedCode, teacherPin);
    }
  }, [selectedCode, teacherPin, fetchSubmissions]);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pinInput.trim();
    if (cleaned.length < 4) {
      setErrorMsg('PIN Guru minimal 4 angka/karakter.');
      return;
    }
    sound.playPop();
    sessionStorage.setItem(PIN_SESSION_KEY, cleaned);
    setTeacherPin(cleaned);
    setPinInput('');
    setErrorMsg(null);
  };

  const handleLogoutPin = () => {
    sound.playPop();
    sessionStorage.removeItem(PIN_SESSION_KEY);
    setTeacherPin('');
    setSelectedCode(null);
    setAssignments([]);
    setSubmissions([]);
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !teacherName.trim()) {
      setErrorMsg('Judul tugas dan nama guru wajib diisi.');
      return;
    }
    setCreating(true);
    setErrorMsg(null);
    setDbUnconfigured(false);
    try {
      localStorage.setItem(TEACHER_NAME_KEY, teacherName.trim());
      const res = await fetch('/api/assignments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          teacherName: teacherName.trim(),
          teacherPin,
          difficulty,
          operation,
          questionCount,
          isTimeAttack,
        }),
      });
      const data = await res.json();
      if (res.status === 503 && data.error === 'DATABASE_NOT_CONFIGURED') {
        setDbUnconfigured(true);
        return;
      }
      if (!res.ok) {
        setErrorMsg(data.message || 'Gagal membuat tugas.');
        return;
      }
      sound.playTriumph();
      setNewlyCreated(data.assignment);
      setTitle('');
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
        headers: { 'x-teacher-pin': teacherPin },
      });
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

  // PIN Entry Gate
  if (!teacherPin) {
    return (
      <div className="w-full max-w-md mx-auto my-4 p-6 bg-white rounded-3xl border-2 border-slate-200 border-b-4 space-y-5">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-sky-100 text-[#1CB0F6] flex items-center justify-center">
            <GraduationCap className="w-7 h-7" />
          </div>
          <h2 className="font-fun text-2xl font-black text-slate-800">
            Mode Guru
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
            Buat kode &amp; link tugas untuk siswa, lalu pantau nilai yang masuk secara real-time.
          </p>
        </div>

        <form onSubmit={handlePinSubmit} className="space-y-3.5">
          <div>
            <label className="block font-fun text-xs font-black text-slate-700 mb-1.5">
              Masukkan PIN Guru Anda (4–8 karakter)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setErrorMsg(null);
                }}
                maxLength={12}
                placeholder="Buat PIN baru atau masukkan PIN Anda"
                className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-[#1CB0F6] focus:bg-white focus:outline-hidden font-bold text-sm text-slate-800"
                autoFocus
              />
            </div>
            <p className="text-[11px] text-slate-400 font-semibold mt-1.5">
              Gunakan PIN yang sama kapan saja untuk membuka daftar tugas dan nilai kelas Anda.
            </p>
            {errorMsg && <p className="text-xs font-bold text-rose-600 mt-1">{errorMsg}</p>}
          </div>

          <button
            type="submit"
            className="w-full min-h-[50px] py-3 px-6 bg-[#1CB0F6] hover:bg-[#149EE0] border-b-4 border-[#0284C7] active:border-b-0 active:translate-y-1 text-white font-fun font-black text-sm sm:text-base rounded-2xl cursor-pointer transition-all"
          >
            MASUK DASHBOARD GURU
          </button>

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
        </form>
      </div>
    );
  }

  const selectedAssignment = assignments.find((a) => a.code === selectedCode) || null;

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
              Buat tugas, bagikan link ke siswa, dan pantau hasil langsung.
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
            <span>Daftar Tugas ({assignments.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setActiveView('create');
              setSelectedCode(null);
              setNewlyCreated(null);
            }}
            className={`min-h-[42px] px-4 py-2 rounded-2xl font-fun font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all ${
              activeView === 'create'
                ? 'bg-[#58CC02] border-b-4 border-[#46A302] text-white'
                : 'bg-[#58CC02] hover:bg-[#4FB802] border-b-4 border-[#46A302] text-white'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Buat Tugas</span>
          </button>

          <button
            type="button"
            onClick={handleLogoutPin}
            className="min-h-[42px] px-3 py-2 rounded-2xl bg-slate-50 hover:bg-rose-50 border-2 border-slate-200 hover:border-rose-200 text-slate-500 hover:text-rose-600 font-fun font-bold text-xs flex items-center gap-1 cursor-pointer"
            title="Ganti PIN Guru"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Ganti PIN</span>
          </button>
        </div>
      </div>

      {/* Database Not Configured Guide */}
      {dbUnconfigured && (
        <div className="p-4 sm:p-5 bg-amber-50 border-2 border-amber-300 rounded-3xl flex items-start gap-3">
          <Database className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-950 space-y-1">
            <p className="font-fun font-black text-base">
              Database Neon Postgres Belum Terhubung di Vercel
            </p>
            <p className="font-semibold">
              Buka dashboard proyek Vercel Anda → tab <strong>Storage</strong> → <strong>Create Database</strong> → pilih <strong>Neon (Serverless Postgres)</strong> → hubungkan ke proyek <code>petualangan_matematika</code> lalu redeploy. Tabel tugas &amp; nilai akan dibuat otomatis pada akses pertama!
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
                    placeholder="Contoh: Latihan Bangun Datar Kelas 4"
                    className="w-full min-h-[46px] px-3.5 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-[#1CB0F6] focus:bg-white focus:outline-hidden font-bold text-sm"
                  />
                </div>
                <div>
                  <label className="block font-fun text-xs font-black text-slate-700 mb-1.5">
                    Nama Guru *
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
                    Elemen Kurikulum Merdeka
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
                    Jumlah Soal &amp; Mode
                  </label>
                  <div className="flex items-center gap-2">
                    <select
                      value={isTimeAttack ? 'time' : String(questionCount)}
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
                      <option value="5">5 Soal (Santai)</option>
                      <option value="10">10 Soal (Santai)</option>
                      <option value="15">15 Soal (Santai)</option>
                      <option value="20">20 Soal (Santai)</option>
                      <option value="time">Kilat 60 Detik</option>
                    </select>
                  </div>
                </div>
              </div>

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
                onClick={() => fetchAssignments(teacherPin)}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border-2 border-slate-200 text-slate-500 cursor-pointer"
                title="Muat Ulang"
              >
                <RefreshCw className={`w-4 h-4 ${loadingList ? 'animate-spin' : ''}`} />
              </button>
            </div>

            {assignments.length === 0 && !loadingList ? (
              <div className="p-6 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 space-y-2">
                <p className="font-fun text-sm font-black text-slate-600">
                  Belum ada tugas untuk PIN ini
                </p>
                <p className="text-xs text-slate-400 font-semibold">
                  Klik tombol &ldquo;Buat Tugas&rdquo; untuk membuat link latihan kelas pertama Anda.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {assignments.map((a) => {
                  const isSelected = selectedCode === a.code;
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
                          <span className="text-[11px] font-mono font-black text-[#1CB0F6]">
                            {a.code}
                          </span>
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

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fetchSubmissions(selectedAssignment.code, teacherPin)}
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
