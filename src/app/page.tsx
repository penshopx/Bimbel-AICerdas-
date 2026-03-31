import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-xl font-bold text-indigo-400">🎓 CerdasAI</div>
          <nav className="flex items-center gap-4">
            <Link href="/chat" className="text-sm text-emerald-400 font-medium hover:text-emerald-300 transition-colors">Chatbot</Link>
            <Link href="/bimtest" className="text-sm text-red-400 font-medium hover:text-red-300 transition-colors">BimTest</Link>
            <Link href="/tutor" className="text-sm text-neutral-400 hover:text-white transition-colors">Tutor</Link>
            <Link href="/leveling" className="text-sm text-neutral-400 hover:text-white transition-colors">Diagnostik</Link>
            <Link href="/exam-sprint" className="text-sm text-neutral-400 hover:text-white transition-colors">Exam Sprint</Link>
            <Link href="/review" className="text-sm text-neutral-400 hover:text-white transition-colors">Review</Link>
            <Link href="/materi" className="text-sm text-neutral-400 hover:text-white transition-colors">Materi</Link>
            <Link href="/dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors">Dashboard</Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-xs text-indigo-300 mb-6">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Multi-Agent AI + Pedagogical Framework
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
          Bimbingan Belajar{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            Cerdas & Adaptif
          </span>{" "}
          untuk TK, SD, SMP, SMA, SMK
        </h1>

        <p className="text-lg text-neutral-400 max-w-2xl mx-auto mb-10">
          Sistem multi-agent dengan Agen Orchestrator dan Agen Spesialis.
          Mengikuti framework pedagogikal end-to-end: Leveling &rarr; Kurikulum &rarr; Modul Ajar &rarr; Asesmen &rarr; Monitoring &rarr; Rapor.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/chat" className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-xl text-sm font-bold transition-all shadow-lg shadow-emerald-500/20">
            Chatbot AI (Interaktif)
          </Link>
          <Link href="/leveling" className="bg-green-600 hover:bg-green-500 text-white px-8 py-3 rounded-xl text-sm font-medium transition-all shadow-lg shadow-green-500/20">
            Mulai Diagnostik
          </Link>
          <Link href="/tutor" className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl text-sm font-medium transition-all shadow-lg shadow-indigo-500/20">
            Buka Tutor AI
          </Link>
          <Link href="/dashboard" className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 px-8 py-3 rounded-xl text-sm font-medium transition-all border border-neutral-700">
            Lihat Progress
          </Link>
        </div>
      </section>

      {/* Chatbot Feature Highlight */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border border-emerald-500/30 rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">Fitur Utama</div>
              <h2 className="text-2xl font-bold mb-3">Chatbot Agentic Interaktif</h2>
              <p className="text-sm text-neutral-300 mb-4">
                Bukan sekadar chatbot biasa. Sistem multi-agent dengan pola pembelajaran yang membuat siswa aktif berpikir:
              </p>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li className="flex items-center gap-2"><span className="text-emerald-400">1.</span> Chatbot tanya balik untuk memperjelas</li>
                <li className="flex items-center gap-2"><span className="text-emerald-400">2.</span> Step-by-step + cek paham tiap langkah</li>
                <li className="flex items-center gap-2"><span className="text-emerald-400">3.</span> Siswa coba dulu, baru diberi opsi pilihan</li>
                <li className="flex items-center gap-2"><span className="text-emerald-400">4.</span> Kunci jawaban + pembahasan + referensi</li>
              </ul>
            </div>
            <div className="space-y-3">
              <div className="bg-neutral-900/50 rounded-xl p-3 border border-neutral-700">
                <div className="text-xs text-emerald-400 mb-1">Kak Ahli (Orchestrator SMA)</div>
                <div className="text-sm text-neutral-200">Kamu mau belajar Fisika, Kimia, atau Biologi?</div>
              </div>
              <div className="bg-indigo-600/20 rounded-xl p-3 border border-indigo-500/30 ml-8">
                <div className="text-xs text-indigo-400 mb-1">Siswa</div>
                <div className="text-sm text-neutral-200">Fisika, topik Hukum Newton</div>
              </div>
              <div className="bg-neutral-900/50 rounded-xl p-3 border border-neutral-700">
                <div className="text-xs text-emerald-400 mb-1">Kak Fisika (Agen Fisika)</div>
                <div className="text-sm text-neutral-200">Sebelum aku bantu, kamu sudah punya langkah awal? Coba tulis 1 langkah pertama...</div>
              </div>
              <div className="flex gap-2 mt-2">
                <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded">Sudah paham</span>
                <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded">Belum paham</span>
                <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">Pakai contoh lain</span>
              </div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <Link href="/chat" className="inline-block bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-xl text-sm font-bold transition-all">
              Coba Chatbot Sekarang
            </Link>
          </div>
        </div>
      </section>

      {/* Jenjang Coverage */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-center mb-2">Cakupan Semua Jenjang</h2>
        <p className="text-sm text-neutral-500 text-center mb-10 max-w-xl mx-auto">
          Setiap jenjang memiliki gaya pedagogi, durasi sesi, dan pendekatan yang berbeda.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { jenjang: "TK", icon: "🧒", label: "Taman Kanak-Kanak", style: "Bermain-sambil-belajar", durasi: "7-15 menit", color: "from-pink-600 to-rose-600" },
            { jenjang: "SD", icon: "📚", label: "Sekolah Dasar", style: "Konkret & visual", durasi: "35-40 menit", color: "from-blue-600 to-cyan-600" },
            { jenjang: "SMP", icon: "🔬", label: "Sekolah Menengah Pertama", style: "Transisi ke abstrak", durasi: "40-45 menit", color: "from-indigo-600 to-violet-600" },
            { jenjang: "SMA", icon: "🎓", label: "Sekolah Menengah Atas", style: "Abstrak & mendalam", durasi: "45-90 menit", color: "from-amber-600 to-orange-600" },
            { jenjang: "SMK", icon: "🔧", label: "Sekolah Menengah Kejuruan", style: "Kompetensi industri", durasi: "45-90 menit", color: "from-slate-600 to-zinc-600" },
          ].map((item) => (
            <div key={item.jenjang} className={`bg-gradient-to-br ${item.color} rounded-xl p-4 text-center`}>
              <div className="text-3xl mb-2">{item.icon}</div>
              <div className="text-lg font-bold">{item.jenjang}</div>
              <div className="text-[10px] text-white/70 mt-1">{item.label}</div>
              <div className="text-xs text-white/90 mt-2 font-medium">{item.style}</div>
              <div className="text-[10px] text-white/60 mt-1">{item.durasi}/sesi</div>
            </div>
          ))}
        </div>
      </section>

      {/* Agent Architecture */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-center mb-2">Arsitektur Multi-Agent</h2>
        <p className="text-sm text-neutral-500 text-center mb-10 max-w-xl mx-auto">
          Setiap permintaan siswa diorkestrasi oleh pipeline agen yang saling bekerja sama.
        </p>

        {/* Orchestrator */}
        <div className="flex justify-center mb-8">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-center shadow-2xl shadow-indigo-500/20 max-w-sm">
            <div className="text-3xl mb-2">🎯</div>
            <div className="text-lg font-bold">ORION-EDU</div>
            <div className="text-xs text-indigo-200 mt-1">Orchestrator Agent</div>
            <p className="text-xs text-indigo-100/70 mt-2">
              Merencanakan sesi berdasarkan jenjang, memilih agen spesialis, memastikan quality gate.
            </p>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-0.5 h-8 bg-gradient-to-b from-indigo-500 to-neutral-700" />
        </div>

        {/* Specialist Agents */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-6">
          {[
            { icon: "📐", name: "MATH-AGENT", desc: "Matematika" },
            { icon: "⚡", name: "PHYS-AGENT", desc: "Fisika" },
            { icon: "🧪", name: "CHEM-AGENT", desc: "Kimia" },
            { icon: "🧬", name: "BIO-AGENT", desc: "Biologi" },
            { icon: "📚", name: "TUTOR", desc: "TK/SD/SMP/SMA/SMK" },
            { icon: "✏️", name: "ITEMSMITH", desc: "Generator Soal" },
            { icon: "📊", name: "GRADER", desc: "Penilai & Evaluator" },
            { icon: "🔧", name: "REPAIR", desc: "Remedial Misconception" },
            { icon: "✅", name: "FACT-CHECKER", desc: "Quality Gate" },
            { icon: "🛡️", name: "SAFEGUARD", desc: "Safety Gate" },
          ].map((agent) => (
            <div key={agent.name} className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4 text-center hover:border-neutral-600 transition-all">
              <div className="text-2xl mb-2">{agent.icon}</div>
              <div className="text-xs font-semibold text-neutral-300">{agent.name}</div>
              <div className="text-[10px] text-neutral-500 mt-1">{agent.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pedagogical Framework */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-center mb-2">Framework Pedagogikal End-to-End</h2>
        <p className="text-sm text-neutral-500 text-center mb-10">
          SOP lengkap dari desain hingga evaluasi, mengikuti kurikulum nasional.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { step: "1", icon: "📋", title: "Parameter Jenjang", desc: "Tentukan jenjang, kurikulum, batasan durasi" },
            { step: "2", icon: "🗺️", title: "Peta Kurikulum", desc: "Kompetensi, topik, alokasi waktu per level" },
            { step: "3", icon: "📊", title: "Leveling & Diagnostik", desc: "Asesmen awal → penentuan level siswa" },
            { step: "4", icon: "📖", title: "Modul Ajar", desc: "Pembuka → Inti → Penutup + diferensiasi" },
            { step: "5", icon: "✏️", title: "Asesmen & Rubrik", desc: "Blueprint, formatif, sumatif, rubrik per level" },
            { step: "6", icon: "📈", title: "Monitoring", desc: "Mingguan & bulanan, intervensi tepat waktu" },
            { step: "7", icon: "📄", title: "Rapor Ringkas", desc: "Capaian, kekuatan, rekomendasi 4 minggu" },
            { step: "8", icon: "🔄", title: "PDCA", desc: "Rapat perbaikan, revisi modul & leveling" },
          ].map((item) => (
            <div key={item.step} className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-bold flex items-center justify-center">{item.step}</div>
                <span className="text-lg">{item.icon}</span>
              </div>
              <div className="text-sm font-semibold text-neutral-200">{item.title}</div>
              <p className="text-[11px] text-neutral-500 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Subjects */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-center mb-2">Mata Pelajaran & Area</h2>
        <p className="text-sm text-neutral-500 text-center mb-10">
          Cakupan berbeda per jenjang, dari motorik TK hingga produktif SMK.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { icon: "✋", name: "Motorik", jenjang: "TK", color: "bg-pink-500/10 border-pink-500/20" },
            { icon: "🤝", name: "Sosial-Emosional", jenjang: "TK", color: "bg-violet-500/10 border-violet-500/20" },
            { icon: "📖", name: "Literasi", jenjang: "TK/SD", color: "bg-rose-500/10 border-rose-500/20" },
            { icon: "🔢", name: "Numerasi", jenjang: "TK/SD", color: "bg-amber-500/10 border-amber-500/20" },
            { icon: "📐", name: "Matematika", jenjang: "SD/SMP/SMA/SMK", color: "bg-blue-500/10 border-blue-500/20" },
            { icon: "🔬", name: "IPA", jenjang: "SD/SMP", color: "bg-teal-500/10 border-teal-500/20" },
            { icon: "⚡", name: "Fisika", jenjang: "SMP/SMA/SMK", color: "bg-green-500/10 border-green-500/20" },
            { icon: "🧪", name: "Kimia", jenjang: "SMP/SMA/SMK", color: "bg-yellow-500/10 border-yellow-500/20" },
            { icon: "🧬", name: "Biologi", jenjang: "SMP/SMA", color: "bg-emerald-500/10 border-emerald-500/20" },
            { icon: "🔧", name: "Produktif", jenjang: "SMK", color: "bg-slate-500/10 border-slate-500/20" },
          ].map((subj) => (
            <div key={subj.name} className={`${subj.color} border rounded-xl p-3 text-center`}>
              <div className="text-xl mb-1">{subj.icon}</div>
              <div className="text-xs font-semibold text-neutral-200">{subj.name}</div>
              <div className="text-[10px] text-neutral-500 mt-1">{subj.jenjang}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-500/20 rounded-2xl p-10">
          <h2 className="text-2xl font-bold mb-3">Siap Mulai?</h2>
          <p className="text-sm text-neutral-400 mb-6">
            Mulai dengan asesmen diagnostik untuk menentukan level siswa, atau langsung buka tutor untuk sesi belajar.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/leveling" className="bg-green-600 hover:bg-green-500 text-white px-8 py-3 rounded-xl text-sm font-medium transition-all">
              Mulai Diagnostik
            </Link>
            <Link href="/tutor" className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl text-sm font-medium transition-all">
              Buka Tutor AI
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-xs text-neutral-600">
          CerdasAI — Bimbingan Belajar Multi-Agent untuk TK, SD, SMP, SMA, SMK
        </div>
      </footer>
    </div>
  );
}
