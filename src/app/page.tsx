import Link from "next/link";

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
