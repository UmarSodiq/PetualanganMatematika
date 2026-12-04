import React, { useState } from 'react';
import {
  Check,
  Copy,
  FileText,
  Lightbulb,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { TeacherCustomQuestion } from '../types/game';
import { parseBulkCustomQuestions } from '../utils/customQuestionAdapter';
import { sound } from '../utils/sound';

interface CustomQuestionEditorProps {
  questions: TeacherCustomQuestion[];
  onChange: (next: TeacherCustomQuestion[]) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const SAMPLE_TEMPLATES: Omit<TeacherCustomQuestion, 'id'>[] = [
  {
    question:
      'Ibu membeli 3 kg apel dan 500 gram jeruk di pasar. Berapa gram total berat belanjaan Ibu seluruhnya?',
    options: ['3.500 gram', '350 gram', '800 gram', '3.050 gram'],
    correctIndex: 0,
    hint: 'Ubah satuan kilogram ke gram terlebih dahulu: 1 kg = 1.000 gram.',
    explanation: '3 kg = 3.000 gram. Jadi total berat = 3.000 + 500 = 3.500 gram.',
  },
  {
    question:
      'Di sebuah kantong terdapat 4 kelereng merah dan 4 kelereng biru. Jika diambil 1 kelereng secara acak, bagaimana peluang terambil merah dibanding biru?',
    options: ['Sama besar', 'Pasti merah', 'Tidak mungkin', 'Lebih kecil'],
    correctIndex: 0,
    hint: 'Bandingkan banyak kelereng merah dan kelereng biru di dalam kantong.',
    explanation: 'Karena jumlah merah (4) sama dengan biru (4), peluang terambil keduanya sama besar.',
  },
  {
    question:
      'Panjang sebuah halaman berbentuk persegi panjang adalah 12 m dan lebarnya 8 m. Berapa meter keliling halaman tersebut?',
    options: ['40 m', '96 m', '20 m', '24 m'],
    correctIndex: 0,
    hint: 'Keliling persegi panjang = 2 × (panjang + lebar).',
    explanation: 'Keliling = 2 × (12 + 8) = 2 × 20 = 40 meter.',
  },
];

function createEmptyQuestion(): TeacherCustomQuestion {
  return {
    id: `q_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    question: '',
    options: ['', '', '', ''],
    correctIndex: 0,
    hint: '',
    explanation: '',
  };
}

export const CustomQuestionEditor: React.FC<CustomQuestionEditorProps> = ({
  questions,
  onChange,
}) => {
  const [showBulkImport, setShowBulkImport] = useState(false);
  const [bulkText, setBulkText] = useState('');
  const [bulkFeedback, setBulkFeedback] = useState<string | null>(null);

  const handleAddQuestion = () => {
    if (questions.length >= 25) return;
    sound.playPop();
    onChange([...questions, createEmptyQuestion()]);
  };

  const handleAddSample = () => {
    if (questions.length >= 25) return;
    sound.playPop();
    const tpl = SAMPLE_TEMPLATES[questions.length % SAMPLE_TEMPLATES.length];
    onChange([
      ...questions,
      {
        ...tpl,
        options: [...tpl.options] as [string, string, string, string],
        id: `sample_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      },
    ]);
  };

  const handleUpdateQuestion = (
    idx: number,
    patch: Partial<TeacherCustomQuestion>
  ) => {
    const next = questions.map((q, i) => (i === idx ? { ...q, ...patch } : q));
    onChange(next);
  };

  const handleUpdateOption = (qIdx: number, optIdx: 0 | 1 | 2 | 3, value: string) => {
    const target = questions[qIdx];
    const nextOptions: [string, string, string, string] = [
      target.options[0],
      target.options[1],
      target.options[2],
      target.options[3],
    ];
    nextOptions[optIdx] = value;
    handleUpdateQuestion(qIdx, { options: nextOptions });
  };

  const handleDuplicate = (idx: number) => {
    if (questions.length >= 25) return;
    sound.playPop();
    const src = questions[idx];
    const copy: TeacherCustomQuestion = {
      ...src,
      id: `dup_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      options: [...src.options] as [string, string, string, string],
    };
    const next = [...questions];
    next.splice(idx + 1, 0, copy);
    onChange(next);
  };

  const handleDelete = (idx: number) => {
    sound.playPop();
    onChange(questions.filter((_, i) => i !== idx));
  };

  const handleApplyBulk = () => {
    sound.playPop();
    const { questions: parsed, skippedLines } = parseBulkCustomQuestions(bulkText);
    if (parsed.length === 0) {
      setBulkFeedback(
        'Belum ada baris yang valid. Gunakan format: Pertanyaan | A | B | C | D | Kunci (A/B/C/D)'
      );
      return;
    }

    const availableSlots = 25 - questions.length;
    const toAdd = parsed.slice(0, availableSlots);
    onChange([...questions, ...toAdd]);
    setBulkText('');
    setShowBulkImport(false);
    setBulkFeedback(
      skippedLines > 0
        ? `Berhasil impor ${toAdd.length} soal (${skippedLines} baris dilewati karena format tidak lengkap).`
        : `Berhasil menambahkan ${toAdd.length} soal custom!`
    );
  };

  return (
    <div className="p-4 rounded-2xl bg-sky-50/70 border-2 border-sky-200 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-fun text-sm sm:text-base font-black text-slate-800 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-[#1CB0F6]" />
            <span>Daftar Soal Custom Guru ({questions.length}/25)</span>
          </h4>
          <p className="text-[11px] font-semibold text-slate-500">
            Ketik soal sendiri atau tempel banyak soal sekaligus agar materi lebih bervariasi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setShowBulkImport((prev) => !prev);
              setBulkFeedback(null);
            }}
            className={`px-3 py-1.5 rounded-xl font-fun text-xs font-black border-2 cursor-pointer ${
              showBulkImport
                ? 'bg-violet-600 border-violet-700 text-white'
                : 'bg-white hover:bg-violet-50 border-violet-200 text-violet-700'
            }`}
          >
            {showBulkImport ? 'Tutup Import Cepat' : 'Import Cepat (Teks)'}
          </button>

          <button
            type="button"
            onClick={handleAddSample}
            disabled={questions.length >= 25}
            className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border-2 border-amber-200 font-fun text-xs font-black text-amber-800 flex items-center gap-1 cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Isi Contoh Soal</span>
          </button>
        </div>
      </div>

      {bulkFeedback && (
        <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
          {bulkFeedback}
        </div>
      )}

      {/* Bulk Import Drawer */}
      {showBulkImport && (
        <div className="p-3.5 rounded-2xl bg-white border-2 border-violet-200 space-y-2.5">
          <div className="space-y-1">
            <p className="font-fun text-xs font-black text-violet-900">
              Tempel Soal (1 baris = 1 soal, dipisah tanda | )
            </p>
            <p className="text-[11px] text-slate-500 font-semibold">
              Format: <code className="bg-slate-100 px-1 rounded">Pertanyaan | Opsi A | Opsi B | Opsi C | Opsi D | Kunci(A-D) | Pembahasan(opsional)</code>
            </p>
          </div>
          <textarea
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            rows={4}
            placeholder={
              'Ibu membeli 2 kg gula pasir. Berapa gram berat gula itu? | 200 g | 2.000 g | 20 g | 20.000 g | B | 1 kg = 1.000 gram, jadi 2 kg = 2.000 g\nHasil dari 15 + 5 × 2 adalah ... | 40 | 35 | 25 | 20 | C | Dahulukan perkalian 5 × 2 = 10'
            }
            className="w-full p-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-violet-500 focus:bg-white focus:outline-hidden text-xs font-mono text-slate-800"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={handleApplyBulk}
              className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-fun text-xs font-black cursor-pointer"
            >
              Tambahkan ke Daftar Soal
            </button>
          </div>
        </div>
      )}

      {/* Individual Question Cards */}
      {questions.length === 0 ? (
        <div className="p-5 rounded-2xl bg-white border-2 border-dashed border-sky-200 text-center space-y-2">
          <p className="text-xs sm:text-sm font-bold text-slate-500">
            Belum ada soal custom. Tambahkan soal pertama Anda atau klik <strong>Isi Contoh Soal</strong>!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {questions.map((q, qIdx) => (
            <div
              key={q.id}
              className="p-4 rounded-2xl bg-white border-2 border-slate-200 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-xl bg-sky-100 text-sky-900 font-fun text-xs font-black">
                  Soal Custom #{qIdx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleDuplicate(qIdx)}
                    disabled={questions.length >= 25}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer disabled:opacity-40"
                    title="Duplikat Soal"
                    aria-label="Duplikat Soal"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(qIdx)}
                    className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer"
                    title="Hapus Soal"
                    aria-label="Hapus Soal"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-fun font-black text-slate-600 mb-1">
                  Pertanyaan *
                </label>
                <textarea
                  value={q.question}
                  onChange={(e) => handleUpdateQuestion(qIdx, { question: e.target.value })}
                  rows={2}
                  maxLength={280}
                  placeholder="Tulis pertanyaan matematika untuk siswa..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-[#1CB0F6] focus:bg-white focus:outline-hidden text-xs sm:text-sm font-bold text-slate-800"
                />
              </div>

              {/* 4 Options with "Benar" radio selector */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-fun font-black text-slate-600">
                  Pilihan Jawaban (klik tombol <strong>Benar</strong> pada kunci jawaban):
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {([0, 1, 2, 3] as const).map((optIdx) => {
                    const isCorrectOpt = q.correctIndex === optIdx;
                    return (
                      <div
                        key={optIdx}
                        className={`flex items-center gap-1.5 p-1.5 rounded-xl border-2 transition-colors ${
                          isCorrectOpt
                            ? 'bg-emerald-50/70 border-[#58CC02]'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-lg font-fun text-xs font-black flex items-center justify-center shrink-0 ${
                            isCorrectOpt
                              ? 'bg-[#58CC02] text-white'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {OPTION_LETTERS[optIdx]}
                        </span>
                        <input
                          type="text"
                          value={q.options[optIdx]}
                          onChange={(e) => handleUpdateOption(qIdx, optIdx, e.target.value)}
                          maxLength={100}
                          placeholder={`Opsi ${OPTION_LETTERS[optIdx]}`}
                          className="flex-1 min-w-0 bg-transparent text-xs font-bold text-slate-800 focus:outline-hidden"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            sound.playPop();
                            handleUpdateQuestion(qIdx, { correctIndex: optIdx });
                          }}
                          className={`px-2 py-1 rounded-lg font-fun text-[10px] font-black shrink-0 flex items-center gap-0.5 cursor-pointer ${
                            isCorrectOpt
                              ? 'bg-[#58CC02] text-white'
                              : 'bg-white border border-slate-200 text-slate-500 hover:bg-emerald-50 hover:text-emerald-700'
                          }`}
                        >
                          {isCorrectOpt && <Check className="w-3 h-3" strokeWidth={3} />}
                          <span>{isCorrectOpt ? 'Benar' : 'Pilih'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Optional Hint & Explanation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="flex items-center gap-1 text-[11px] font-bold text-slate-500 mb-1">
                    <Lightbulb className="w-3 h-3 text-amber-500" />
                    <span>Petunjuk (Opsional)</span>
                  </label>
                  <input
                    type="text"
                    value={q.hint || ''}
                    onChange={(e) => handleUpdateQuestion(qIdx, { hint: e.target.value })}
                    maxLength={200}
                    placeholder="Contoh: Ingat 1 kg = 1.000 gram"
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#1CB0F6] focus:bg-white focus:outline-hidden text-xs font-semibold text-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    Pembahasan Jika Salah (Opsional)
                  </label>
                  <input
                    type="text"
                    value={q.explanation || ''}
                    onChange={(e) => handleUpdateQuestion(qIdx, { explanation: e.target.value })}
                    maxLength={280}
                    placeholder="Langkah singkat penyelesaian..."
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#1CB0F6] focus:bg-white focus:outline-hidden text-xs font-semibold text-slate-700"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {questions.length < 25 && (
        <button
          type="button"
          onClick={handleAddQuestion}
          className="w-full min-h-[44px] py-2 px-4 rounded-2xl bg-white hover:bg-sky-100/70 border-2 border-dashed border-sky-300 text-[#0284C7] font-fun font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Soal Custom Baru</span>
        </button>
      )}
    </div>
  );
};
