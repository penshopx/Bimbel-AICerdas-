"use client";

import { useState } from "react";
import Link from "next/link";
import { Jenjang, LevelingOutput, LevelingInput, evaluateLeveling, JENJANG_CONFIG } from "@/types";
import { ThemeToggleInline } from "@/components/ThemeToggle";

interface DiagnosticQuestion {
  id: string;
  area: "literasi" | "numerasi" | "observasi" | "logika";
  question: string;
  context?: string;
  options: string[];
  correct: number;
  level: 1 | 2 | 3;
  explanation?: string;
}

const QUESTIONS_BY_JENJANG: Record<Jenjang, DiagnosticQuestion[]> = {
  TK: [
    { id: "TK-L1", area: "observasi", question: "Gambar mana yang lebih besar?", context: "🐘 Gajah  vs  🐭 Tikus", options: ["Gajah", "Tikus", "Sama besar", "Tidak tahu"], correct: 0, level: 1, explanation: "Gajah adalah hewan yang jauh lebih besar dari tikus." },
    { id: "TK-L2", area: "literasi", question: "Huruf apa yang ada di awal kata 'APEL'?", options: ["P", "A", "L", "E"], correct: 1, level: 1, explanation: "Kata 'APEL' dimulai dengan huruf A." },
    { id: "TK-L3", area: "observasi", question: "Ada 3 apel, 1 dimakan. Berapa apel yang tersisa?", options: ["4", "3", "2", "1"], correct: 2, level: 1, explanation: "3 dikurangi 1 sama dengan 2." },
    { id: "TK-L4", area: "literasi", question: "Gambar kucing, anjing, ikan. Mana yang bisa berenang?", options: ["Kucing", "Anjing", "Ikan", "Semua bisa"], correct: 2, level: 2, explanation: "Ikan hidup di air dan bisa berenang." },
    { id: "TK-N1", area: "numerasi", question: "Berapakah jumlah bintang ini? ⭐⭐⭐⭐⭐", options: ["3", "4", "5", "6"], correct: 2, level: 1, explanation: "Ada 5 bintang di atas." },
    { id: "TK-N2", area: "numerasi", question: "Angka mana yang lebih besar: 7 atau 4?", options: ["4", "7", "Sama", "Tidak tahu"], correct: 1, level: 1, explanation: "7 lebih besar dari 4." },
    { id: "TK-N3", area: "numerasi", question: "Urutan yang benar: 1, 2, ?, 4, 5", options: ["6", "0", "3", "7"], correct: 2, level: 2, explanation: "Urutan angka 1, 2, 3, 4, 5." },
    { id: "TK-L5", area: "observasi", question: "Mana yang berbentuk lingkaran?", context: "🟦 Kotak  🔴 Bola  📐 Segitiga  📏 Garis", options: ["Kotak", "Bola", "Segitiga", "Garis"], correct: 1, level: 2, explanation: "Bola berbentuk lingkaran/bulat." },
    { id: "TK-N4", area: "numerasi", question: "Ada 2 kucing dan 3 anjing. Berapa hewan seluruhnya?", options: ["4", "5", "6", "3"], correct: 1, level: 2, explanation: "2 + 3 = 5 hewan." },
    { id: "TK-L6", area: "logika", question: "Apa yang kita pakai saat hujan agar tidak basah?", options: ["Kacamata", "Payung", "Sepatu", "Topi"], correct: 1, level: 2, explanation: "Payung digunakan untuk melindungi dari hujan." },
  ],
  SD: [
    { id: "SD-L1", area: "literasi", question: "Bacalah: \"Budi pergi ke sekolah setiap pagi. Ia naik sepeda.\" Di mana Budi pergi?", options: ["Ke pasar", "Ke sekolah", "Ke rumah teman", "Ke taman"], correct: 1, level: 1, explanation: "Teks jelas menyebutkan Budi pergi ke sekolah." },
    { id: "SD-L2", area: "literasi", question: "Apa sinonim (persamaan makna) dari kata 'gembira'?", options: ["Sedih", "Senang", "Marah", "Takut"], correct: 1, level: 2, explanation: "Gembira = senang, keduanya menunjukkan perasaan bahagia." },
    { id: "SD-L3", area: "literasi", question: "Kalimat manakah yang menggunakan tanda tanya dengan benar?", options: ["Dia pergi ke pasar?", "Apakah kamu sudah makan?", "Tolong tutup pintunya?", "Hari ini panas sekali?"], correct: 1, level: 2, explanation: "Tanda tanya digunakan setelah kalimat tanya yang dimulai dengan 'apakah'." },
    { id: "SD-L4", area: "literasi", question: "Paragraf: \"Buah-buahan mengandung vitamin. Jeruk mengandung vitamin C. Pisang mengandung vitamin B.\" Apa ide pokok paragraf ini?", options: ["Jeruk mengandung vitamin C", "Pisang mengandung vitamin B", "Buah mengandung vitamin yang bermanfaat", "Makan buah setiap hari"], correct: 2, level: 3, explanation: "Ide pokok adalah pernyataan umum yang mencakup seluruh isi paragraf." },
    { id: "SD-L5", area: "literasi", question: "Antonim (lawan kata) dari 'tinggi' adalah?", options: ["Besar", "Pendek", "Kurus", "Panjang"], correct: 1, level: 1, explanation: "Lawan kata tinggi adalah pendek." },
    { id: "SD-N1", area: "numerasi", question: "Berapa hasil dari 24 + 37?", options: ["51", "61", "71", "60"], correct: 1, level: 1, explanation: "24 + 37 = 61 (4+7=11, tulis 1 simpan 1, 2+3+1=6)." },
    { id: "SD-N2", area: "numerasi", question: "Berapa hasil dari 8 × 7?", options: ["54", "56", "48", "64"], correct: 1, level: 1, explanation: "8 × 7 = 56." },
    { id: "SD-N3", area: "numerasi", question: "Jika x + 5 = 12, berapakah nilai x?", options: ["5", "6", "7", "8"], correct: 2, level: 2, explanation: "x = 12 - 5 = 7." },
    { id: "SD-N4", area: "numerasi", question: "Sebuah persegi panjang panjang 8 cm, lebar 5 cm. Berapakah kelilingnya?", options: ["13 cm", "26 cm", "40 cm", "36 cm"], correct: 1, level: 2, explanation: "K = 2 × (p + l) = 2 × (8 + 5) = 2 × 13 = 26 cm." },
    { id: "SD-N5", area: "numerasi", question: "1/2 + 1/4 = ?", options: ["2/6", "1/6", "3/4", "2/4"], correct: 2, level: 3, explanation: "1/2 = 2/4, jadi 2/4 + 1/4 = 3/4." },
  ],
  SMP: [
    { id: "SMP-L1", area: "literasi", question: "Teks: \"Meski cuaca buruk, pertandingan tetap dilanjutkan. Namun, wasit menghentikannya saat hujan deras turun.\" Apa yang menyebabkan pertandingan dihentikan?", options: ["Wasit tidak hadir", "Hujan deras", "Pemain protes", "Waktu habis"], correct: 1, level: 1, explanation: "Teks menyebutkan wasit menghentikan pertandingan saat hujan deras." },
    { id: "SMP-L2", area: "literasi", question: "Kata yang tepat untuk melengkapi: 'Ia bekerja keras ... mendapat hasil yang memuaskan.'", options: ["tetapi", "sehingga", "walaupun", "karena"], correct: 1, level: 2, explanation: "'Sehingga' menunjukkan akibat dari sebab sebelumnya." },
    { id: "SMP-L3", area: "literasi", question: "Paragraf argumentasi harus berisi?", options: ["Cerita fiksi yang menarik", "Pendapat + alasan + bukti/data", "Langkah-langkah urutan kejadian", "Deskripsi tempat yang detail"], correct: 1, level: 2, explanation: "Argumentasi = klaim + alasan logis + bukti pendukung." },
    { id: "SMP-L4", area: "logika", question: "Jika semua A adalah B, dan semua B adalah C, maka?", options: ["Semua C adalah A", "Semua A adalah C", "Tidak ada hubungan", "Semua B adalah A"], correct: 1, level: 3, explanation: "Silogisme: A⊂B dan B⊂C maka A⊂C." },
    { id: "SMP-L5", area: "literasi", question: "Teks laporan berbeda dari teks narasi karena?", options: ["Menggunakan dialog", "Berisi fakta dan data objektif", "Selalu menggunakan sudut pandang pertama", "Mengandung pesan moral"], correct: 1, level: 3, explanation: "Teks laporan bersifat faktual dan objektif, bukan imajinatif." },
    { id: "SMP-N1", area: "numerasi", question: "Jika 3x - 7 = 14, berapakah nilai x?", options: ["5", "6", "7", "8"], correct: 2, level: 1, explanation: "3x = 14 + 7 = 21, x = 21/3 = 7." },
    { id: "SMP-N2", area: "numerasi", question: "Sebuah lingkaran berjari-jari 7 cm. Luas lingkaran tersebut? (π = 22/7)", options: ["44 cm²", "154 cm²", "88 cm²", "77 cm²"], correct: 1, level: 2, explanation: "L = π × r² = 22/7 × 7² = 22/7 × 49 = 154 cm²." },
    { id: "SMP-N3", area: "numerasi", question: "Jika a:b = 3:5 dan a = 12, berapakah b?", options: ["15", "18", "20", "25"], correct: 2, level: 2, explanation: "12/b = 3/5, b = 12 × 5/3 = 20." },
    { id: "SMP-N4", area: "numerasi", question: "Dalam kotak ada 30 bola: 12 merah, 8 biru, sisanya hijau. Peluang terambil bola hijau?", options: ["10/30", "8/30", "12/30", "1/3"], correct: 0, level: 2, explanation: "Hijau = 30-12-8 = 10. P(hijau) = 10/30 = 1/3." },
    { id: "SMP-N5", area: "numerasi", question: "Nilai rata-rata dari 6, 8, 10, 12, 14 adalah?", options: ["9", "10", "11", "12"], correct: 1, level: 3, explanation: "Rata-rata = (6+8+10+12+14)/5 = 50/5 = 10." },
  ],
  SMA: [
    { id: "SMA-L1", area: "literasi", question: "Teks: \"Polusi udara meningkat 30% sejak 2015. Namun, pemerintah baru merespons pada 2022.\" Teknik penulisan yang digunakan?", options: ["Narasi kronologis", "Argumentasi kausal dengan data", "Deskripsi spasial", "Persuasi emosional"], correct: 1, level: 2, explanation: "Teks menggunakan data statistik untuk membangun argumen kausalitas." },
    { id: "SMA-L2", area: "literasi", question: "Kalimat manakah yang mengandung logika fallacy (kekeliruan logika)?", options: ["Semua politisi pernah berbohong, jadi tidak ada yang dapat dipercaya", "Data menunjukkan vaksin mengurangi risiko penyakit berat", "Studi dari 10.000 subjek menemukan korelasi antara tidur dan produktivitas", "Ahli kesehatan merekomendasikan konsumsi buah setiap hari"], correct: 0, level: 3, explanation: "Ini adalah 'hasty generalization' — generalisasi berlebihan dari premis yang tidak cukup kuat." },
    { id: "SMA-L3", area: "logika", question: "P₁: Jika hujan, jalanan basah. P₂: Jalanan basah. Kesimpulan apa yang valid?", options: ["Pasti hujan", "Belum tentu hujan (ada sebab lain)", "Tidak mungkin hujan", "Jalanan tidak basah"], correct: 1, level: 3, explanation: "Fallacy of affirming the consequent: jalanan bisa basah karena sebab lain (got kebocoran pipa, dll)." },
    { id: "SMA-L4", area: "literasi", question: "Dalam penulisan esai ilmiah, fungsi 'thesis statement' adalah?", options: ["Memberikan latar belakang sejarah", "Menyatakan klaim utama yang akan dibuktikan", "Mencantumkan semua referensi", "Merangkum kesimpulan"], correct: 1, level: 2, explanation: "Thesis statement adalah pernyataan sentral yang menjadi arah seluruh esai." },
    { id: "SMA-L5", area: "literasi", question: "Inferensi terbaik dari: 'Negara X memiliki GDP tinggi namun indeks kebahagiaan rendah' adalah?", options: ["GDP tidak relevan", "Kebahagiaan ditentukan faktor selain kekayaan saja", "Negara X pasti korup", "Indeks kebahagiaan tidak akurat"], correct: 1, level: 3, explanation: "Inferensi yang valid: kekayaan ekonomi saja tidak cukup untuk kebahagiaan." },
    { id: "SMA-N1", area: "numerasi", question: "Akar-akar persamaan x² - 5x + 6 = 0 adalah?", options: ["x=1, x=6", "x=2, x=3", "x=-2, x=-3", "x=1, x=-6"], correct: 1, level: 1, explanation: "Faktorkan: (x-2)(x-3)=0, jadi x=2 atau x=3." },
    { id: "SMA-N2", area: "numerasi", question: "log₂(32) = ?", options: ["4", "5", "6", "8"], correct: 1, level: 2, explanation: "2⁵ = 32, jadi log₂(32) = 5." },
    { id: "SMA-N3", area: "numerasi", question: "Turunan dari f(x) = 3x² + 2x - 1 adalah?", options: ["6x + 2", "3x + 2", "6x - 1", "x² + 2"], correct: 0, level: 2, explanation: "f'(x) = 2×3x + 2 = 6x + 2." },
    { id: "SMA-N4", area: "numerasi", question: "Jika sin θ = 3/5 dan θ di kuadran I, nilai cos θ = ?", options: ["4/5", "3/4", "5/4", "3/5"], correct: 0, level: 2, explanation: "cos θ = √(1-sin²θ) = √(1-9/25) = √(16/25) = 4/5." },
    { id: "SMA-N5", area: "numerasi", question: "Dari 5 orang akan dipilih 2 sebagai ketua dan wakil. Berapa banyak cara pemilihan?", options: ["10", "20", "25", "30"], correct: 1, level: 3, explanation: "P(5,2) = 5!/(5-2)! = 5×4 = 20 cara (urutan diperhitungkan)." },
  ],
  SMK: [
    { id: "SMK-L1", area: "literasi", question: "Memo bisnis berbeda dari surat resmi karena?", options: ["Memo lebih panjang dan formal", "Memo singkat, internal, untuk komunikasi cepat antar departemen", "Memo selalu menggunakan bahasa Inggris", "Memo tidak perlu tanda tangan"], correct: 1, level: 1, explanation: "Memo adalah komunikasi internal yang singkat dan langsung." },
    { id: "SMK-L2", area: "literasi", question: "Laporan kerja praktek harus mengandung?", options: ["Fiksi kreatif dan opini pribadi", "Latar belakang, pelaksanaan, hasil, kesimpulan berbasis fakta", "Hanya foto dokumentasi kegiatan", "Review produk perusahaan"], correct: 1, level: 2, explanation: "Laporan kerja praktek adalah dokumen faktual dan sistematis." },
    { id: "SMK-L3", area: "logika", question: "SOP (Standard Operating Procedure) dibuat agar?", options: ["Pekerjaan terlihat lebih profesional", "Proses kerja konsisten, terstandar, dan dapat diaudit", "Karyawan baru tidak perlu pelatihan", "Manajer tidak perlu memantau"], correct: 1, level: 2, explanation: "SOP memastikan konsistensi kualitas dan keselamatan kerja." },
    { id: "SMK-L4", area: "logika", question: "Dalam K3 (Keselamatan Kerja), APD singkatan dari?", options: ["Alat Pengukur Data", "Alat Pelindung Diri", "Aturan Penggunaan Dana", "Analisis Potensi Dampak"], correct: 1, level: 1, explanation: "APD = Alat Pelindung Diri, wajib dipakai untuk keselamatan kerja." },
    { id: "SMK-L5", area: "literasi", question: "Dalam presentasi bisnis, slide yang baik menggunakan prinsip?", options: ["Teks penuh dan detail agar lengkap", "Poin-poin kunci singkat + visual pendukung", "Animasi sebanyak mungkin", "Font kecil agar muat banyak informasi"], correct: 1, level: 2, explanation: "Slide efektif: singkat, visual, dan mendukung pembicara bukan menggantikannya." },
    { id: "SMK-N1", area: "numerasi", question: "Modal Rp 10.000.000, bunga 12% per tahun. Bunga setelah 6 bulan?", options: ["Rp 600.000", "Rp 1.200.000", "Rp 6.000.000", "Rp 720.000"], correct: 0, level: 1, explanation: "Bunga = 10.000.000 × 12% × 6/12 = 10.000.000 × 0,06 = 600.000." },
    { id: "SMK-N2", area: "numerasi", question: "Laba kotor = Pendapatan - HPP. Jika pendapatan Rp 50 juta dan HPP Rp 32 juta, laba kotor?", options: ["Rp 18 juta", "Rp 82 juta", "Rp 32 juta", "Rp 50 juta"], correct: 0, level: 1, explanation: "Laba Kotor = 50 - 32 = 18 juta." },
    { id: "SMK-N3", area: "numerasi", question: "Break-even point jika biaya tetap Rp 5 juta, harga jual Rp 50.000/unit, biaya variabel Rp 30.000/unit?", options: ["100 unit", "167 unit", "250 unit", "300 unit"], correct: 2, level: 2, explanation: "BEP = Biaya Tetap / (Harga - Biaya Variabel) = 5.000.000 / 20.000 = 250 unit." },
    { id: "SMK-N4", area: "numerasi", question: "Efisiensi mesin = (Output aktual / Output teoritis) × 100%. Jika output aktual 850 unit dari target 1000, efisiensinya?", options: ["85%", "15%", "150%", "117%"], correct: 0, level: 2, explanation: "Efisiensi = (850/1000) × 100% = 85%." },
    { id: "SMK-N5", area: "numerasi", question: "Nilai penyusutan tahunan dengan metode garis lurus: harga beli Rp 24 juta, nilai sisa Rp 4 juta, umur ekonomis 5 tahun?", options: ["Rp 4 juta/tahun", "Rp 4,8 juta/tahun", "Rp 5 juta/tahun", "Rp 3 juta/tahun"], correct: 0, level: 3, explanation: "Penyusutan = (24-4)/5 = 20/5 = Rp 4 juta per tahun." },
  ],
};

const JENJANG_INFO: Record<Jenjang, { icon: string; label: string; color: string; gradient: string; areas: string[]; duration: string }> = {
  TK: { icon: "🧒", label: "TK / PAUD", color: "text-pink-400", gradient: "from-pink-600 to-rose-600", areas: ["Observasi & Logika Sederhana", "Literasi Awal", "Numerasi Dasar"], duration: "5-8 menit" },
  SD: { icon: "📚", label: "Sekolah Dasar", color: "text-blue-400", gradient: "from-blue-600 to-cyan-600", areas: ["Literasi Membaca", "Numerasi & Berhitung"], duration: "8-12 menit" },
  SMP: { icon: "🔬", label: "SMP", color: "text-indigo-400", gradient: "from-indigo-600 to-violet-600", areas: ["Literasi Akademik", "Numerasi & Penalaran"], duration: "10-15 menit" },
  SMA: { icon: "🎓", label: "SMA", color: "text-amber-400", gradient: "from-amber-600 to-orange-600", areas: ["Literasi Kritis & Logika", "Numerasi & Matematika Lanjut"], duration: "12-18 menit" },
  SMK: { icon: "🔧", label: "SMK", color: "text-slate-400", gradient: "from-slate-600 to-zinc-600", areas: ["Literasi Vokasi & Bisnis", "Numerasi Terapan & Keuangan"], duration: "10-15 menit" },
};

const LEVEL_INFO = {
  Intensif: { color: "text-red-400", bg: "bg-red-500/10 border-red-500/30", icon: "🔴", desc: "Perlu penguatan fundamental sebelum lanjut materi baru. Program intensif dengan sesi lebih sering." },
  Penguatan: { color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/30", icon: "🟠", desc: "Sudah ada fondasi tapi perlu diperkuat. Latihan tambahan di kompetensi yang masih lemah." },
  Normal: { color: "text-green-400", bg: "bg-green-500/10 border-green-500/30", icon: "🟢", desc: "Sesuai level jenjang. Ikuti kurikulum standar dengan pengayaan berkala." },
  Pengayaan: { color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/30", icon: "🔵", desc: "Di atas rata-rata! Program pengayaan dan tantangan HOTS untuk terus berkembang." },
};

export default function LevelingPage() {
  const [jenjang, setJenjang] = useState<Jenjang | null>(null);
  const [step, setStep] = useState<"select" | "diagnostic" | "result">("select");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<LevelingOutput | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const questions = jenjang ? QUESTIONS_BY_JENJANG[jenjang] : [];
  const totalQuestions = questions.length;
  const progress = totalQuestions > 0 ? Math.round((currentQuestion / totalQuestions) * 100) : 0;

  const handleStartDiagnostic = () => {
    if (!jenjang) return;
    setStep("diagnostic");
    setCurrentQuestion(0);
    setAnswers({});
    setResult(null);
    setShowExplanation(false);
  };

  const handleAnswer = (questionId: string, answerIndex: number) => {
    const newAnswers = { ...answers, [questionId]: answerIndex };
    setAnswers(newAnswers);
    setShowExplanation(false);

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => setCurrentQuestion((prev) => prev + 1), 400);
    }
  };

  const handleFinish = () => {
    if (!jenjang) return;
    const literasiQ = questions.filter((q) => q.area === "literasi" || q.area === "observasi");
    const numerasiQ = questions.filter((q) => q.area === "numerasi" || q.area === "logika");

    const literasiCorrect = literasiQ.filter((q) => answers[q.id] === q.correct).length;
    const numerasiCorrect = numerasiQ.filter((q) => answers[q.id] === q.correct).length;

    const literasiScore = literasiQ.length > 0 ? Math.round((literasiCorrect / literasiQ.length) * 100) : 0;
    const numerasiScore = numerasiQ.length > 0 ? Math.round((numerasiCorrect / numerasiQ.length) * 100) : 0;

    const input: LevelingInput = {
      administrasi: {
        usia: jenjang === "TK" ? 5 : jenjang === "SD" ? 9 : jenjang === "SMP" ? 13 : jenjang === "SMA" ? 16 : 17,
        riwayat_kelas: jenjang,
        rapor_sebelumnya: "tuntas",
      },
      asesmen_diagnostik: {
        literasi_score: literasiScore,
        numerasi_score: numerasiScore,
      },
      observasi_guru: "kemandirian:3,perhatian:3,partisipasi:3",
    };

    const output = evaluateLeveling(input, jenjang);
    setResult(output);
    setStep("result");
  };

  const jenjangList: Jenjang[] = ["TK", "SD", "SMP", "SMA", "SMK"];
  const currentQ = questions[currentQuestion];
  const isLastQuestion = currentQuestion === questions.length - 1;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-indigo-400">🎓 CerdasAI</Link>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full border border-blue-500/30">Diagnostik & Leveling</span>
            {step === "diagnostic" && jenjang && (
              <span className="text-xs text-neutral-500">{currentQuestion + 1} / {totalQuestions}</span>
            )}
            <ThemeToggleInline />
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-10">

        {/* STEP 1: SELECT JENJANG */}
        {step === "select" && (
          <div>
            <div className="text-center mb-10">
              <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">PLACER Agent — Diagnostik Adaptif</div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-3">Pilih Jenjang untuk Diagnostik</h1>
              <p className="text-sm text-neutral-400 max-w-xl mx-auto">
                Setiap jenjang memiliki soal yang berbeda — dirancang khusus sesuai kompetensi dan kemampuan usia. Hasilnya akan menentukan program belajar yang paling tepat.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
              {jenjangList.map((j) => {
                const info = JENJANG_INFO[j];
                const isSelected = jenjang === j;
                return (
                  <button
                    key={j}
                    onClick={() => setJenjang(j)}
                    className={`text-left p-5 rounded-2xl border-2 transition-all ${
                      isSelected
                        ? "border-indigo-500 bg-indigo-500/15"
                        : "border-neutral-700 bg-neutral-800/40 hover:border-neutral-500 hover:bg-neutral-800/60"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-2xl">{info.icon}</span>
                      {isSelected && <span className="text-xs font-bold text-indigo-400 bg-indigo-500/20 px-2 py-0.5 rounded-full">Dipilih ✓</span>}
                    </div>
                    <div className={`text-sm font-bold mb-1 ${isSelected ? "text-indigo-300" : "text-neutral-100"}`}>{info.label}</div>
                    <div className="text-xs text-neutral-500 mb-2">{info.duration} · {totalQuestions || questions.length || 10} soal</div>
                    <div className="space-y-0.5">
                      {info.areas.map((area) => (
                        <div key={area} className="text-[10px] text-neutral-400 flex items-center gap-1">
                          <span className="w-1 h-1 rounded-full bg-neutral-600" />
                          {area}
                        </div>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {jenjang && (
              <div className="bg-neutral-800/50 border border-neutral-700 rounded-2xl p-5 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{JENJANG_INFO[jenjang].icon}</span>
                  <div>
                    <div className="text-sm font-bold text-neutral-100 mb-1">Diagnostik {JENJANG_INFO[jenjang].label}</div>
                    <div className="text-xs text-neutral-400 mb-2">
                      {QUESTIONS_BY_JENJANG[jenjang].length} soal · Estimasi {JENJANG_INFO[jenjang].duration} · Area: {JENJANG_INFO[jenjang].areas.join(" & ")}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {["Jawab dengan jujur sesuai kemampuan saat ini", "Tidak ada jawaban benar/salah yang 'memalukan'", "Hasil digunakan untuk menentukan program terbaik"].map((tip) => (
                        <div key={tip} className="text-[10px] text-neutral-400 flex items-center gap-1">
                          <span className="text-emerald-400">✓</span> {tip}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="text-center">
              <button
                onClick={handleStartDiagnostic}
                disabled={!jenjang}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-700 disabled:text-neutral-500 disabled:cursor-not-allowed text-white px-10 py-3.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-500/20"
              >
                {jenjang ? `Mulai Diagnostik ${JENJANG_INFO[jenjang].label} →` : "Pilih Jenjang Terlebih Dahulu"}
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: DIAGNOSTIC QUESTIONS */}
        {step === "diagnostic" && currentQ && jenjang && (
          <div>
            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span>{JENJANG_INFO[jenjang].icon} Diagnostik {JENJANG_INFO[jenjang].label}</span>
                <span>{currentQuestion + 1} dari {totalQuestions} soal</span>
              </div>
              <div className="w-full bg-neutral-800 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-500"
                  style={{ width: `${((currentQuestion + 1) / totalQuestions) * 100}%` }}
                />
              </div>
              <div className="flex justify-between mt-1">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 mx-px rounded-full transition-all ${
                      i < currentQuestion ? "bg-indigo-500" : i === currentQuestion ? "bg-blue-400 animate-pulse" : "bg-neutral-700"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Area Badge */}
            <div className="flex items-center gap-2 mb-4">
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                currentQ.area === "literasi" ? "bg-violet-500/20 text-violet-300 border border-violet-500/30" :
                currentQ.area === "numerasi" ? "bg-amber-500/20 text-amber-300 border border-amber-500/30" :
                currentQ.area === "observasi" ? "bg-pink-500/20 text-pink-300 border border-pink-500/30" :
                "bg-teal-500/20 text-teal-300 border border-teal-500/30"
              }`}>
                {currentQ.area === "literasi" ? "📖 Literasi" :
                 currentQ.area === "numerasi" ? "🔢 Numerasi" :
                 currentQ.area === "observasi" ? "👁️ Observasi" :
                 "🧠 Logika"}
              </span>
              <span className={`text-[10px] text-neutral-500`}>Level {currentQ.level}</span>
            </div>

            {/* Question Card */}
            <div className="bg-neutral-800/60 border border-neutral-700 rounded-2xl p-6 mb-5">
              {currentQ.context && (
                <div className="text-center text-2xl mb-4 p-3 bg-neutral-900/50 rounded-xl">
                  {currentQ.context}
                </div>
              )}
              <p className="text-base font-medium text-neutral-100 leading-relaxed">
                {currentQ.question}
              </p>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
              {currentQ.options.map((opt, idx) => {
                const isAnswered = answers[currentQ.id] !== undefined;
                const isSelected = answers[currentQ.id] === idx;
                const isCorrect = idx === currentQ.correct;

                return (
                  <button
                    key={idx}
                    onClick={() => !isAnswered && handleAnswer(currentQ.id, idx)}
                    disabled={isAnswered}
                    className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all border-2 ${
                      !isAnswered
                        ? "border-neutral-700 bg-neutral-800/60 hover:border-indigo-500 hover:bg-indigo-500/10"
                        : isSelected && isCorrect
                          ? "border-green-500 bg-green-500/15 text-green-300"
                          : isSelected && !isCorrect
                            ? "border-red-500 bg-red-500/15 text-red-300"
                            : isCorrect && showExplanation
                              ? "border-green-500/50 bg-green-500/10 text-green-400"
                              : "border-neutral-700 bg-neutral-800/30 text-neutral-500"
                    }`}
                  >
                    <span className="font-bold mr-2 text-neutral-500">{["A", "B", "C", "D"][idx]}.</span>
                    {opt}
                    {isAnswered && isCorrect && <span className="ml-2 text-green-400">✓</span>}
                    {isAnswered && isSelected && !isCorrect && <span className="ml-2 text-red-400">✗</span>}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {answers[currentQ.id] !== undefined && currentQ.explanation && (
              <div className={`rounded-xl p-4 mb-4 text-xs ${
                answers[currentQ.id] === currentQ.correct
                  ? "bg-green-500/10 border border-green-500/30 text-green-300"
                  : "bg-red-500/10 border border-red-500/30 text-red-300"
              }`}>
                <span className="font-bold mr-2">
                  {answers[currentQ.id] === currentQ.correct ? "✓ Benar!" : "✗ Salah."}
                </span>
                {currentQ.explanation}
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <div className="text-xs text-neutral-600">{answeredCount}/{totalQuestions} soal dijawab</div>
              {isLastQuestion ? (
                <button
                  onClick={handleFinish}
                  disabled={answeredCount < totalQuestions}
                  className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-neutral-700 disabled:text-neutral-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all"
                >
                  {answeredCount < totalQuestions ? `Jawab ${totalQuestions - answeredCount} soal lagi` : "Lihat Hasil Diagnostik →"}
                </button>
              ) : (
                answers[currentQ.id] !== undefined && (
                  <button
                    onClick={() => setCurrentQuestion((prev) => prev + 1)}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-all"
                  >
                    Soal Berikutnya →
                  </button>
                )
              )}
            </div>
          </div>
        )}

        {/* STEP 3: RESULTS */}
        {step === "result" && result && jenjang && (
          <div className="space-y-5">
            <div className="text-center">
              <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">Diagnostik Selesai</div>
              <h1 className="text-2xl font-bold mb-1">Hasil Leveling {JENJANG_INFO[jenjang].label}</h1>
              <p className="text-sm text-neutral-400">Berdasarkan {totalQuestions} soal · Analisis oleh PLACER Agent</p>
            </div>

            {/* Level Badge */}
            {(() => {
              const decisionMap: Record<string, keyof typeof LEVEL_INFO> = {
                intensive: "Intensif",
                reinforcement: "Penguatan",
                normal: "Normal",
                enrichment: "Pengayaan",
                acceleration: "Pengayaan",
              };
              const levelKey = decisionMap[result.decision] || "Normal";
              const levelData = LEVEL_INFO[levelKey];
              return (
                <div className={`${levelData.bg} border rounded-2xl p-6 text-center`}>
                  <div className="text-3xl mb-2">{levelData.icon}</div>
                  <div className={`text-2xl font-bold ${levelData.color} mb-1`}>Level: {levelKey}</div>
                  <div className="text-sm text-neutral-300 mb-2">{result.rencana_intervensi}</div>
                  <p className="text-xs text-neutral-400 max-w-sm mx-auto">{levelData.desc}</p>
                </div>
              );
            })()}

            {/* Score Cards */}
            <div className="grid grid-cols-2 gap-3">
              {(() => {
                const literasiQ = questions.filter((q) => q.area === "literasi" || q.area === "observasi");
                const numerasiQ = questions.filter((q) => q.area === "numerasi" || q.area === "logika");
                const lCorrect = literasiQ.filter((q) => answers[q.id] === q.correct).length;
                const nCorrect = numerasiQ.filter((q) => answers[q.id] === q.correct).length;
                const lScore = literasiQ.length > 0 ? Math.round((lCorrect / literasiQ.length) * 100) : 0;
                const nScore = numerasiQ.length > 0 ? Math.round((nCorrect / numerasiQ.length) * 100) : 0;
                return [
                  { label: jenjang === "TK" ? "📖 Literasi & Observasi" : "📖 Literasi", score: lScore, correct: lCorrect, total: literasiQ.length },
                  { label: jenjang === "TK" ? "🔢 Numerasi & Logika" : "🔢 Numerasi", score: nScore, correct: nCorrect, total: numerasiQ.length },
                ].map((area) => (
                  <div key={area.label} className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
                    <div className="text-xs text-neutral-400 mb-2">{area.label}</div>
                    <div className={`text-3xl font-bold mb-1 ${
                      area.score >= 75 ? "text-green-400" : area.score >= 55 ? "text-yellow-400" : "text-red-400"
                    }`}>{area.score}<span className="text-sm font-normal text-neutral-500">%</span></div>
                    <div className="w-full bg-neutral-700 rounded-full h-1.5 mb-2">
                      <div className={`h-1.5 rounded-full ${
                        area.score >= 75 ? "bg-green-400" : area.score >= 55 ? "bg-yellow-400" : "bg-red-400"
                      }`} style={{ width: `${area.score}%` }} />
                    </div>
                    <div className="text-[10px] text-neutral-500">{area.correct}/{area.total} benar</div>
                  </div>
                ));
              })()}
            </div>

            {/* Recommendations */}
            {result.catatan_kebutuhan && result.catatan_kebutuhan.length > 0 && (
              <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-5">
                <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">📋 Rekomendasi Program</div>
                <div className="space-y-2">
                  {result.catatan_kebutuhan.map((cat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                      <span className="text-indigo-400 mt-0.5 flex-shrink-0">→</span>
                      <span>{cat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Per-Level Breakdown */}
            {(() => {
              const levels = [1, 2, 3] as const;
              return (
                <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
                  <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">📊 Analisis Per Tingkat Kesulitan</div>
                  <div className="space-y-2.5">
                    {levels.map(level => {
                      const levelQ = questions.filter(q => q.level === level);
                      const levelCorrect = levelQ.filter(q => answers[q.id] === q.correct).length;
                      const levelScore = levelQ.length > 0 ? Math.round((levelCorrect / levelQ.length) * 100) : 0;
                      const levelLabels: Record<number, string> = { 1: "Dasar — Fundamental", 2: "Menengah — Aplikasi", 3: "Lanjut — Analisis" };
                      const levelColors: Record<number, string> = { 1: "text-green-400 bg-green-400", 2: "text-amber-400 bg-amber-400", 3: "text-red-400 bg-red-400" };
                      const [tc, bc] = levelColors[level].split(" ");
                      if (levelQ.length === 0) return null;
                      return (
                        <div key={level}>
                          <div className="flex items-center justify-between mb-1">
                            <span className={`text-[10px] font-semibold ${tc}`}>Tingkat {level} — {levelLabels[level]}</span>
                            <span className={`text-[10px] font-bold ${tc}`}>{levelCorrect}/{levelQ.length} benar ({levelScore}%)</span>
                          </div>
                          <div className="w-full bg-neutral-700 rounded-full h-2">
                            <div className={`h-2 rounded-full ${bc}`} style={{ width: `${levelScore}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* Competency Zone Analysis */}
            {(() => {
              const literasiQ = questions.filter(q => q.area === "literasi" || q.area === "observasi");
              const numerasiQ = questions.filter(q => q.area === "numerasi" || q.area === "logika");
              const lScore = literasiQ.length > 0 ? Math.round((literasiQ.filter(q => answers[q.id] === q.correct).length / literasiQ.length) * 100) : 0;
              const nScore = numerasiQ.length > 0 ? Math.round((numerasiQ.filter(q => answers[q.id] === q.correct).length / numerasiQ.length) * 100) : 0;
              const zones = [
                { area: "Literasi", score: lScore, strong: lScore >= 70 ? ["Memahami teks eksplisit", "Mengidentifikasi informasi utama"] : [], weak: lScore < 70 ? ["Inferensi & kalimat implisit", "Hubungan antar ide"] : [] },
                { area: "Numerasi", score: nScore, strong: nScore >= 70 ? ["Operasi bilangan dasar", "Pola & urutan angka"] : [], weak: nScore < 70 ? ["Penalaran kuantitatif", "Aplikasi matematika kontekstual"] : [] },
              ];
              return (
                <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
                  <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">🎯 Zona Kompetensi</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {zones.map(zone => {
                      const zoneColor = zone.score >= 75 ? "border-green-500/30 bg-green-500/5" : zone.score >= 55 ? "border-amber-500/30 bg-amber-500/5" : "border-red-500/30 bg-red-500/5";
                      const scoreColor = zone.score >= 75 ? "text-green-400" : zone.score >= 55 ? "text-amber-400" : "text-red-400";
                      const zoneLabel = zone.score >= 75 ? "Zona Kuat" : zone.score >= 55 ? "Zona Berkembang" : "Zona Perlu Intervensi";
                      const zoneLabelColor = zone.score >= 75 ? "text-green-400" : zone.score >= 55 ? "text-amber-400" : "text-red-400";
                      return (
                        <div key={zone.area} className={`border rounded-xl p-3 ${zoneColor}`}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-neutral-200">{zone.area}</span>
                            <span className={`text-xs font-bold ${scoreColor}`}>{zone.score}%</span>
                          </div>
                          <div className={`text-[10px] font-semibold ${zoneLabelColor} mb-2`}>{zoneLabel}</div>
                          {zone.strong.length > 0 && (
                            <div className="mb-1.5">
                              <div className="text-[9px] text-neutral-500 mb-1">Kekuatan:</div>
                              {zone.strong.map((s, i) => (
                                <div key={i} className="text-[10px] text-green-300 flex items-center gap-1">
                                  <span className="text-green-400">✓</span> {s}
                                </div>
                              ))}
                            </div>
                          )}
                          {zone.weak.length > 0 && (
                            <div>
                              <div className="text-[9px] text-neutral-500 mb-1">Perlu dikuatkan:</div>
                              {zone.weak.map((w, i) => (
                                <div key={i} className="text-[10px] text-amber-300 flex items-center gap-1">
                                  <span className="text-amber-400">→</span> {w}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* Recommended First Topics */}
            {jenjang && (() => {
              const topicsMap: Record<string, { topik: string; mapel: string; alasan: string }[]> = {
                TK: [
                  { topik: "Mengenal Huruf A-Z", mapel: "Literasi", alasan: "Fondasi membaca — wajib dikuasai sebelum belajar membaca kata" },
                  { topik: "Berhitung 1-20", mapel: "Numerasi", alasan: "Dasar numerasi — menghitung benda konkret secara langsung" },
                  { topik: "Mengenal Bentuk & Warna", mapel: "Observasi", alasan: "Kemampuan klasifikasi visual yang mendukung logika" },
                ],
                SD: [
                  { topik: "Membaca Pemahaman — Menemukan Ide Pokok", mapel: "Bahasa Indonesia", alasan: "Keterampilan literasi utama — diuji di semua mata pelajaran" },
                  { topik: "Operasi Bilangan Bulat & Pecahan", mapel: "Matematika", alasan: "Fondasi numerasi — semua topik matematik berasal dari sini" },
                  { topik: "Tata Kalimat & Ejaan", mapel: "Bahasa Indonesia", alasan: "Komunikasi tertulis yang baik mendukung semua aspek belajar" },
                ],
                SMP: [
                  { topik: "Persamaan Linear Satu Variabel", mapel: "Matematika", alasan: "Prasyarat SPLDV — wajib dikuasai sebelum lanjut aljabar" },
                  { topik: "Literasi Teks Argumentasi", mapel: "Bahasa Indonesia", alasan: "Teks argumentasi sering muncul di soal HOTS dan AKM" },
                  { topik: "Gaya & Gerak (Fisika Dasar)", mapel: "IPA", alasan: "Fondasi IPA — berlanjut ke Hukum Newton dan Energi" },
                ],
                SMA: [
                  { topik: "SPLDV & Sistem Persamaan", mapel: "Matematika", alasan: "Prasyarat Fungsi & Kalkulus — sangat sering di UTBK" },
                  { topik: "GLB & GLBB — Kinematika", mapel: "Fisika", alasan: "Fondasi Fisika SMA — berlanjut ke Newton, Energi, Momentum" },
                  { topik: "Konsep Mol & Stoikiometri", mapel: "Kimia", alasan: "Fondasi Kimia — dibutuhkan untuk semua topik kimia lanjut" },
                ],
                SMK: [
                  { topik: "Literasi Bisnis & Memo Dinas", mapel: "Bahasa Indonesia", alasan: "Komunikasi profesional — dibutuhkan langsung di dunia kerja" },
                  { topik: "Matematika Keuangan Dasar", mapel: "Matematika", alasan: "Bunga, laba/rugi, BEP — aplikasi langsung di bisnis" },
                  { topik: "K3 & SOP Kerja", mapel: "Vokasi", alasan: "Wajib untuk sertifikasi dan keselamatan kerja" },
                ],
              };
              const topics = topicsMap[jenjang] || [];
              return (
                <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
                  <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">🚀 Topik Pertama yang Direkomendasikan</div>
                  <div className="space-y-2">
                    {topics.map((t, i) => (
                      <div key={i} className="flex items-start gap-3 p-2.5 rounded-lg bg-neutral-800/50 border border-neutral-700">
                        <div className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i+1}</div>
                        <div>
                          <div className="text-xs font-medium text-neutral-100">{t.topik}</div>
                          <div className="text-[10px] text-indigo-400 mb-1">{t.mapel}</div>
                          <div className="text-[10px] text-neutral-500 leading-relaxed">{t.alasan}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* Review Answers */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">Rekap Jawaban</div>
              <div className="flex flex-wrap gap-1.5">
                {questions.map((q, i) => {
                  const isCorrect = answers[q.id] === q.correct;
                  return (
                    <div
                      key={q.id}
                      className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center ${
                        isCorrect ? "bg-green-500/20 text-green-400 border border-green-500/30" : "bg-red-500/20 text-red-400 border border-red-500/30"
                      }`}
                      title={`Soal ${i + 1}: ${isCorrect ? "Benar" : "Salah"}`}
                    >
                      {i + 1}
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-4 mt-3 text-[10px] text-neutral-500">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-500/20 border border-green-500/30" /> Benar: {questions.filter(q => answers[q.id] === q.correct).length}</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-500/20 border border-red-500/30" /> Salah: {questions.filter(q => answers[q.id] !== q.correct).length}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => { setStep("select"); setJenjang(null); }}
                className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 py-3 rounded-xl text-sm font-medium transition-all border border-neutral-700"
              >
                Coba Jenjang Lain
              </button>
              <button
                onClick={handleStartDiagnostic}
                className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 py-3 rounded-xl text-sm font-medium transition-all border border-neutral-700"
              >
                Ulangi Diagnostik
              </button>
              <Link
                href="/chat"
                className="bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl text-sm font-bold transition-all text-center"
              >
                Mulai Belajar →
              </Link>
            </div>

            <div className="text-center">
              <Link href="/dashboard" className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">
                Lihat Dashboard & Skill Graph →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
