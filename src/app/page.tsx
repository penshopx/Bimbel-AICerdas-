import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-xl font-bold text-indigo-400">🎓 CerdasAI</div>
          <nav className="flex items-center gap-4">
            <Link
              href="/tutor"
              className="text-sm text-neutral-400 hover:text-white transition-colors"
            >
              Tutor
            </Link>
            <Link
              href="/dashboard"
              className="text-sm text-neutral-400 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-xs text-indigo-300 mb-6">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Powered by Multi-Agent AI Architecture
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
          Bimbingan Belajar{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            Cerdas & Adaptif
          </span>{" "}
          untuk SD, SMP, SMA
        </h1>

        <p className="text-lg text-neutral-400 max-w-2xl mx-auto mb-10">
          Sistem multi-agent dengan Agen Orchestrator dan Agen Spesialis untuk
          personalisasi pembelajaran Matematika, Fisika, Kimia, dan Biologi
          secara real-time.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/tutor"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl text-sm font-medium transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30"
          >
            Mulai Belajar Sekarang
          </Link>
          <Link
            href="/dashboard"
            className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 px-8 py-3 rounded-xl text-sm font-medium transition-all border border-neutral-700"
          >
            Lihat Progress
          </Link>
        </div>
      </section>

      {/* Agent Architecture */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-center mb-2">
          Arsitektur Multi-Agent
        </h2>
        <p className="text-sm text-neutral-500 text-center mb-10 max-w-xl mx-auto">
          Setiap permintaan siswa diorkestrasi oleh pipeline agen yang saling
          bekerja sama untuk menghasilkan pengalaman belajar yang optimal.
        </p>

        {/* Orchestrator */}
        <div className="flex justify-center mb-8">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-center shadow-2xl shadow-indigo-500/20 max-w-sm">
            <div className="text-3xl mb-2">🎯</div>
            <div className="text-lg font-bold">ORION-EDU</div>
            <div className="text-xs text-indigo-200 mt-1">
              Orchestrator Agent
            </div>
            <p className="text-xs text-indigo-100/70 mt-2">
              Merencanakan sesi, memilih agen spesialis, dan menyatukan output
              menjadi pengalaman belajar yang koheren.
            </p>
          </div>
        </div>

        {/* Connection line */}
        <div className="flex justify-center">
          <div className="w-0.5 h-8 bg-gradient-to-b from-indigo-500 to-neutral-700" />
        </div>

        {/* Specialist Agents */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-6">
          {[
            { icon: "📐", name: "MATH-AGENT", desc: "Spesialis Matematika" },
            { icon: "⚡", name: "PHYS-AGENT", desc: "Spesialis Fisika" },
            { icon: "🧪", name: "CHEM-AGENT", desc: "Spesialis Kimia" },
            { icon: "🧬", name: "BIO-AGENT", desc: "Spesialis Biologi" },
            { icon: "📚", name: "TUTOR JENJANG", desc: "SD / SMP / SMA" },
            { icon: "✏️", name: "ITEMSMITH", desc: "Generator Soal" },
            { icon: "📊", name: "GRADER", desc: "Penilai & Evaluator" },
            { icon: "✅", name: "FACT-CHECKER", desc: "Quality Gate" },
          ].map((agent) => (
            <div
              key={agent.name}
              className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4 text-center hover:border-neutral-600 transition-all"
            >
              <div className="text-2xl mb-2">{agent.icon}</div>
              <div className="text-xs font-semibold text-neutral-300">
                {agent.name}
              </div>
              <div className="text-[10px] text-neutral-500 mt-1">
                {agent.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-center mb-10">
          Cara Kerja Pipeline
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            {
              step: "1",
              icon: "🎯",
              title: "Intake",
              desc: "ORION-EDU menganalisis permintaan siswa",
            },
            {
              step: "2",
              icon: "🗺️",
              title: "Diagnose",
              desc: "Pemetaan kompetensi & prasyarat",
            },
            {
              step: "3",
              icon: "📚",
              title: "Teach",
              desc: "Subject Agent + Tutor jenjang menyiapkan materi",
            },
            {
              step: "4",
              icon: "✏️",
              title: "Practice",
              desc: "ITEMSMITH menghasilkan soal bertingkat",
            },
            {
              step: "5",
              icon: "✅",
              title: "Quality",
              desc: "Fact-checker & safeguard memverifikasi",
            },
          ].map((item) => (
            <div key={item.step} className="relative">
              <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4 text-center h-full">
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="text-xs font-bold text-indigo-400 mb-1">
                  STEP {item.step}
                </div>
                <div className="text-sm font-semibold text-neutral-200">
                  {item.title}
                </div>
                <p className="text-[11px] text-neutral-500 mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Subjects */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-center mb-2">
          Mata Pelajaran Eksakta
        </h2>
        <p className="text-sm text-neutral-500 text-center mb-10">
          Fokus pada mata pelajaran prioritas dengan pendekatan kompetensi.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: "📐",
              name: "Matematika",
              grades: "SD / SMP / SMA",
              topics: "Aljabar, Geometri, Kalkulus, Statistika",
            },
            {
              icon: "⚡",
              name: "Fisika",
              grades: "SMP / SMA",
              topics: "Mekanika, Listrik, Gelombang, Termodinamika",
            },
            {
              icon: "🧪",
              name: "Kimia",
              grades: "SMA",
              topics: "Mol, Stoikiometri, Asam-Basa, Redoks",
            },
            {
              icon: "🧬",
              name: "Biologi",
              grades: "SMA",
              topics: "Sel, Genetika, Evolusi, Ekologi",
            },
          ].map((subject) => (
            <div
              key={subject.name}
              className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-5 hover:border-neutral-600 transition-all"
            >
              <div className="text-3xl mb-3">{subject.icon}</div>
              <div className="text-lg font-bold text-neutral-200">
                {subject.name}
              </div>
              <div className="text-xs text-indigo-400 font-medium mt-1">
                {subject.grades}
              </div>
              <p className="text-xs text-neutral-500 mt-2">{subject.topics}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-500/20 rounded-2xl p-10">
          <h2 className="text-2xl font-bold mb-3">Siap Mulai Belajar?</h2>
          <p className="text-sm text-neutral-400 mb-6">
            Pilih jenjang dan mata pelajaran, lalu katakan topik yang ingin
            dipelajari. Sistem multi-agent akan menyusun rencana belajar
            personal untukmu.
          </p>
          <Link
            href="/tutor"
            className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl text-sm font-medium transition-all shadow-lg shadow-indigo-500/20"
          >
            Buka Tutor AI
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-xs text-neutral-600">
          CerdasAI — Bimbingan Belajar Multi-Agent untuk SD, SMP, SMA
        </div>
      </footer>
    </div>
  );
}
