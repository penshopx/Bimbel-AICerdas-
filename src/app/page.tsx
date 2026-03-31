import Link from "next/link";
import { ThemeToggleInline } from "@/components/ThemeToggle";

const STATS = [
  { value: "7", label: "Agen AI Aktif", icon: "🤖", color: "text-indigo-400" },
  { value: "14", label: "Mata Pelajaran", icon: "📚", color: "text-emerald-400" },
  { value: "5", label: "Jenjang Didukung", icon: "🎓", color: "text-amber-400" },
  { value: "200+", label: "Node Kompetensi", icon: "🧠", color: "text-purple-400" },
];

const AGENTS = [
  { name: "ORION-EDU", role: "Orchestrator", desc: "Pusat kendali — menyusun rencana belajar, memilih agen, menjaga kualitas akademik setiap sesi", icon: "🧠", color: "border-indigo-500/40 bg-indigo-500/10", badge: "CORE" },
  { name: "PLACER", role: "Diagnostik", desc: "Tes adaptif per jenjang untuk memetakan kemampuan siswa dan menentukan titik mulai yang optimal", icon: "📊", color: "border-blue-500/40 bg-blue-500/10", badge: "INPUT" },
  { name: "Subject Agents", role: "Spesialis Mapel", desc: "MATH · PHYS · CHEM · BIO · SCIENCE — memberikan concept kernel per mata pelajaran dengan kedalaman akademik", icon: "⚗️", color: "border-teal-500/40 bg-teal-500/10", badge: "EXPERT" },
  { name: "Tutor Agents", role: "Pedagogi Jenjang", desc: "TK-TUTOR → SMK-TUTOR — bahasa & metode mengajar berbeda per jenjang secara otomatis", icon: "👨‍🏫", color: "border-emerald-500/40 bg-emerald-500/10", badge: "TEACH" },
  { name: "ITEMSMITH", role: "Generator Soal", desc: "Membuat bank soal parametrik anti-hafalan: LOTS → MOTS → HOTS + soal kontekstual per sesi", icon: "✏️", color: "border-amber-500/40 bg-amber-500/10", badge: "CREATE" },
  { name: "GRADER", role: "Evaluator", desc: "Menilai per langkah pengerjaan, mendeteksi miskonsepsi, memberikan feedback dan remediasi spesifik", icon: "✅", color: "border-orange-500/40 bg-orange-500/10", badge: "EVAL" },
  { name: "Quality Gates", role: "Safety & Akurasi", desc: "FACT-CHECKER + SAFEGUARD-KIDS + HONOR-CODE — tiga lapis audit kualitas akademik, keamanan konten, dan integritas", icon: "🛡️", color: "border-red-500/40 bg-red-500/10", badge: "SAFE" },
];

const FEATURES = [
  {
    icon: "🔬",
    title: "Diagnostik Adaptif per Jenjang",
    desc: "Tes placement yang soalnya BERBEDA per jenjang. TK mendapat soal observasi, SD soal dasar literasi-numerasi, SMP soal konseptual, SMA soal analitis. Menghasilkan Skill Graph lengkap.",
    bullets: ["Soal unik per jenjang (TK–SMK)", "Peta kompetensi visual merah/kuning/hijau", "Menentukan program belajar otomatis"],
    link: "/leveling",
    linkText: "Mulai Diagnostik",
    color: "from-blue-600/20 to-cyan-600/20 border-blue-500/30",
    badge: "PLACER Agent",
  },
  {
    icon: "🤖",
    title: "Chatbot Sokratik Multi-Agen",
    desc: "AI tidak langsung memberi jawaban. Menggunakan pola Sokratik: tanya balik → siswa berpikir → AI validasi → lanjut atau remedial mikro. 5 mode belajar berbeda.",
    bullets: ["5 mode: Konsep, PR, Latihan, Tryout, Remedial", "Tanya balik di setiap langkah kunci", "Memori miskonsepsi dalam sesi"],
    link: "/chat",
    linkText: "Buka Chatbot",
    color: "from-emerald-600/20 to-teal-600/20 border-emerald-500/30",
    badge: "Multi-Agent",
  },
  {
    icon: "🎯",
    title: "Mastery Tracking & Skill Graph",
    desc: "Setiap sesi memperbarui skor 0–100 per kompetensi. Prerequisite graph memastikan urutan belajar yang benar — tidak bisa lanjut tanpa prasyarat tuntas.",
    bullets: ["Skor per node kompetensi (0–100)", "Jadwal review otomatis (+1/3/7/14 hari)", "Alert miskonsepsi yang sering berulang"],
    link: "/dashboard",
    linkText: "Lihat Dashboard",
    color: "from-purple-600/20 to-violet-600/20 border-purple-500/30",
    badge: "Spaced Repetition",
  },
  {
    icon: "📝",
    title: "BimTest UTBK / SNBT",
    desc: "Bootcamp dengan siklus Tryout → Bedah → Remedial → Retest. Track Saintek/Soshum per jurusan target. Readiness meter terukur setiap minggu.",
    bullets: ["Durasi 14/30/60 hari adaptif", "6 track jurusan tersedia", "Playbook kesalahan personal per indikator"],
    link: "/bimtest",
    linkText: "Masuk BimTest",
    color: "from-red-600/20 to-orange-600/20 border-red-500/30",
    badge: "UTBK Track",
  },
  {
    icon: "⚡",
    title: "Exam Sprint Terstruktur",
    desc: "Persiapan ujian 7/14/30 hari dengan misi harian yang jelas. Setiap hari: Diagnostik → Remedial → Drill → Tryout Mini → Retest. Tidak ada hari yang sia-sia.",
    bullets: ["Rencana harian otomatis per topik", "Tryout mini + analisis error pattern", "Simulasi ujian dengan timing ketat"],
    link: "/exam-sprint",
    linkText: "Sprint Sekarang",
    color: "from-amber-600/20 to-yellow-600/20 border-amber-500/30",
    badge: "Daily Mission",
  },
  {
    icon: "🔄",
    title: "Spaced Review (SM-2)",
    desc: "Review berbasis sains memori Ebbinghaus. Materi muncul tepat sebelum dilupakan. Rating mudah/sedang/susah/lupa mengatur ulang interval secara dinamis.",
    bullets: ["Algoritma SM-2 adaptif", "Prioritas: skor rendah + jatuh tempo", "Streak harian untuk konsistensi belajar"],
    link: "/review",
    linkText: "Mulai Review",
    color: "from-sky-600/20 to-blue-600/20 border-sky-500/30",
    badge: "SM-2 Algorithm",
  },
];

const SUBJECTS = [
  { icon: "✋", name: "Motorik", jenjang: "TK", color: "bg-pink-500/10 border-pink-500/20 text-pink-300" },
  { icon: "🤝", name: "Sosial-Emosional", jenjang: "TK", color: "bg-rose-500/10 border-rose-500/20 text-rose-300" },
  { icon: "📖", name: "Literasi", jenjang: "TK–SD", color: "bg-violet-500/10 border-violet-500/20 text-violet-300" },
  { icon: "🔢", name: "Numerasi", jenjang: "TK–SD", color: "bg-amber-500/10 border-amber-500/20 text-amber-300" },
  { icon: "📐", name: "Matematika", jenjang: "SD–SMA", color: "bg-blue-500/10 border-blue-500/20 text-blue-300" },
  { icon: "🔬", name: "IPA Terpadu", jenjang: "SD–SMP", color: "bg-teal-500/10 border-teal-500/20 text-teal-300" },
  { icon: "⚡", name: "Fisika", jenjang: "SMP–SMA", color: "bg-yellow-500/10 border-yellow-500/20 text-yellow-300" },
  { icon: "🧪", name: "Kimia", jenjang: "SMP–SMA", color: "bg-lime-500/10 border-lime-500/20 text-lime-300" },
  { icon: "🧬", name: "Biologi", jenjang: "SMP–SMA", color: "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" },
  { icon: "🗣️", name: "Bahasa Indonesia", jenjang: "SD–SMA", color: "bg-red-500/10 border-red-500/20 text-red-300" },
  { icon: "🌍", name: "Bahasa Inggris", jenjang: "SD–SMA", color: "bg-indigo-500/10 border-indigo-500/20 text-indigo-300" },
  { icon: "📊", name: "IPS / Ekonomi", jenjang: "SD–SMA", color: "bg-orange-500/10 border-orange-500/20 text-orange-300" },
  { icon: "💻", name: "TIK / Informatika", jenjang: "SD–SMK", color: "bg-cyan-500/10 border-cyan-500/20 text-cyan-300" },
  { icon: "🔧", name: "Produktif SMK", jenjang: "SMK", color: "bg-slate-500/10 border-slate-500/20 text-slate-300" },
];

const JENJANG_MODULES = [
  {
    jenjang: "TK / PAUD",
    icon: "🧒",
    usia: "4–6 tahun",
    color: "from-pink-600/20 to-rose-600/20 border-pink-500/30",
    badgeColor: "bg-pink-500/20 text-pink-300 border-pink-500/30",
    accentColor: "text-pink-400",
    dividerColor: "border-pink-500/20",
    tagColor: "bg-pink-500/10 text-pink-300 border-pink-500/20",
    paket: ["TK Reguler — stimulasi mingguan", "TK Dukungan Intensif (A1/B1)", "TK Enrichment — tantangan lebih"],
    leveling: {
      label: "Kelompok A (4–5 th) & Kelompok B (5–6 th)",
      sublevel: "A1/A2/A3 · B1/B2/B3 berdasarkan 5 domain perkembangan",
      decision: "Rata-rata skor 5 domain: ≥3.2 → Enrichment · 2.4–3.1 → Reguler · <2.4 → Dukungan Intensif",
    },
    domains: [
      { icon: "🗣️", name: "Bahasa & Komunikasi", detail: "Instruksi 1–2 langkah, menjawab pertanyaan, menceritakan gambar" },
      { icon: "✋", name: "Motorik Halus", detail: "Memegang pensil, menggunting garis, meronce balok kecil" },
      { icon: "🏃", name: "Motorik Kasar", detail: "Berlari terkontrol, melompat dua kaki, keseimbangan 5–10 detik" },
      { icon: "🤝", name: "Sosial-Emosional", detail: "Bergiliran, berpisah orang tua, mengelola emosi dasar" },
      { icon: "🧹", name: "Kemandirian", detail: "Merapikan mainan, cuci tangan, makan lebih mandiri" },
    ],
    format: {
      durasi: "60–90 menit/sesi",
      frekuensi: "5 hari/minggu",
      intervensi: "4 minggu untuk A1/B1 — 15 menit/hari (membaca terpandu + kosakata + tanya-jawab)",
    },
    rubrik: "Skala 1–4: 4=Mandiri & konsisten · 3=Cukup mandiri · 2=Perlu bantuan · 1=Belum tampak",
    review: "Review ulang: Minggu ke-4 (tes ulang ringkas) → naik kategori / lanjut intervensi / enrichment",
    kurikulum: [
      { pilar: "Kelompok A", items: ["Adaptasi & rutinitas kelas", "Motorik dasar (kasar & halus)", "Bahasa reseptif & ekspresif dasar", "Sosial-emosional: aturan sederhana"] },
      { pilar: "Kelompok B", items: ["Kemandirian lebih kuat", "Bahasa: cerita pengalaman, kosakata tematik", "Pra-literasi & pra-numerasi via bermain", "Kerja kelompok kecil, empati sederhana"] },
    ],
  },
  {
    jenjang: "SD",
    icon: "📚",
    usia: "Kelas 1–6",
    color: "from-blue-600/20 to-cyan-600/20 border-blue-500/30",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    accentColor: "text-blue-400",
    dividerColor: "border-blue-500/20",
    tagColor: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    paket: ["SD Reguler — penguatan mingguan", "SD Remedial — fondasi tertinggal", "SD Intensif PTS/PAS (4–8 minggu)", "SD AKM Mini — literasi & numerasi kontekstual"],
    leveling: {
      label: "L1 / L2 / L3 (Literasi) · N1 / N2 / N3 (Numerasi)",
      sublevel: "L3≥85% · L2: 60–84% · L1<60% | N3≥85% · N2: 60–84% · N1<60%",
      decision: "L1 atau N1 → wajib intervensi 4 minggu | Sikap belajar ≤2 → tambah intervensi kebiasaan",
    },
    domains: [
      { icon: "📖", name: "Pilar A — Literasi Bahasa Indonesia", detail: "Ide pokok, detail penting, inferensi, kosakata, menulis narasi-deskripsi-prosedur" },
      { icon: "🔢", name: "Pilar B — Numerasi Matematika", detail: "Bilangan & operasi, pecahan/desimal/persen, pengukuran, geometri, soal cerita bar model" },
      { icon: "🔬", name: "Pilar C — Sains Dasar (IPA)", detail: "Observasi, klasifikasi, energi & gaya, lingkungan & ekosistem (kelas 5–6)" },
      { icon: "🌍", name: "Pilar D — English (Opsional)", detail: "Phonics (kelas 1–2) / vocabulary theme (kelas 3–6), simple sentence + reading" },
    ],
    format: {
      durasi: "90 menit/sesi",
      frekuensi: "1 paket = 8 pertemuan (3 paket/semester = 24 pertemuan)",
      intervensi: "L1: 15 menit/hari — membaca terpandu + kosakata + 3 soal tanya-jawab",
    },
    rubrik: "Latihan: Level 1 mudah (6 soal) · Level 2 sedang (6 soal) · Level 3 tantangan (3 soal) · PR 8–10 soal",
    review: "Evaluasi tiap 8 sesi: tes ringkas + rapor modul (skor, grafik topik, rekomendasi paket berikutnya)",
    kurikulum: [
      { pilar: "Kelas 1–2 — Fondasi", items: ["Fonik, suku kata, kalimat sederhana, cerita bergambar", "Bilangan 0–100, penjumlahan-pengurangan, nilai tempat", "Pengukuran sederhana"] },
      { pilar: "Kelas 3–4 — Penguatan", items: ["Ide pokok, informasi tersurat, menulis paragraf", "Perkalian-pembagian, pecahan dasar, keliling/luas", "Soal cerita 2 langkah"] },
      { pilar: "Kelas 5–6 — Kesiapan Evaluasi", items: ["Inferensi, membandingkan 2 teks, ringkasan", "Pecahan-desimal-persen, skala, volume, data & diagram", "IPA: eksperimen sederhana, penalaran sebab-akibat"] },
    ],
  },
  {
    jenjang: "SMP",
    icon: "🔬",
    usia: "Kelas 7–9",
    color: "from-indigo-600/20 to-violet-600/20 border-indigo-500/30",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    accentColor: "text-indigo-400",
    dividerColor: "border-indigo-500/20",
    tagColor: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
    paket: ["SMP Reguler — penguatan konsep", "SMP Intensif PTS/PAS", "SMP AKM — literasi & numerasi", "SMP Sains & Matematika — target olimpiade (opsional)"],
    leveling: {
      label: "L1 / L2 / L3 (Literasi) · N1 / N2 / N3 (Numerasi)",
      sublevel: "L3≥85% · L2: 60–84% · L1<60% per kompetensi — bukan perubahan kelas administratif",
      decision: "L1/N1 → program penguatan 6 minggu (2×/minggu, 40 menit) | Review: Minggu ke-6 & ke-8",
    },
    domains: [
      { icon: "📐", name: "Matematika", detail: "Kelas 7: Bilangan, aljabar, perbandingan | Kelas 8: Fungsi, SPLDV, Pythagoras | Kelas 9: Pangkat, kesebangunan, statistika" },
      { icon: "🔬", name: "IPA", detail: "Pengukuran & metode ilmiah, materi & perubahannya, energi & gerak, sistem organ & ekosistem" },
      { icon: "📖", name: "Bahasa Indonesia", detail: "Teks eksplanasi, prosedur, persuasi, membaca kritis (gagasan, bukti, simpulan)" },
      { icon: "🌍", name: "Bahasa Inggris", detail: "Grammar inti (tenses, modals), reading comprehension, vocabulary tema sekolah" },
    ],
    format: {
      durasi: "120 menit/sesi",
      frekuensi: "Bank soal min. 200 soal/kelas/mapel utama",
      intervensi: "L1 Literasi: ide pokok + inferensi + ringkasan | N1 Numerasi: modeling soal cerita + interpretasi grafik",
    },
    rubrik: "Paket latihan: Diagnostik 30–40 soal · Formatif tiap 2 sesi (15–20 soal) · Sumatif akhir modul (40–50 soal)",
    review: "PDCA 8 minggu: Plan (diagnostik) → Do (penguatan 2×/minggu) → Check (Week-6 & 8) → Act (keputusan naik/lanjut)",
    kurikulum: [
      { pilar: "Literasi SMP — 6 Minggu L1", items: ["Week 2: Ide pokok & 5W1H", "Week 3: Inferensi + ringkasan 3 kalimat", "Week 4: Simpulan & kosakata konteks", "Week 5: Analisis argumen sederhana", "Week 6: Tes ulang ringkas"] },
      { pilar: "Numerasi SMP — 6 Minggu N1", items: ["Week 2: Modeling soal cerita 1 langkah", "Week 3: Data & grafik sederhana", "Week 4: Soal cerita 2 langkah", "Week 5: Rasio/proporsi kontekstual", "Week 6: Tes ulang ringkas"] },
    ],
  },
  {
    jenjang: "SMA",
    icon: "🎓",
    usia: "Kelas 10–12",
    color: "from-amber-600/20 to-orange-600/20 border-amber-500/30",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    accentColor: "text-amber-400",
    dividerColor: "border-amber-500/20",
    tagColor: "bg-amber-500/10 text-amber-300 border-amber-500/20",
    paket: ["SMA Reguler — penguatan materi sekolah", "SMA Intensif PTS/PAS", "UTBK/SNBT (Kelas 11–12) — opsional", "Olimpiade — opsional"],
    leveling: {
      label: "L1/L2/L3 (Literasi Akademik) · N1/N2/N3 (Numerasi Terapan)",
      sublevel: "L3≥85% · L2: 65–84% · L1<65% | Literasi: teks argumentatif/eksposisi | Numerasi: pemodelan, data & grafik",
      decision: "L1/N1 → program penguatan 6 minggu | Kemandirian ≤2 → intervensi kemandirian 2 minggu tambahan",
    },
    domains: [
      { icon: "📐", name: "Matematika", detail: "Kelas 10: persamaan, fungsi, trigonometri | Kelas 11: limit, turunan, integral, matriks | Kelas 12: geometri ruang, peluang, kalkulus lanjut" },
      { icon: "⚡", name: "Fisika", detail: "Kelas 10: kinematika, dinamika, usaha-energi | Kelas 11: fluida, kalor, gelombang | Kelas 12: listrik-magnet, optik, fisika modern" },
      { icon: "🧪", name: "Kimia", detail: "Struktur atom, ikatan, stoikiometri | Larutan, redoks, kesetimbangan | Organik dasar (Kelas 12)" },
      { icon: "🧬", name: "Biologi", detail: "Sel & genetika, evolusi, sistem organ, ekologi" },
    ],
    format: {
      durasi: "120–150 menit/sesi",
      frekuensi: "Pre-test 15' → konsep 40' → drill 50' → tryout mini/pembahasan mendalam 15–45'",
      intervensi: "L1 Literasi: CER (claim-evidence-reasoning) + evaluasi argumen | N1: pemodelan soal → persamaan/variabel",
    },
    rubrik: "3 Level latihan: A dasar (15 soal) · B menengah (15 soal) · C HOTS (10 soal) | Tryout mini tiap 2 bab (30–40 soal)",
    review: "Skenario: Transisi Kelas 10 (kesiapan SMP→SMA) · Penguatan Mapel Prioritas · Kesiapan Ujian Kelas 11–12",
    kurikulum: [
      { pilar: "Komponen Modul SMA", items: ["Ringkasan konsep 1–2 lembar per bab (definisi, rumus kunci, tips cepat, kesalahan umum)", "Contoh soal 4 tipe: konsep langsung → variasi konteks → kombinasi → soal cerita/penalaran", "3 level latihan: Dasar/Menengah/HOTS", "Tryout mini tiap 2 bab dengan analisis waktu per soal"] },
      { pilar: "Jalur Peminatan", items: ["IPA: Matematika · Fisika · Kimia · Biologi", "IPS: Matematika · Ekonomi · Sosiologi · Geografi", "Bahasa: opsional", "UTBK: Saintek / Soshum track"] },
    ],
  },
  {
    jenjang: "SMK",
    icon: "🔧",
    usia: "Kelas 10–12",
    color: "from-slate-600/20 to-zinc-600/20 border-slate-500/30",
    badgeColor: "bg-slate-500/20 text-slate-300 border-slate-500/30",
    accentColor: "text-slate-400",
    dividerColor: "border-slate-500/20",
    tagColor: "bg-slate-500/10 text-slate-300 border-slate-500/20",
    paket: ["SMK Mapel Umum — Matematika, BI, Inggris", "SMK Kejuruan per jurusan", "SMK Persiapan Sertifikasi LSP/Industri (opsional)", "SMK Project-Based Learning/PBL (opsional)"],
    leveling: {
      label: "Mapel Umum: L1/L2/L3 · Kejuruan: Rubrik Kompetensi Kerja",
      sublevel: "Fokus: kesiapan kerja (portofolio/sertifikasi) + mapel umum + mapel kejuruan",
      decision: "Penilaian: kualitas output kerja + keselamatan kerja + ketepatan waktu (rubrik 3 kriteria)",
    },
    domains: [
      { icon: "📐", name: "Matematika Terapan", detail: "Aritmetika bisnis (diskon, pajak, laba) · Statistik sederhana (QC) · Trigonometri terapan teknik · Pengukuran & konversi" },
      { icon: "📝", name: "Bahasa Indonesia Profesional", detail: "Surat lamaran, CV, laporan kerja · Ringkasan & notulen · Presentasi & komunikasi profesional" },
      { icon: "🌍", name: "Bahasa Inggris Bisnis", detail: "English for workplace (email, greeting, SOP) · Vocabulary per jurusan" },
      { icon: "🏭", name: "Produktif Kejuruan", detail: "TKJ/RPL: jaringan, IP, pemrograman | Otomotif: mesin, kelistrikan, diagnostik | Akuntansi: siklus, jurnal, laporan keuangan" },
    ],
    format: {
      durasi: "120–180 menit/sesi",
      frekuensi: "20' teori singkat → 70–120' praktik terstruktur (job sheet) → 20' refleksi & portofolio → 10' rencana perbaikan",
      intervensi: "1 paket kejuruan = 6–10 sesi | Output: laporan / desain / prototipe nyata per paket",
    },
    rubrik: "Rubrik kejuruan: 3 kriteria — Kualitas output · Keselamatan kerja (K3) · Ketepatan waktu | Bank soal mapel umum min. 100 soal/mapel",
    review: "Rapor bimbel: kehadiran + skor diagnostik→akhir + grafik topik + catatan tutor 3 poin + rekomendasi 2 minggu ke depan",
    kurikulum: [
      { pilar: "Modul Kejuruan Universal (6–10 sesi)", items: ["Kompetensi: 3–5 capaian per modul", "Materi inti: SOP + konsep teknis", "Praktik: worksheet langkah kerja (job sheet)", "Produk: output nyata (laporan/desain/prototipe)", "Penilaian: rubrik kualitas + K3 + ketepatan waktu"] },
      { pilar: "Contoh Jurusan", items: ["TKJ/RPL: jaringan dasar, IP addressing, troubleshooting, dasar pemrograman, mini project app sederhana", "Teknik Otomotif: sistem mesin, kelistrikan dasar, diagnostik kerusakan, job sheet servis berkala", "Akuntansi: siklus akuntansi, jurnal, laporan keuangan, spreadsheet praktik, pembukuan UMKM"] },
    ],
  },
];

const SOP_TEMPLATE = {
  sop: [
    { step: "01", title: "Siapkan Parameter Jenjang", desc: "Tentukan jenjang, mapel/area, target kompetensi 3–7 butir, durasi sesi, frekuensi, rasio guru, dan mode (tatap muka/blended)." },
    { step: "02", title: "Susun Peta Kurikulum per Level", desc: "Buat tujuan level, capaian/kompetensi kunci (5–12 butir), topik besar per semester (4–8 unit), alokasi waktu, dan kriteria tuntas level." },
    { step: "03", title: "Siapkan Asesmen Diagnostik + Rubrik", desc: "Instrumen literasi, numerasi, dan (SMK) K3/praktik. Rubrik 4 level: Sangat Baik / Baik / Cukup / Perlu Bimbingan." },
    { step: "04", title: "Lakukan Asesmen & Proses Leveling", desc: "Tes diagnostik → input rekap → validasi anomali → tetapkan sub-level (A/B/C atau L1/L2/L3) → daftar intervensi 4–8 minggu." },
    { step: "05", title: "Jalankan Pembelajaran + Modul Ajar", desc: "Modul per topik: Pembuka 5–10' → Inti 60–70% → Penutup 10–15'. Diferensiasi: Remedial / Reguler / Enrichment." },
    { step: "06", title: "Monitoring Mingguan & Bulanan", desc: "Mingguan: kehadiran, capaian tujuan, peserta butuh dukungan, intervensi. Bulanan: ketuntasan per kompetensi, persentase remedial/enrichment." },
    { step: "07", title: "Evaluasi Sumatif + Rapor Ringkas", desc: "Rapor: ringkasan capaian → kompetensi tuntas → kompetensi perlu penguatan → rekomendasi 4 minggu ke depan + artefak bukti." },
    { step: "08", title: "Rapat PDCA — Revisi & Perbaikan", desc: "Evaluasi modul, intervensi, dan aturan leveling. Revisi instrumen, perbaiki jadwal, update rubrik berdasarkan data monitoring." },
    { step: "09", title: "Siklus Semester Berikutnya", desc: "Duplikasi pola yang sama — Parameter → Kurikulum → Diagnostik → Leveling → Modul → Monitoring → Rapor → PDCA — terus berulang." },
  ],
  dokumen: [
    { no: "01", title: "Parameter Jenjang", scope: "1 lembar per implementasi", desc: "Isi sekali: jenjang, mapel, target kompetensi, batasan sesi, frekuensi, rasio guru, mode" },
    { no: "02", title: "Peta Kurikulum per Level", scope: "Per level/kelas", desc: "Tujuan, capaian kunci, topik per semester, alokasi waktu, kriteria tuntas, checklist validasi" },
    { no: "03", title: "Asesmen Diagnostik + Rubrik", scope: "Per jenjang/mapel", desc: "Instrumen literasi & numerasi, rubrik 4 level, ambang batas, aturan keputusan" },
    { no: "04", title: "Rekap Hasil Leveling", scope: "Daftar peserta + catatan", desc: "Tabel: nama → level → sub-level → skor → kebutuhan → intervensi 4–8 minggu → tanggal review" },
    { no: "05", title: "Modul Ajar", scope: "Per unit/topik", desc: "Identitas, tujuan, materi inti, alur aktivitas, diferensiasi, asesmen, artefak bukti, catatan guru" },
    { no: "06", title: "Monitoring Mingguan/Bulanan", scope: "Berkelanjutan", desc: "Log mingguan: capaian, peserta butuh dukungan, intervensi. Bulanan: ketuntasan per kompetensi" },
    { no: "07", title: "Rapor Ringkas", scope: "Per peserta per periode", desc: "Ringkasan capaian, kompetensi tuntas & perlu penguatan, rekomendasi 4 minggu, artefak bukti" },
    { no: "08", title: "Notulen PDCA & Revisi", scope: "Akhir siklus", desc: "Keputusan perbaikan: instrumen, strategi intervensi, jadwal, rubrik — PIC & deadline" },
  ],
  instrumen: [
    {
      jenjang: "TK", icon: "🧒",
      lit: "Observasi terstruktur: mengikuti instruksi 1–2 langkah, menceritakan gambar (2–3 kalimat)",
      num: "Motorik halus: memegang pensil, menggunting garis, meronce. Motorik kasar: lompat, keseimbangan",
      extra: "Sosial-emosional: giliran, kerja kelompok kecil, regulasi emosi",
      decision: "Usia + kesiapan observasi → Kelompok A/B | Skor rendah → penguatan 4 minggu (motorik/bahasa)",
    },
    {
      jenjang: "SD", icon: "📚",
      lit: "Membaca nyaring 1 menit (akurasi & kelancaran) + 5 soal pemahaman (2 literal, 2 inferensial, 1 kosakata)",
      num: "10 soal: 40% operasi bilangan, 30% soal cerita, 20% data/grafik, 10% geometri/ukur",
      extra: "Sikap belajar: fokus, menyelesaikan tugas, kemandirian (skala 1–4)",
      decision: "Lit ≥85% → L3 | 60–84% → L2 | <60% → L1 wajib intervensi 4 minggu",
    },
    {
      jenjang: "SMP", icon: "🔬",
      lit: "Ringkasan teks + 8 soal pemahaman (3 literal, 4 inferensi, 1 kosakata konteks) — 30 menit",
      num: "12–15 soal: rasio/proporsi, persamaan dasar, interpretasi data (tabel/grafik), soal cerita 1–2 langkah — 30 menit",
      extra: "Kebiasaan belajar: kuesioner singkat 10 item (ketepatan tugas, fokus, partisipasi diskusi)",
      decision: "Lit ≥85% → L3 | 60–84% → L2 | <60% → L1 program penguatan 6 minggu (2×/minggu, 40 menit)",
    },
    {
      jenjang: "SMA", icon: "🎓",
      lit: "Analisis bacaan + 10–12 soal: 2 literal, 6 inferensi, 2 struktur argumen (klaim–bukti), 2 evaluasi keandalan — 35–45 menit",
      num: "15–18 soal: rasio/proporsi/persen, persamaan/pertidaksamaan, interpretasi grafik + pertanyaan inferensi, soal cerita 1–2 langkah — 35–45 menit",
      extra: "Kemandirian belajar: self-check 4 indikator (ketuntasan tugas, manajemen waktu, partisipasi, refleksi) — skala 1–4",
      decision: "Lit ≥85% → L3 | 65–84% → L2 | <65% → L1 | Kemandirian ≤2 → intervensi kemandirian 2 minggu tambahan",
    },
    {
      jenjang: "SMK", icon: "🔧",
      lit: "K3 dasar: kuis 10–15 soal + observasi APD & SOP sederhana",
      num: "Numerasi terapan: 8 soal (pengukuran, satuan, estimasi). Praktik dasar: 1–2 tugas sesuai jurusan",
      extra: "Prasyarat K3 wajib lulus SEBELUM masuk praktik berisiko — uji ulang maks. 2× jika belum lulus",
      decision: "Lulus K3 + praktik benar → lanjut modul praktik | Belum lulus → modul penguatan K3 + pendampingan",
    },
  ],
  folder: ["01_Parameter Jenjang", "02_Asesmen Diagnostik", "03_Leveling Output & Intervensi", "04_Peta Kurikulum per Level", "05_Modul Ajar", "06_Bank Soal & Rubrik", "07_Monitoring", "08_Rapor", "09_PDCA & Revisi"],
};

const STUDI_LN = {
  alur: [
    { step: "1", title: "Tentukan Negara + Jenjang + Intake", desc: "Pilih negara, jenjang (kursus/SMA/S1/S2/S3), dan bulan intake. Setiap negara punya jadwal dan persyaratan berbeda.", icon: "🌏" },
    { step: "2", title: "Siapkan Dokumen Akademik, Bahasa & Portofolio", desc: "Ijazah & transkrip, sertifikat IELTS/TOEFL, personal statement/SOP, LOR (surat rekomendasi), dan portofolio (jika diperlukan).", icon: "📄" },
    { step: "3", title: "Apply Kampus/Program → Dapat LoA/Offer", desc: "Submit aplikasi ke kampus tujuan. Setelah diterima, kampus menerbitkan Letter of Acceptance (LoA) atau Offer Letter.", icon: "🏛️" },
    { step: "4", title: "Kampus Menerbitkan Dokumen Imigrasi", desc: "Setelah accepted: AS menerbitkan I-20/DS-2019 (F/M visa), UK menerbitkan CAS, Australia menerbitkan CoE. Tiap negara berbeda.", icon: "📋" },
    { step: "5", title: "Ajukan Visa Pelajar via Kedutaan/Konsulat", desc: "Buat akun, isi formulir online, bayar biaya visa, jadwalkan biometrik/interview jika diperlukan. Waktu proses bervariasi 2–12 minggu.", icon: "🛂" },
    { step: "6", title: "Persiapan Keberangkatan", desc: "Akomodasi (dormitory/kos), asuransi kesehatan wajib, tiket, rencana keuangan, dan orientasi kampus.", icon: "✈️" },
    { step: "7", title: "Tiba & Proses Izin Tinggal", desc: "Beberapa negara mewajibkan residence permit setelah tiba (misal Jerman, Belanda). Lapor ke kampus dalam waktu yang ditentukan.", icon: "🏠" },
  ],
  checklist: [
    {
      kategori: "A — Dokumen Identitas",
      icon: "🪪",
      items: [
        "Paspor (masa berlaku ≥ 6 bulan setelah rencana tinggal — banyak negara mensyaratkan ini)",
        "Pas foto sesuai spesifikasi kedutaan negara tujuan",
        "KTP / KK / Akta lahir (kadang diminta untuk dependents / tanggungan)",
      ],
    },
    {
      kategori: "B — Dokumen Akademik",
      icon: "🎓",
      items: [
        "Ijazah & transkrip nilai (atau rapor untuk jenjang SMA)",
        "Surat keterangan lulus (jika belum wisuda)",
        "Sertifikat prestasi akademik / lomba (opsional, memperkuat aplikasi)",
      ],
    },
    {
      kategori: "C — Bukti Kemampuan Bahasa",
      icon: "🗣️",
      items: [
        "IELTS / TOEFL iBT (paling umum untuk English-speaking countries)",
        "JLPT N3/N4 untuk Jepang (tergantung kampus)",
        "TestDaF / DSH untuk Jerman",
        "Cek skor minimum per kampus — skor yang sama bisa diterima/ditolak di kampus berbeda",
      ],
    },
    {
      kategori: "D — Dokumen Penerimaan & Imigrasi dari Kampus",
      icon: "📋",
      items: [
        "Letter of Acceptance / Offer Letter dari kampus tujuan",
        "Dokumen imigrasi yang diterbitkan kampus: AS → I-20 / DS-2019 | UK → CAS | Australia → CoE | Kanada → LoA",
        "Konfirmasi pendaftaran dan bukti pembayaran deposit (jika diminta kampus)",
      ],
    },
    {
      kategori: "E — Dokumen Keuangan (Sangat Krusial)",
      icon: "💰",
      items: [
        "Rekening koran / bank statement 3–6 bulan terakhir (milik sendiri atau sponsor)",
        "Surat sponsor + bukti hubungan keluarga (jika orang tua/keluarga sebagai sponsor)",
        "Bukti beasiswa: surat award letter + nominal yang ditanggung (jika punya beasiswa)",
        "Declaration of Finance (beberapa kampus AS meminta formulir khusus ini)",
      ],
    },
    {
      kategori: "F — Dokumen Visa & Aplikasi",
      icon: "🛂",
      items: [
        "Form aplikasi visa online + bukti submit + nomor aplikasi",
        "Bukti pembayaran biaya visa (MDS/IHS tergantung negara)",
        "Jadwal appointment biometrik dan/atau interview di kedutaan",
        "Dokumen pendukung tambahan sesuai checklist resmi kedutaan negara tujuan",
      ],
    },
  ],
  apostille: {
    apostille: "Lebih sederhana — untuk negara anggota Konvensi Apostille yang menerima format ini. Indonesia sudah menjadi pihak Konvensi Apostille. Ada portal verifikasi resmi untuk dokumen apostille Indonesia.",
    legalisasi: "Legalisasi berantai (lebih panjang) — untuk negara non-Apostille atau kasus tertentu yang tidak menerima apostille. Alur: Instansi penerbit → Kemenkumham → Kemlu → Kedutaan negara tujuan.",
  },
  layanan: [
    { icon: "🗺️", title: "Pemetaan Jurusan & Kampus", desc: "Shortlist kampus + program + strategi intake berdasarkan profil, skor, dan target jenjang" },
    { icon: "📝", title: "Review Dokumen Akademik", desc: "CV, personal statement/SOP, rekomendasi (LOR strategy) — revisi hingga standar kampus tujuan" },
    { icon: "🖥️", title: "Guidance Submit Aplikasi", desc: "Pendampingan proses apply kampus, portalnya, deadline, dan follow-up status aplikasi" },
    { icon: "🛂", title: "Guidance Visa", desc: "Checklist dokumen, simulasi interview visa, kerapian bukti keuangan, pengisian formulir" },
    { icon: "📜", title: "Legalisasi & Apostille", desc: "Panduan proses legalisasi/apostille dokumen Indonesia agar diakui di negara tujuan + terjemah tersumpah" },
    { icon: "✈️", title: "Pre-Departure Briefing", desc: "Orientasi sebelum berangkat: akomodasi, asuransi, budaya, SOP kampus, tips adaptasi" },
  ],
};

const HOW_IT_WORKS = [
  { step: "01", title: "Diagnostik & Leveling", desc: "Siswa mengerjakan tes adaptif sesuai jenjangnya. PLACER Agent memetakan kemampuan per kompetensi dan menentukan level (Intensif / Normal / Pengayaan).", icon: "📊", color: "text-blue-400" },
  { step: "02", title: "ORION-EDU Menyusun Rencana", desc: "Orchestrator memilih agen spesialis, menyusun urutan kompetensi berdasarkan prerequisite graph, dan membuat Learning Plan optimal untuk sesi tersebut.", icon: "🧠", color: "text-indigo-400" },
  { step: "03", title: "Belajar Sokratik Bertahap", desc: "Tutor Agent per jenjang menjelaskan dengan bahasa & metode yang tepat. AI tanya balik di setiap langkah. ITEMSMITH menyiapkan soal bertingkat LOTS→MOTS→HOTS.", icon: "👨‍🏫", color: "text-emerald-400" },
  { step: "04", title: "Evaluasi & Remediasi Presisi", desc: "GRADER menilai per langkah, mendeteksi miskonsepsi spesifik. MISCONCEPTION-FIXER membuat latihan mikro tepat sasaran, bukan mengulang bab dari awal.", icon: "✅", color: "text-amber-400" },
  { step: "05", title: "Mastery & Spaced Review", desc: "Skill Graph diperbarui setiap sesi. Spaced Repetition otomatis menjadwalkan ulang materi sebelum dilupakan. Dashboard menampilkan progress terukur.", icon: "📈", color: "text-purple-400" },
];

const PEDAGOGY = [
  { jenjang: "TK", icon: "🧒", label: "TK / PAUD", style: "Bermain Sambil Belajar", desc: "Sesi 5–10 menit. Cerita, audio-visual, aktivitas motorik. Bahasa super sederhana, penguatan positif, tidak ada tekanan.", color: "from-pink-600/20 to-rose-600/20 border-pink-500/30" },
  { jenjang: "SD", icon: "📚", label: "Sekolah Dasar", style: "Konkret & Visual", desc: "Analogi benda sehari-hari, langkah kecil-kecil, banyak contoh nyata. Fondasi literasi-numerasi yang kuat.", color: "from-blue-600/20 to-cyan-600/20 border-blue-500/30" },
  { jenjang: "SMP", icon: "🔬", label: "SMP", style: "Concept Builder", desc: "Jembatan dari konkret ke abstrak. Peta konsep, latihan bertingkat, mulai penalaran matematis dan saintifik.", color: "from-indigo-600/20 to-violet-600/20 border-indigo-500/30" },
  { jenjang: "SMA", icon: "🎓", label: "SMA", style: "Depth & Exam Strategy", desc: "Kedalaman konsep, 'kenapa rumus ini bekerja', variasi soal HOTS, strategi waktu, UTBK/SNBT-ready.", color: "from-amber-600/20 to-orange-600/20 border-amber-500/30" },
  { jenjang: "SMK", icon: "🔧", label: "SMK", style: "Skill & Industry Coach", desc: "Studi kasus industri nyata, SOP, proyek portofolio, rubrik kompetensi kerja. Berorientasi praktik.", color: "from-slate-600/20 to-zinc-600/20 border-slate-500/30" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-indigo-400">🎓 CerdasAI</span>
            <span className="hidden sm:block text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/30">Multi-Agent Platform</span>
          </div>
          <nav className="flex items-center gap-1 sm:gap-2">
            <Link href="/chat" className="text-xs sm:text-sm text-emerald-400 font-medium hover:text-emerald-300 transition-colors px-2 py-1.5 rounded-lg hover:bg-emerald-500/10">Chatbot</Link>
            <Link href="/bimtest" className="text-xs sm:text-sm text-red-400 font-medium hover:text-red-300 transition-colors px-2 py-1.5 rounded-lg hover:bg-red-500/10">BimTest</Link>
            <Link href="/tutor" className="hidden sm:block text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors px-2 py-1.5 rounded-lg hover:bg-neutral-800">Tutor</Link>
            <Link href="/leveling" className="hidden sm:block text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors px-2 py-1.5 rounded-lg hover:bg-neutral-800">Diagnostik</Link>
            <Link href="/exam-sprint" className="hidden md:block text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors px-2 py-1.5 rounded-lg hover:bg-neutral-800">Exam Sprint</Link>
            <Link href="/review" className="hidden md:block text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors px-2 py-1.5 rounded-lg hover:bg-neutral-800">Review</Link>
            <Link href="/materi" className="hidden lg:block text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors px-2 py-1.5 rounded-lg hover:bg-neutral-800">Materi</Link>
            <Link href="/dashboard" className="text-xs sm:text-sm bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition-colors font-medium">Dashboard</Link>
            <ThemeToggleInline />
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-xs text-indigo-300 mb-6">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Multi-Agent AI + Pedagogical Framework — TK, SD, SMP, SMA, SMK
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
          Guru Privat AI yang{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
            Benar-Benar Memahami
          </span>{" "}
          Setiap Siswa
        </h1>

        <p className="text-lg text-neutral-400 max-w-3xl mx-auto mb-4">
          Bukan chatbot biasa. CerdasAI menggunakan <strong className="text-neutral-200">7 Agen AI yang berkoordinasi</strong> untuk mendiagnosis kemampuan, mengajar secara Sokratik, menilai per langkah, mendeteksi miskonsepsi, dan menjadwalkan review — semua otomatis, untuk semua jenjang.
        </p>
        <p className="text-sm text-neutral-500 mb-10">
          TK/PAUD · SD · SMP · SMA · SMK — 14 Mata Pelajaran · 200+ Node Kompetensi · Spaced Repetition Otomatis
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-16 flex-wrap">
          <Link href="/leveling" className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40">
            🔬 Mulai Diagnostik Gratis
          </Link>
          <Link href="/chat" className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-emerald-500/20">
            🤖 Coba Chatbot AI
          </Link>
          <Link href="/bimtest" className="bg-red-600 hover:bg-red-500 text-white px-8 py-3.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-red-500/20">
            📝 BimTest UTBK
          </Link>
          <Link href="/dashboard" className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 px-8 py-3.5 rounded-xl text-sm font-medium transition-all border border-neutral-700">
            📊 Lihat Progress
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {STATS.map((s) => (
            <div key={s.label} className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
              <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-[10px] text-neutral-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Agent Architecture */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <div className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2">Arsitektur Multi-Agent</div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">7 Agen AI yang Berkoordinasi</h2>
          <p className="text-sm text-neutral-400 max-w-2xl mx-auto">
            Setiap permintaan belajar melewati pipeline agen terkoordinasi — bukan satu model yang menjawab segalanya, tapi spesialis yang bekerja bersama dengan peran jelas.
          </p>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 mb-4">
          {/* Pipeline visual */}
          <div className="flex items-center justify-center gap-1.5 flex-wrap text-[10px] text-neutral-400 mb-6 p-3 bg-neutral-800/50 rounded-xl">
            <span className="bg-neutral-700/80 px-2.5 py-1 rounded-lg border border-neutral-600">👤 Siswa</span>
            <span className="text-neutral-600 font-bold">→</span>
            <span className="bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 px-2.5 py-1 rounded-lg font-medium">🧠 ORION-EDU</span>
            <span className="text-neutral-600 font-bold">→</span>
            <span className="bg-blue-500/20 border border-blue-500/30 text-blue-300 px-2.5 py-1 rounded-lg">📊 PLACER</span>
            <span className="text-neutral-600 font-bold">→</span>
            <span className="bg-teal-500/20 border border-teal-500/30 text-teal-300 px-2.5 py-1 rounded-lg">⚗️ Subject</span>
            <span className="text-neutral-600 font-bold">→</span>
            <span className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 px-2.5 py-1 rounded-lg">👨‍🏫 Tutor</span>
            <span className="text-neutral-600 font-bold">→</span>
            <span className="bg-amber-500/20 border border-amber-500/30 text-amber-300 px-2.5 py-1 rounded-lg">✏️ ITEMSMITH</span>
            <span className="text-neutral-600 font-bold">→</span>
            <span className="bg-orange-500/20 border border-orange-500/30 text-orange-300 px-2.5 py-1 rounded-lg">✅ GRADER</span>
            <span className="text-neutral-600 font-bold">→</span>
            <span className="bg-red-500/20 border border-red-500/30 text-red-300 px-2.5 py-1 rounded-lg">🛡️ QA Gates</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {AGENTS.map((agent) => (
              <div key={agent.name} className={`border rounded-xl p-4 ${agent.color}`}>
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xl">{agent.icon}</span>
                  <span className="text-[9px] font-bold text-neutral-500 bg-neutral-900/60 px-1.5 py-0.5 rounded">{agent.badge}</span>
                </div>
                <div className="text-sm font-bold text-neutral-100 mb-0.5">{agent.name}</div>
                <div className="text-[10px] text-neutral-500 font-semibold mb-2 uppercase tracking-wide">{agent.role}</div>
                <p className="text-xs text-neutral-400 leading-relaxed">{agent.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">Alur End-to-End</div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Cara Kerja CerdasAI</h2>
          <p className="text-sm text-neutral-400">Dari siswa datang sampai benar-benar menguasai materi</p>
        </div>
        <div className="space-y-3">
          {HOW_IT_WORKS.map((step) => (
            <div key={step.step} className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-neutral-800 border border-neutral-700 flex items-center justify-center text-lg">
                {step.icon}
              </div>
              <div className="flex-1 bg-neutral-800/40 border border-neutral-700 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-1.5">
                  <span className={`text-xs font-bold ${step.color} font-mono`}>STEP {step.step}</span>
                  <h3 className="text-sm font-bold text-neutral-100">{step.title}</h3>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Grid */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <div className="text-xs font-semibold text-purple-400 uppercase tracking-wider mb-2">Fitur Lengkap</div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Semua yang Dibutuhkan Siswa</h2>
          <p className="text-sm text-neutral-400">Dari diagnostik awal hingga persiapan ujian nasional</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <div key={f.title} className={`bg-gradient-to-br ${f.color} border rounded-2xl p-6 flex flex-col`}>
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{f.icon}</span>
                <span className="text-[9px] font-bold text-neutral-500 bg-neutral-900/60 px-2 py-0.5 rounded-full">{f.badge}</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-100 mb-2">{f.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-3">{f.desc}</p>
              <ul className="space-y-1.5 mb-5 flex-1">
                {f.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs text-neutral-300">
                    <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <Link href={f.link} className="text-center bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-700 hover:border-neutral-500 text-neutral-200 text-xs font-medium py-2 px-4 rounded-lg transition-all">
                {f.linkText} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Pedagogy per Jenjang */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <div className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">Bukan Satu Ukuran untuk Semua</div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Pedagogi Berbeda per Jenjang</h2>
          <p className="text-sm text-neutral-400 max-w-2xl mx-auto">
            Cara AI menjelaskan kepada siswa TK sangat berbeda dengan SMA. Bahasa, metode, durasi, dan contoh disesuaikan otomatis oleh Tutor Agent.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {PEDAGOGY.map((p) => (
            <div key={p.jenjang} className={`bg-gradient-to-br ${p.color} border rounded-2xl p-5`}>
              <div className="text-2xl mb-2">{p.icon}</div>
              <div className="text-xs font-bold text-neutral-100 mb-0.5">{p.label}</div>
              <div className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wide mb-2">{p.style}</div>
              <p className="text-xs text-neutral-400 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Subject Matrix */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <div className="text-xs font-semibold text-teal-400 uppercase tracking-wider mb-2">Cakupan Materi</div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">14 Mata Pelajaran Didukung</h2>
          <p className="text-sm text-neutral-400">Dari motorik TK hingga produktif SMK, semua dalam satu ekosistem terpadu</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {SUBJECTS.map((s) => (
            <div key={s.name} className={`${s.color} border rounded-xl p-3 text-center`}>
              <div className="text-xl mb-1">{s.icon}</div>
              <div className="text-xs font-semibold text-neutral-200 leading-tight">{s.name}</div>
              <div className="text-[9px] text-neutral-500 mt-1">{s.jenjang}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Kerangka Modul per Jenjang */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">Kerangka Bimbel Terstruktur</div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Modul Program Lengkap per Jenjang</h2>
          <p className="text-sm text-neutral-400 max-w-2xl mx-auto">
            Setiap jenjang punya struktur leveling, paket program, format pertemuan, kurikulum pilar, dan mekanisme review yang dirancang khusus — bukan template seragam.
          </p>
        </div>

        <div className="space-y-6">
          {JENJANG_MODULES.map((m) => (
            <div key={m.jenjang} className={`bg-gradient-to-br ${m.color} border rounded-2xl overflow-hidden`}>
              {/* Header */}
              <div className="flex items-start justify-between p-6 pb-4">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{m.icon}</div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-neutral-100">{m.jenjang}</h3>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${m.badgeColor}`}>{m.usia}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {m.paket.map((p) => (
                        <span key={p} className={`text-[10px] px-2 py-0.5 rounded-full border ${m.tagColor}`}>{p}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className={`border-t ${m.dividerColor} mx-6`} />

              <div className="p-6 pt-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Kolom 1: Domain & Kurikulum */}
                <div className="lg:col-span-1 space-y-4">
                  <div>
                    <div className={`text-[10px] font-bold uppercase tracking-wider ${m.accentColor} mb-2`}>Domain / Pilar Belajar</div>
                    <div className="space-y-2">
                      {m.domains.map((d) => (
                        <div key={d.name} className="flex items-start gap-2">
                          <span className="text-base flex-shrink-0 mt-0.5">{d.icon}</span>
                          <div>
                            <div className="text-xs font-semibold text-neutral-200 leading-tight">{d.name}</div>
                            <div className="text-[10px] text-neutral-500 leading-relaxed mt-0.5">{d.detail}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Kolom 2: Leveling & Format */}
                <div className="lg:col-span-1 space-y-4">
                  <div>
                    <div className={`text-[10px] font-bold uppercase tracking-wider ${m.accentColor} mb-2`}>Sistem Leveling</div>
                    <div className="bg-neutral-900/40 border border-neutral-700/50 rounded-xl p-3 space-y-2">
                      <div>
                        <div className="text-[9px] text-neutral-600 uppercase font-semibold mb-0.5">Struktur Level</div>
                        <div className="text-xs text-neutral-300 leading-relaxed">{m.leveling.label}</div>
                      </div>
                      <div>
                        <div className="text-[9px] text-neutral-600 uppercase font-semibold mb-0.5">Sub-Level</div>
                        <div className="text-[10px] text-neutral-400 leading-relaxed">{m.leveling.sublevel}</div>
                      </div>
                      <div>
                        <div className="text-[9px] text-neutral-600 uppercase font-semibold mb-0.5">Decision Rule</div>
                        <div className="text-[10px] text-neutral-400 leading-relaxed">{m.leveling.decision}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className={`text-[10px] font-bold uppercase tracking-wider ${m.accentColor} mb-2`}>Format Pertemuan</div>
                    <div className="bg-neutral-900/40 border border-neutral-700/50 rounded-xl p-3 space-y-2">
                      <div className="flex items-start gap-2">
                        <span className="text-xs">⏱️</span>
                        <div>
                          <div className="text-[9px] text-neutral-600 uppercase font-semibold">Durasi</div>
                          <div className="text-[10px] text-neutral-400">{m.format.durasi}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-xs">📅</span>
                        <div>
                          <div className="text-[9px] text-neutral-600 uppercase font-semibold">Frekuensi / Struktur</div>
                          <div className="text-[10px] text-neutral-400 leading-relaxed">{m.format.frekuensi}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-xs">🎯</span>
                        <div>
                          <div className="text-[9px] text-neutral-600 uppercase font-semibold">Program Intervensi</div>
                          <div className="text-[10px] text-neutral-400 leading-relaxed">{m.format.intervensi}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Kolom 3: Kurikulum & Evaluasi */}
                <div className="lg:col-span-1 space-y-4">
                  <div>
                    <div className={`text-[10px] font-bold uppercase tracking-wider ${m.accentColor} mb-2`}>Kerangka Kurikulum</div>
                    <div className="space-y-2.5">
                      {m.kurikulum.map((k) => (
                        <div key={k.pilar} className="bg-neutral-900/40 border border-neutral-700/50 rounded-xl p-3">
                          <div className="text-xs font-bold text-neutral-200 mb-2">{k.pilar}</div>
                          <ul className="space-y-1">
                            {k.items.map((item) => (
                              <li key={item} className="flex items-start gap-1.5 text-[10px] text-neutral-400">
                                <span className={`${m.accentColor} flex-shrink-0 mt-0.5`}>▸</span>
                                <span className="leading-relaxed">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-neutral-900/40 border border-neutral-700/50 rounded-xl p-3 space-y-2">
                    <div>
                      <div className="text-[9px] text-neutral-600 uppercase font-semibold mb-0.5">📊 Standar Latihan & Rubrik</div>
                      <div className="text-[10px] text-neutral-400 leading-relaxed">{m.rubrik}</div>
                    </div>
                    <div className={`border-t ${m.dividerColor} pt-2`}>
                      <div className="text-[9px] text-neutral-600 uppercase font-semibold mb-0.5">🔄 Siklus Review & Evaluasi</div>
                      <div className="text-[10px] text-neutral-400 leading-relaxed">{m.review}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Checklist Implementasi */}
        <div className="mt-8 bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
          <div className="flex items-start gap-3 mb-5">
            <span className="text-xl">✅</span>
            <div>
              <div className="text-sm font-bold text-neutral-100 mb-1">Checklist Implementasi Cepat (7 Hari)</div>
              <div className="text-xs text-neutral-500">Panduan memulai program bimbel terstruktur untuk setiap jenjang</div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { no: "01", task: "Tentukan target", desc: "PTS/PAS · AKM · UTBK · Sertifikasi — sesuaikan per jenjang" },
              { no: "02", task: "Pilih mapel per jenjang", desc: "Mapel inti wajib + mapel opsional sesuai kebutuhan siswa" },
              { no: "03", task: "Susun silabus 8–12 pertemuan", desc: "Mengacu peta kurikulum per jenjang di atas" },
              { no: "04", task: "Diagnostik + rubrik analisis", desc: "Tes awal + rubrik kesalahan per domain/pilar" },
              { no: "05", task: "Bank soal min. 100 soal/mapel", desc: "Mix mudah–sedang–tantangan dengan kunci + pembahasan" },
              { no: "06", task: "Format rapor bimbel", desc: "Kehadiran + skor awal→akhir + grafik topik + rekomendasi 2 minggu" },
            ].map((c) => (
              <div key={c.no} className="flex items-start gap-3 p-3 bg-neutral-800/40 border border-neutral-700 rounded-xl">
                <div className="w-6 h-6 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5 font-mono">{c.no}</div>
                <div>
                  <div className="text-xs font-semibold text-neutral-200">{c.task}</div>
                  <div className="text-[10px] text-neutral-500 mt-0.5 leading-relaxed">{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-neutral-800">
            <div className="text-xs text-neutral-500">Struktur folder: <span className="text-neutral-400 font-mono">00-Administrasi · 01-Diagnostik · 02-Modul Materi · 03-Latihan · 04-Tryout · 05-Rapor</span></div>
            <Link href="/leveling" className="flex-shrink-0 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2 rounded-xl text-xs font-bold transition-all">
              Mulai Diagnostik Sekarang →
            </Link>
          </div>
        </div>
      </section>

      {/* SOP & Template Operasional End-to-End */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">Template End-to-End</div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">SOP & Template Operasional Bimbel</h2>
          <p className="text-sm text-neutral-400 max-w-2xl mx-auto">
            Pola kerja yang bisa diulang untuk setiap sekolah dan jenjang — dari desain program hingga evaluasi dan perbaikan berkelanjutan.
          </p>
        </div>

        {/* SOP 9 Langkah */}
        <div className="mb-8">
          <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">Alur Kerja 9 Langkah — Satu Siklus Semester</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {SOP_TEMPLATE.sop.map((s) => (
              <div key={s.step} className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-4 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 text-xs font-bold font-mono flex items-center justify-center flex-shrink-0">{s.step}</div>
                <div>
                  <div className="text-xs font-bold text-neutral-100 mb-1">{s.title}</div>
                  <div className="text-[10px] text-neutral-500 leading-relaxed">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* 8 Dokumen Minimum */}
          <div>
            <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">Paket Dokumen Minimum — 1 Siklus Semester</div>
            <div className="space-y-2">
              {SOP_TEMPLATE.dokumen.map((d) => (
                <div key={d.no} className="flex items-start gap-3 bg-neutral-800/40 border border-neutral-700 rounded-xl p-3">
                  <div className="w-6 h-6 rounded-lg bg-violet-500/15 border border-violet-500/30 text-violet-400 text-[10px] font-bold font-mono flex items-center justify-center flex-shrink-0 mt-0.5">{d.no}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-neutral-100">{d.title}</span>
                      <span className="text-[9px] bg-neutral-700 text-neutral-400 px-1.5 py-0.5 rounded font-mono">{d.scope}</span>
                    </div>
                    <div className="text-[10px] text-neutral-500 mt-0.5 leading-relaxed">{d.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Struktur Folder + Instrumen per Jenjang */}
          <div className="space-y-5">
            <div>
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">Struktur Folder Standar (9 Folder)</div>
              <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                <div className="font-mono text-[10px] space-y-1.5">
                  {SOP_TEMPLATE.folder.map((f, i) => (
                    <div key={f} className="flex items-center gap-2">
                      <span className="text-neutral-600">📁</span>
                      <span className={i === 0 ? "text-indigo-400" : i === 8 ? "text-amber-400" : "text-neutral-400"}>{f}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-neutral-800 text-[10px] text-neutral-600">
                  Duplikasi struktur ini untuk setiap sekolah/jenjang — konsistensi memudahkan monitoring multi-kelas
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">Instrumen Diagnostik per Jenjang</div>
              <div className="space-y-2">
                {SOP_TEMPLATE.instrumen.map((inst) => (
                  <div key={inst.jenjang} className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm">{inst.icon}</span>
                      <span className="text-xs font-bold text-neutral-100">{inst.jenjang}</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-start gap-1.5">
                        <span className="text-[9px] font-bold text-blue-400 flex-shrink-0 mt-0.5">LIT</span>
                        <span className="text-[10px] text-neutral-400 leading-relaxed">{inst.lit}</span>
                      </div>
                      <div className="flex items-start gap-1.5">
                        <span className="text-[9px] font-bold text-amber-400 flex-shrink-0 mt-0.5">NUM</span>
                        <span className="text-[10px] text-neutral-400 leading-relaxed">{inst.num}</span>
                      </div>
                      <div className="flex items-start gap-1.5">
                        <span className="text-[9px] font-bold text-emerald-400 flex-shrink-0 mt-0.5">EXT</span>
                        <span className="text-[10px] text-neutral-400 leading-relaxed">{inst.extra}</span>
                      </div>
                      <div className="flex items-start gap-1.5 pt-1 border-t border-neutral-700">
                        <span className="text-[9px] font-bold text-purple-400 flex-shrink-0 mt-0.5">→</span>
                        <span className="text-[10px] text-purple-300 leading-relaxed font-medium">{inst.decision}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Studi ke Luar Negeri */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="bg-gradient-to-br from-sky-600/15 via-indigo-600/10 to-violet-600/15 border border-sky-500/30 rounded-2xl p-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-sky-500/15 border border-sky-500/30 rounded-full px-3 py-1 text-xs text-sky-300 mb-4">
              <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-pulse" />
              Program Internasional
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">Bimbel Studi ke Luar Negeri</h2>
            <p className="text-sm text-neutral-400 max-w-2xl mx-auto">
              Panduan end-to-end mulai dari memilih negara dan kampus, menyiapkan dokumen, mengurus visa, hingga berangkat — dengan checklist yang tepat per negara dan jenjang.
            </p>
          </div>

          {/* Alur 7 Langkah */}
          <div className="mb-8">
            <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">Alur Besar — 7 Tahap End-to-End</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {STUDI_LN.alur.map((a) => (
                <div key={a.step} className="bg-neutral-900/50 border border-neutral-700 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{a.icon}</span>
                    <span className="text-[10px] font-bold text-sky-400 font-mono">STEP {a.step}</span>
                  </div>
                  <div className="text-xs font-bold text-neutral-100 mb-1.5">{a.title}</div>
                  <div className="text-[10px] text-neutral-500 leading-relaxed">{a.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Checklist Dokumen */}
          <div className="mb-8">
            <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">Checklist Dokumen Lengkap (6 Kategori)</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {STUDI_LN.checklist.map((cat) => (
                <div key={cat.kategori} className="bg-neutral-900/50 border border-neutral-700 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-base">{cat.icon}</span>
                    <div className="text-xs font-bold text-sky-300">{cat.kategori}</div>
                  </div>
                  <ul className="space-y-2">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-1.5 text-[10px] text-neutral-400 leading-relaxed">
                        <span className="text-sky-500 flex-shrink-0 mt-0.5">▸</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Apostille vs Legalisasi */}
            <div>
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">Apostille vs Legalisasi Dokumen Indonesia</div>
              <div className="space-y-2">
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm">✅</span>
                    <span className="text-xs font-bold text-emerald-300">Apostille — Lebih Sederhana</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 leading-relaxed">{STUDI_LN.apostille.apostille}</p>
                </div>
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm">📋</span>
                    <span className="text-xs font-bold text-amber-300">Legalisasi Berantai — Lebih Panjang</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 leading-relaxed">{STUDI_LN.apostille.legalisasi}</p>
                </div>
              </div>
            </div>

            {/* Layanan Bimbel LN */}
            <div>
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">Yang Kami Bantu — 6 Layanan</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {STUDI_LN.layanan.map((l) => (
                  <div key={l.title} className="bg-neutral-900/50 border border-neutral-700 rounded-xl p-3">
                    <div className="text-base mb-1">{l.icon}</div>
                    <div className="text-xs font-bold text-neutral-100 mb-0.5">{l.title}</div>
                    <div className="text-[10px] text-neutral-500 leading-relaxed">{l.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-sky-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-xs text-neutral-500 max-w-md">
              <strong className="text-neutral-300">Checklist yang lebih presisi</strong> — sebutkan negara tujuan, jenjang (kursus/S1/S2/S3), target intake, dan sumber biaya untuk mendapatkan panduan langkah-per-minggu yang spesifik.
            </div>
            <Link href="/chat" className="flex-shrink-0 bg-sky-600 hover:bg-sky-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg shadow-sky-500/20">
              Konsultasi via Chatbot →
            </Link>
          </div>
        </div>
      </section>

      {/* Skill Graph Preview */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-xs font-semibold text-purple-400 uppercase tracking-wider mb-2">Skill Graph & Mastery Map</div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Progres Terukur di Setiap Node Kompetensi</h2>
            <p className="text-sm text-neutral-400 mb-4 leading-relaxed">
              Setiap kompetensi punya skor 0–100 yang diperbarui setiap sesi. Prerequisite graph memastikan siswa tidak lompat topik — tidak bisa masuk persamaan kuadrat kalau faktorisasi belum stabil.
            </p>
            <div className="grid grid-cols-2 gap-2 mb-6">
              {[
                { color: "bg-green-400", label: "Mastered (≥80)", desc: "Siap lanjut ke topik berikutnya" },
                { color: "bg-yellow-400", label: "Stable (60–79)", desc: "Sedang diperkuat dengan latihan" },
                { color: "bg-orange-400", label: "Learning (40–59)", desc: "Perlu latihan lebih banyak" },
                { color: "bg-red-400", label: "Remedial (<40)", desc: "Prioritas perbaikan segera" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-2 bg-neutral-800/40 border border-neutral-700 rounded-lg p-2.5">
                  <div className={`w-2.5 h-2.5 rounded-full ${item.color} mt-0.5 flex-shrink-0`} />
                  <div>
                    <div className="text-xs font-medium text-neutral-200">{item.label}</div>
                    <div className="text-[10px] text-neutral-500">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/dashboard" className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-all">
              Lihat Dashboard Lengkap →
            </Link>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Matematika SMP — Skill Graph</div>
              <div className="text-[10px] text-neutral-600 bg-neutral-800 px-2 py-0.5 rounded">Contoh Preview</div>
            </div>
            <div className="space-y-3">
              {[
                { node: "Operasi Aljabar", score: 85, status: "mastered", prereq: null },
                { node: "Faktorisasi", score: 74, status: "stable", prereq: "Operasi Aljabar" },
                { node: "Persamaan Linear (SPLTV)", score: 68, status: "stable", prereq: "Faktorisasi" },
                { node: "SPLDV — Eliminasi", score: 52, status: "learning", prereq: "SPLTV" },
                { node: "SPLDV — Substitusi", score: 45, status: "learning", prereq: "SPLDV Eliminasi" },
                { node: "Persamaan Kuadrat", score: 28, status: "remedial", prereq: "Faktorisasi", locked: true },
              ].map((item, i) => (
                <div key={item.node} className="flex items-center gap-3">
                  <div className="w-5 flex flex-col items-center flex-shrink-0">
                    {i > 0 && <div className="w-px h-3 bg-neutral-700 -mt-3 mb-1" />}
                    <div className={`w-2.5 h-2.5 rounded-full ${
                      item.status === "mastered" ? "bg-green-400" :
                      item.status === "stable" ? "bg-yellow-400" :
                      item.status === "learning" ? "bg-orange-400" : "bg-red-400"
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className={`text-xs font-medium truncate ${item.locked ? "text-neutral-600" : "text-neutral-200"}`}>
                        {item.locked && "🔒 "}{item.node}
                      </span>
                      <span className={`text-xs font-bold flex-shrink-0 ${
                        item.status === "mastered" ? "text-green-400" :
                        item.status === "stable" ? "text-yellow-400" :
                        item.status === "learning" ? "text-orange-400" : "text-red-400"
                      }`}>{item.score}</span>
                    </div>
                    <div className="w-full bg-neutral-800 rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${
                        item.status === "mastered" ? "bg-green-400" :
                        item.status === "stable" ? "bg-yellow-400" :
                        item.status === "learning" ? "bg-orange-400" : "bg-red-400"
                      }`} style={{ width: `${item.score}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-neutral-800 grid grid-cols-4 gap-1 text-center">
              {[{c:"text-green-400",v:"1",l:"Mastered"},{c:"text-yellow-400",v:"2",l:"Stable"},{c:"text-orange-400",v:"2",l:"Learning"},{c:"text-red-400",v:"1",l:"Remedial"}].map(x=>(
                <div key={x.l}><div className={`text-sm font-bold ${x.c}`}>{x.v}</div><div className="text-[9px] text-neutral-600">{x.l}</div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BimTest Highlight */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="bg-gradient-to-br from-red-600/15 via-orange-600/10 to-amber-600/15 border border-red-500/30 rounded-2xl p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div>
              <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-500/30 rounded-full px-3 py-1 text-xs text-red-300 mb-4">
                <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-pulse" />
                UTBK / SNBT Bootcamp
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">BimTest UTBK — Naik Skor Terukur</h2>
              <p className="text-sm text-neutral-400 mb-5 leading-relaxed">
                Bukan tryout biasa yang berhenti di angka. BimTest menggunakan siklus <strong className="text-neutral-200">Tryout → Bedah → Remedial → Retest</strong> sampai setiap indikator benar-benar naik dan tervalidasi.
              </p>
              <div className="grid grid-cols-2 gap-2 mb-6">
                {[
                  { label: "Track Saintek", desc: "Teknik/IT · Kedokteran · Balanced", icon: "⚙️" },
                  { label: "Track Soshum", desc: "Ekonomi · Hukum/Sospol · Balanced", icon: "⚖️" },
                  { label: "14/30/60 Hari", desc: "Pilih durasi sesuai waktu tersisa", icon: "📅" },
                  { label: "Readiness Meter", desc: "Progres terlihat nyata setiap minggu", icon: "📊" },
                ].map((item) => (
                  <div key={item.label} className="bg-neutral-900/50 border border-neutral-700 rounded-xl p-3">
                    <div className="text-base mb-1">{item.icon}</div>
                    <div className="text-xs font-bold text-neutral-200">{item.label}</div>
                    <div className="text-[10px] text-neutral-500 mt-0.5">{item.desc}</div>
                  </div>
                ))}
              </div>
              <Link href="/bimtest" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-lg shadow-red-500/20">
                Mulai BimTest UTBK →
              </Link>
            </div>
            <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-5">
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">Siklus BimTest (Loop Perbaikan)</div>
              <div className="space-y-2.5">
                {[
                  { step: "1", title: "Diagnostik Awal", desc: "Peta indikator merah/kuning/hijau per komponen mapel", color: "bg-blue-500/15 border-blue-500/30 text-blue-300" },
                  { step: "2", title: "Daily Mission Adaptif", desc: "Tugas harian otomatis dari indikator dengan skor terendah", color: "bg-indigo-500/15 border-indigo-500/30 text-indigo-300" },
                  { step: "3", title: "Tryout Terarah", desc: "Simulasi sesuai track jurusan + analisis mendalam", color: "bg-amber-500/15 border-amber-500/30 text-amber-300" },
                  { step: "4", title: "Bedah & Remedial", desc: "Pembahasan soal salah + latihan penawar spesifik per miskonsepsi", color: "bg-orange-500/15 border-orange-500/30 text-orange-300" },
                  { step: "5", title: "Retest & Validasi", desc: "Konfirmasi indikator naik sebelum beralih ke topik berikutnya", color: "bg-green-500/15 border-green-500/30 text-green-300" },
                ].map((item) => (
                  <div key={item.step} className={`${item.color} border rounded-lg p-3 flex items-start gap-2.5`}>
                    <span className="text-xs font-bold font-mono opacity-60 flex-shrink-0 mt-0.5 w-4">{item.step}.</span>
                    <div>
                      <div className="text-xs font-bold mb-0.5">{item.title}</div>
                      <div className="text-[10px] opacity-70 leading-relaxed">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="bg-gradient-to-br from-indigo-600/20 via-purple-600/10 to-pink-600/20 border border-indigo-500/30 rounded-2xl p-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Siap Mulai Belajar Lebih Cerdas?</h2>
          <p className="text-sm text-neutral-400 mb-2">
            Mulai dengan diagnostik gratis untuk mengetahui level dan mendapatkan rencana belajar yang benar-benar dipersonalisasi.
          </p>
          <p className="text-xs text-neutral-600 mb-8">Tidak perlu daftar akun — langsung bisa digunakan</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/leveling" className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-500/25">
              🔬 Mulai Diagnostik Sekarang
            </Link>
            <Link href="/chat" className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3.5 rounded-xl text-sm font-bold transition-all">
              🤖 Langsung Ke Chatbot AI
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-800 mt-8">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 text-xs">
            {[
              { title: "Belajar", links: [{ href: "/chat", label: "Chatbot AI" }, { href: "/tutor", label: "Tutor Terbimbing" }, { href: "/leveling", label: "Diagnostik" }, { href: "/review", label: "Spaced Review" }] },
              { title: "Persiapan Ujian", links: [{ href: "/bimtest", label: "BimTest UTBK" }, { href: "/exam-sprint", label: "Exam Sprint" }, { href: "/materi", label: "Bank Materi" }, { href: "/modul-ajar", label: "Modul Ajar" }] },
              { title: "Progress", links: [{ href: "/dashboard", label: "Dashboard" }, { href: "/rapor", label: "Rapor" }, { href: "/monitoring", label: "Monitoring" }, { href: "/parent", label: "Parent Portal" }] },
              { title: "Jenjang", links: [{ href: "/leveling", label: "🧒 TK / PAUD" }, { href: "/leveling", label: "📚 Sekolah Dasar" }, { href: "/leveling", label: "🔬 SMP" }, { href: "/leveling", label: "🎓 SMA · 🔧 SMK" }] },
            ].map((col) => (
              <div key={col.title}>
                <div className="font-semibold text-neutral-300 mb-2">{col.title}</div>
                <div className="space-y-1.5 text-neutral-500">
                  {col.links.map((l) => (
                    <div key={l.label}><Link href={l.href} className="hover:text-neutral-300 transition-colors">{l.label}</Link></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-neutral-800 pt-4 text-center text-xs text-neutral-700">
            CerdasAI — Bimbingan Belajar Multi-Agent AI · TK, SD, SMP, SMA, SMK · 14 Mapel · 200+ Kompetensi · Spaced Repetition
          </div>
        </div>
      </footer>
    </div>
  );
}
