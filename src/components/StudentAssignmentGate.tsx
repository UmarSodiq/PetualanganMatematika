import React, { useState } from 'react';
import { Play, BookOpen, UserCheck, AlertCircle, ArrowLeft, Clock, CheckCircle2 } from 'lucide-react';
import { TeacherAssignment } from '../types/game';
import { sound } from '../utils/sound';

const GRADE_LABEL: Record<string, string> = {
  kelas1: 'Kelas 1 SD',
  kelas2: 'Kelas 2 SD',
  kelas3: 'Kelas 3 SD',
  kelas4: 'Kelas 4 SD',
  kelas5: 'Kelas 5 SD',
  kelas6: 'Kelas 6 SD',
  kelas1_2: 'Kelas 1 – 2 SD',
  kelas3_4: 'Kelas 3 – 4 SD',
  kelas5_6: 'Kelas 5 – 6 SD',
};

const TOPIC_LABEL: Record<string, string> = {
  campur: 'Campur 5 Elemen',
  bilangan: 'Bilangan',
  aljabar: 'Aljabar',
  pengukuran: 'Pengukuran',
  geometri: 'Geometri',
  data_peluang: 'Data & Peluang',
  tambah: 'Penjumlahan',
  kurang: 'Pengurangan',
  kali: 'Perkalian',
  bagi: 'Pembagian',
  uang: 'Uang Rupiah (BI)',
  pecahan: 'Pecahan Visual',
  waktu: 'Jam & Waktu',
  bangun_datar: 'Bangun Datar',
  satuan: 'Pengukuran Satuan',
};

interface StudentAssignmentGateProps {
  assignmentCode: string;
  assignment: TeacherAssignment | null;
  loading: boolean;
  error: string | null;
  defaultStudentName: string;
  onStartAssignment: (studentName: string, studentClass: string) => void;
  onCancel: () => void;
}

export const StudentAssignmentGate: React.FC<StudentAssignmentGateProps> = ({
  assignmentCode,
  assignment,
  loading,
  error,
  defaultStudentName,
  onStartAssignment,
  onCancel,
}) => {
  const [studentName, setStudentName] = useState(
    defaultStudentName && defaultStudentName !== 'Adik Juara' && defaultStudentName !== 'Sahabat Pintar'
      ? defaultStudentName
      : ''
  );
  const [studentClass, setStudentClass] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = studentName.trim();
    if (!trimmedName) {
      setValidationError('Tulis nama lengkapmu dulu ya!');
      return;
    }
    setValidationError('');
    sound.playPop();
    onStartAssignment(trimmedName, studentClass.trim());
  };

  if (loading) {
    return (
      <div className="w-full max-w-lg mx-auto my-8 p-8 bg-white rounded-3xl border-2 border-slate-200 border-b-4 text-center space-y-3">
        <div className="w-10 h-10 mx-auto rounded-full border-4 border-sky-200 border-t-[#1CB0F6] animate-spin" />
        <p className="font-fun text-base font-black text-slate-700">
          Memuat tugas <span className="text-[#1CB0F6]">{assignmentCode}</span>...
        </p>
      </div>
    );
  }

  if (error || !assignment) {
    return (
      <div className="w-full max-w-lg mx-auto my-8 p-6 sm:p-8 bg-white rounded-3xl border-2 border-slate-200 border-b-4 text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
          <AlertCircle className="w-7 h-7" />
        </div>
        <div>
          <h2 className="font-fun text-xl font-black text-slate-800">
            Tugas Tidak Dapat Dibuka
          </h2>
          <p className="text-sm text-slate-500 font-semibold mt-1">
            {error || `Kode tugas "${assignmentCode}" tidak ditemukan atau sudah dihapus oleh guru.`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            sound.playPop();
            onCancel();
          }}
          className="min-h-[48px] px-6 py-2.5 bg-[#1CB0F6] hover:bg-[#149EE0] border-b-4 border-[#0284C7] text-white font-fun font-black text-sm rounded-2xl inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Halaman Utama</span>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto my-4 p-5 sm:p-7 bg-white rounded-3xl border-2 border-slate-200 border-b-4 space-y-5 animate-star-pop">
      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border-2 border-sky-200 text-[#1CB0F6] font-fun text-xs font-black">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Tugas Online · {assignment.code}</span>
        </span>
        <h1 className="font-fun text-2xl sm:text-3xl font-black text-slate-800 leading-tight">
          {assignment.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-semibold">
          Dari <strong className="text-slate-700">{assignment.teacherName}</strong>
        </p>
      </div>

      {/* Assignment Metadata Summary */}
      <div className="grid grid-cols-3 gap-2">
        <div className="p-2.5 rounded-2xl bg-slate-50 border-2 border-slate-200 text-center">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Tingkat</p>
          <p className="font-fun text-xs sm:text-sm font-black text-slate-800 mt-0.5">
            {GRADE_LABEL[assignment.difficulty] || assignment.difficulty}
          </p>
        </div>
        <div className="p-2.5 rounded-2xl bg-slate-50 border-2 border-slate-200 text-center">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Materi</p>
          <p className="font-fun text-xs sm:text-sm font-black text-slate-800 mt-0.5 truncate">
            {(assignment.customQuestions?.length || 0) > 0
              ? assignment.customQuestions!.length >= assignment.questionCount
                ? 'Soal Khusus Guru'
                : 'Custom + Otomatis'
              : TOPIC_LABEL[assignment.operation] || assignment.operation}
          </p>
        </div>
        <div className="p-2.5 rounded-2xl bg-slate-50 border-2 border-slate-200 text-center">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Jumlah</p>
          <p className="font-fun text-xs sm:text-sm font-black text-slate-800 mt-0.5 flex items-center justify-center gap-1">
            {assignment.isTimeAttack ? (
              <>
                <Clock className="w-3.5 h-3.5 text-orange-500" />
                <span>60 Detik</span>
              </>
            ) : (
              <span>{assignment.questionCount} Soal</span>
            )}
          </p>
        </div>
      </div>

      {/* Student Identity Form */}
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <label className="block font-fun text-xs sm:text-sm font-black text-slate-700 mb-1.5">
            Nama Lengkap Siswa <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => {
              setStudentName(e.target.value);
              if (validationError) setValidationError('');
            }}
            maxLength={50}
            placeholder="Contoh: Budi Santoso"
            className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-[#1CB0F6] focus:bg-white focus:outline-hidden font-bold text-sm text-slate-800"
            autoFocus
          />
          {validationError && (
            <p className="text-xs font-bold text-rose-600 mt-1">{validationError}</p>
          )}
        </div>

        <div>
          <label className="block font-fun text-xs sm:text-sm font-black text-slate-700 mb-1.5">
            Kelas / No. Absen <span className="text-slate-400 font-semibold">(Opsional)</span>
          </label>
          <input
            type="text"
            value={studentClass}
            onChange={(e) => setStudentClass(e.target.value)}
            maxLength={30}
            placeholder="Contoh: Kelas 4A · Absen 12"
            className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-[#1CB0F6] focus:bg-white focus:outline-hidden font-bold text-sm text-slate-800"
          />
        </div>

        <div className="p-3 rounded-2xl bg-emerald-50 border-2 border-emerald-200 flex items-center gap-2 text-xs font-bold text-emerald-800">
          <CheckCircle2 className="w-4 h-4 text-[#58CC02] shrink-0" />
          <span>Nilai akan otomatis terkirim ke dashboard guru setelah selesai.</span>
        </div>

        <button
          type="submit"
          className="w-full min-h-[54px] py-3.5 px-6 bg-[#58CC02] hover:bg-[#4FB802] border-b-4 border-[#46A302] active:border-b-0 active:translate-y-1 text-white font-fun font-black text-base rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-all"
        >
          <Play className="w-5 h-5 fill-white" />
          <span>MULAI KERJAKAN TUGAS!</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sound.playPop();
            onCancel();
          }}
          className="w-full py-2 text-xs font-bold text-slate-400 hover:text-slate-700 transition-colors cursor-pointer flex items-center justify-center gap-1"
        >
          <UserCheck className="w-3.5 h-3.5" />
          <span>Bukan tugas saya? Kembali ke menu latihan bebas</span>
        </button>
      </form>
    </div>
  );
};
