"use client";

import { useState } from "react";
import Link from "next/link";

type Rumpun = "saintek" | "soshum";
type Durasi = 14 | 30 | 60;
type TrackSaintek = "teknik-it" | "kedokteran" | "saintek-balanced";
type TrackSoshum = "ekonomi-bisnis" | "hukum-sospol" | "soshum-balanced";

interface TrackInfo {
  id: string;
  label: string;
  icon: string;
  desc: string;
  focus: string;
  color: string;
}

const SAINTEK_TRACKS: TrackInfo[] = [
  { id: "teknik-it", label: "Teknik / IT", icon: "⚙️", desc: "Quant-heavy: Mat + Fis dominan", focus: "Kecepatan & akurasi hitung, aljabar, logika kuantitatif", color: "from-blue-600 to-cyan-600" },
  { id: "kedokteran", label: "Kedokteran / Kesehatan", icon: "🏥", desc: "Bio-Chem heavy: Bio + Kim dominan", focus: "Pemahaman konsep Bio/Kimia + ketelitian detail", color: "from-green-600 to-emerald-600" },
  { id: "saintek-balanced", label: "Saintek Balanced", icon: "📊", desc: "Semua mapel rata (untuk yang belum yakin)", focus: "Penutupan gap merata + temukan pengungkit skor", color: "from-indigo-600 to-violet-600" },
];

const SOSHUM_TRACKS: TrackInfo[] = [
  { id: "ekonomi-bisnis", label: "Ekonomi / Bisnis", icon: "📈", desc: "Data + reasoning: Eko dominan", focus: "Interpretasi data/grafik + logika pilihan", color: "from-amber-600 to-orange-600" },
  { id: "hukum-sospol", label: "Hukum / Sospol", icon: "⚖️", desc: "Verbal + argument: Geo/Sosio/Sejarah", focus: "Pemahaman bacaan, penalaran, eliminasi opsi", color: "from-rose-600 to-pink-600" },
  { id: "soshum-balanced", label: "Soshum Balanced", icon: "📚", desc: "Semua mapel rata", focus: "Peta indikator lintas mapel + prioritas mingguan", color: "from-purple-600 to-fuchsia-600" },
];

const DURASI_INFO: Record<Durasi, { label: string; tagline: string; desc: string; fitur: string[] }> = {
  14: {
    label: "14 Hari",
    tagline: "Last-mile boost",
    desc: "Fokus pengungkit skor terbesar untuk finishing",
    fitur: ["Diagnostik cepat + baseline", "Fokus 3-5 indikator pengungkit", "Tryout ringkas + bedah cepat", "Retest untuk konfirmasi naik"],
  },
  30: {
    label: "30 Hari",
    tagline: "Score climb terstruktur",
    desc: "Peningkatan skor terukur + penutupan gap lebih luas",
    fitur: ["Diagnostik lengkap + peta indikator", "Rotasi prioritas mingguan", "Tryout mingguan + retest", "Weekly report lengkap", "Playbook kesalahan personal"],
  },
  60: {
    label: "60 Hari",
    tagline: "Mastery + stamina tryout",
    desc: "Progress stabil, tahan tekanan, foundation kuat",
    fitur: ["3 fase: Foundation → Intensification → Simulation", "Mixed practice lebih banyak", "Tryout lengkap + analitik mendalam", "Grafik tren progres 60 hari", "Recovery plan anti-drop"],
  },
};

export default function BimTestPage() {
  const [rumpun, setRumpun] = useState<Rumpun>("saintek");
  const [durasi, setDurasi] = useState<Durasi>(30);
  const [selectedTrack, setSelectedTrack] = useState<string>("saintek-balanced");
  const [showProgramDetail, setShowProgramDetail] = useState(false);

  const tracks = rumpun === "saintek" ? SAINTEK_TRACKS : SOSHUM_TRACKS;
  const durasiInfo = DURASI_INFO[durasi];
  const selectedTrackInfo = tracks.find((t) => t.id === selectedTrack);

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">CerdasAI</Link>
            <span className="text-xs bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full font-semibold">BimTest UTBK</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/chat" className="text-sm text-neutral-400 hover:text-white transition-colors">Chatbot</Link>
            <Link href="/bimtest" className="text-sm text-red-400 font-medium">BimTest</Link>
            <Link href="/dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors">Dashboard</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4">
        {/* HERO */}
        <section className="py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-1.5 text-xs text-red-300 mb-6">
            <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
            Bootcamp UTBK by CerdasAI
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            BimTest UTBK:{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
              Naik Skor Terukur
            </span>{" "}
            dalam {durasiInfo.label}
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto mb-8">
            Bootcamp UTBK dengan track hybrid (Saintek/Soshum) yang diarahkan ke jurusan target.
            Berbasis diagnostik, latihan adaptif, dan retest sampai indikator naik.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
            <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
              <div className="text-2xl mb-1">📊</div>
              <div className="text-xs text-neutral-300">Diagnosis → peta indikator lemah → rencana harian otomatis</div>
            </div>
            <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
              <div className="text-2xl mb-1">🔄</div>
              <div className="text-xs text-neutral-300">Tryout → Bedah → Remedial → Retest (bukan sekali lewat)</div>
            </div>
            <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
              <div className="text-2xl mb-1">🎯</div>
              <div className="text-xs text-neutral-300">Readiness meter menuju target skor + fokus mingguan</div>
            </div>
          </div>
        </section>

        {/* STEP 1: Pilih Rumpun */}
        <section className="mb-10">
          <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-4">1. Pilih Rumpun</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => { setRumpun("saintek"); setSelectedTrack("saintek-balanced"); }}
              className={`p-6 rounded-xl border text-left transition-all ${
                rumpun === "saintek"
                  ? "bg-blue-600/20 border-blue-500/50 shadow-lg shadow-blue-500/10"
                  : "bg-neutral-800/30 border-neutral-700 hover:border-neutral-600"
              }`}
            >
              <div className="text-3xl mb-2">🔬</div>
              <div className="text-lg font-bold">Saintek (IPA)</div>
              <div className="text-xs text-neutral-400 mt-1">Mat, Fisika, Kimia, Biologi</div>
              <div className="text-[10px] text-neutral-500 mt-2">Teknik, Kedokteran, Farmasi, Informatika, dll.</div>
            </button>
            <button
              onClick={() => { setRumpun("soshum"); setSelectedTrack("soshum-balanced"); }}
              className={`p-6 rounded-xl border text-left transition-all ${
                rumpun === "soshum"
                  ? "bg-amber-600/20 border-amber-500/50 shadow-lg shadow-amber-500/10"
                  : "bg-neutral-800/30 border-neutral-700 hover:border-neutral-600"
              }`}
            >
              <div className="text-3xl mb-2">🌍</div>
              <div className="text-lg font-bold">Soshum (IPS)</div>
              <div className="text-xs text-neutral-400 mt-1">Ekonomi, Geografi, Sosiologi, Sejarah</div>
              <div className="text-[10px] text-neutral-500 mt-2">Ekonomi, Hukum, Ilmu Politik, Komunikasi, dll.</div>
            </button>
          </div>
        </section>

        {/* STEP 2: Pilih Track */}
        <section className="mb-10">
          <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-4">2. Pilih Track ({rumpun === "saintek" ? "Saintek" : "Soshum"})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {tracks.map((track) => (
              <button
                key={track.id}
                onClick={() => setSelectedTrack(track.id)}
                className={`p-5 rounded-xl border text-left transition-all ${
                  selectedTrack === track.id
                    ? `bg-gradient-to-br ${track.color} border-transparent shadow-lg`
                    : "bg-neutral-800/30 border-neutral-700 hover:border-neutral-600"
                }`}
              >
                <div className="text-2xl mb-2">{track.icon}</div>
                <div className="text-sm font-bold">{track.label}</div>
                <div className="text-[10px] text-neutral-400 mt-1">{track.desc}</div>
                <div className="text-[10px] text-neutral-300 mt-2">{track.focus}</div>
              </button>
            ))}
          </div>
          <div className="mt-3 text-xs text-neutral-500 bg-neutral-800/30 rounded-lg p-3 border border-neutral-700">
            <strong>Hybrid:</strong> Track bisa dikoreksi sistem berdasarkan hasil diagnostik. Boleh pindah track atau pakai dual-track (track utama + clinic pendamping).
          </div>
        </section>

        {/* STEP 3: Pilih Durasi */}
        <section className="mb-10">
          <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-4">3. Pilih Durasi</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {([14, 30, 60] as Durasi[]).map((d) => {
              const info = DURASI_INFO[d];
              return (
                <button
                  key={d}
                  onClick={() => setDurasi(d)}
                  className={`p-5 rounded-xl border text-left transition-all ${
                    durasi === d
                      ? "bg-red-600/20 border-red-500/50 shadow-lg shadow-red-500/10"
                      : "bg-neutral-800/30 border-neutral-700 hover:border-neutral-600"
                  }`}
                >
                  <div className="text-xs text-red-400 font-semibold mb-1">{info.tagline}</div>
                  <div className="text-2xl font-bold">{d} Hari</div>
                  <div className="text-xs text-neutral-400 mt-1">{info.desc}</div>
                  <div className="mt-3 space-y-1">
                    {info.fitur.map((f, i) => (
                      <div key={i} className="text-[10px] text-neutral-500 flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-red-400" /> {f}
                      </div>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* RINGKASAN PILIHAN */}
        {selectedTrackInfo && (
          <section className="mb-10">
            <div className="bg-gradient-to-br from-red-600/20 to-orange-600/20 border border-red-500/30 rounded-2xl p-6">
              <h2 className="text-lg font-bold mb-4">Ringkasan Pilihan</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div>
                  <div className="text-xs text-neutral-500">Program</div>
                  <div className="font-semibold text-neutral-200">BimTest UTBK</div>
                </div>
                <div>
                  <div className="text-xs text-neutral-500">Rumpun</div>
                  <div className="font-semibold text-neutral-200">{rumpun === "saintek" ? "Saintek (IPA)" : "Soshum (IPS)"}</div>
                </div>
                <div>
                  <div className="text-xs text-neutral-500">Track</div>
                  <div className="font-semibold text-neutral-200">{selectedTrackInfo.icon} {selectedTrackInfo.label}</div>
                </div>
                <div>
                  <div className="text-xs text-neutral-500">Durasi</div>
                  <div className="font-semibold text-neutral-200">{durasiInfo.label} ({durasiInfo.tagline})</div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href={`/chat?topic=BimTest+${rumpun === "saintek" ? "Saintek" : "Soshum"}+${selectedTrackInfo.label}`}
                  className="bg-red-600 hover:bg-red-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-red-500/20"
                >
                  Mulai BimTest Sekarang
                </Link>
                <button
                  onClick={() => setShowProgramDetail(!showProgramDetail)}
                  className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 px-6 py-2.5 rounded-xl text-sm font-medium transition-all border border-neutral-700"
                >
                  Lihat Detail Program
                </button>
              </div>
            </div>
          </section>
        )}

        {/* DETAIL PROGRAM */}
        {showProgramDetail && (
          <section className="mb-10 space-y-6">
            <h2 className="text-xl font-bold">Detail Program BimTest {rumpun === "saintek" ? "Saintek" : "Soshum"} {durasiInfo.label}</h2>

            {/* Siklus Harian */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-red-400 mb-4">Siklus Harian (Daily Loop)</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { step: "1", icon: "🎯", title: "Drill Prioritas", desc: `Soal indikator merah/kuning berjenjang LOTS→MOTS→HOTS`, waktu: "15-25 min" },
                  { step: "2", icon: "🔧", title: "Remedial Error", desc: `Latihan berbasis pola salah personal (antidote practice)`, waktu: "10-20 min" },
                  { step: "3", icon: "📝", title: "Mixed Practice", desc: `Campuran lintas indikator untuk stamina UTBK`, waktu: "10-15 min" },
                ].map((item) => (
                  <div key={item.step} className="bg-neutral-900/50 rounded-lg p-4 border border-neutral-700">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-xs font-semibold text-neutral-200">{item.title}</span>
                      <span className="text-[10px] text-neutral-500 ml-auto">{item.waktu}</span>
                    </div>
                    <p className="text-xs text-neutral-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Siklus Mingguan */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-amber-400 mb-4">Siklus Mingguan (Weekly Loop)</h3>
              <div className="space-y-3">
                {[
                  { hari: "Senin-Jumat", kegiatan: "Daily Mission harian (3 blok)" },
                  { hari: "Sabtu", kegiatan: "Tryout + Bedah Soal otomatis (Tutor AI agentic)" },
                  { hari: "Minggu", kegiatan: "Weekly Report + re-plan indikator + Recovery Plan (jika bolong)" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-neutral-900/50 rounded-lg p-3 border border-neutral-700">
                    <div className="text-xs font-semibold text-amber-400 w-24">{item.hari}</div>
                    <div className="text-xs text-neutral-300">{item.kegiatan}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Output yang terlihat user */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-emerald-400 mb-4">Output yang Terlihat di Dashboard</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { icon: "📊", label: "Readiness Meter", desc: "Progress menuju target skor" },
                  { icon: "🗺️", label: "Peta Indikator", desc: "Merah/Kuning/Hijau + tren" },
                  { icon: "📋", label: "Daily Mission", desc: "Hari ini harus ngapain" },
                  { icon: "📈", label: "Weekly Report", desc: "Skor + indikator + fokus" },
                  { icon: "📓", label: "Playbook Kesalahan", desc: "Pola salah + antidote" },
                  { icon: "🔄", label: "Recovery Plan", desc: "Anti-drop jika bolong" },
                ].map((item) => (
                  <div key={item.label} className="bg-neutral-900/50 rounded-lg p-3 border border-neutral-700 text-center">
                    <div className="text-xl mb-1">{item.icon}</div>
                    <div className="text-xs font-semibold text-neutral-200">{item.label}</div>
                    <div className="text-[10px] text-neutral-500 mt-0.5">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrik Khas per Rumpun */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-purple-400 mb-4">
                Metrik Khas {rumpun === "saintek" ? "Saintek" : "Soshum"}
              </h3>
              {rumpun === "saintek" ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-neutral-900/50 rounded-lg p-3 border border-neutral-700">
                    <div className="text-xs font-semibold text-blue-400 mb-1">Speed vs Accuracy Index</div>
                    <div className="text-[10px] text-neutral-400">Apakah lambat tapi benar, atau cepat tapi ceroboh?</div>
                  </div>
                  <div className="bg-neutral-900/50 rounded-lg p-3 border border-neutral-700">
                    <div className="text-xs font-semibold text-blue-400 mb-1">Error Type Numerik</div>
                    <div className="text-[10px] text-neutral-400">Salah konsep / rumus / substitusi / satuan / aljabar / hitung</div>
                  </div>
                  <div className="bg-neutral-900/50 rounded-lg p-3 border border-neutral-700">
                    <div className="text-xs font-semibold text-blue-400 mb-1">Mastery Ladder</div>
                    <div className="text-[10px] text-neutral-400">Indikator mastered kalau lolos retest, bukan sekali benar</div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-neutral-900/50 rounded-lg p-3 border border-neutral-700">
                    <div className="text-xs font-semibold text-amber-400 mb-1">Reading/Argument Index</div>
                    <div className="text-[10px] text-neutral-400">Ketepatan menyimpulkan, sebab-akibat, ide pokok</div>
                  </div>
                  <div className="bg-neutral-900/50 rounded-lg p-3 border border-neutral-700">
                    <div className="text-xs font-semibold text-amber-400 mb-1">Data Interpretation</div>
                    <div className="text-[10px] text-neutral-400">Salah baca data / inferensi / interpretasi tren grafik</div>
                  </div>
                  <div className="bg-neutral-900/50 rounded-lg p-3 border border-neutral-700">
                    <div className="text-xs font-semibold text-amber-400 mb-1">Bias Pattern</div>
                    <div className="text-[10px] text-neutral-400">Terpancing kata kunci / overthinking / terlalu cepat pilih</div>
                  </div>
                </div>
              )}
            </div>

            {/* Hybrid Rule */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-cyan-400 mb-4">Aturan Hybrid (Track Correction)</h3>
              <div className="space-y-3">
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                  <div className="text-xs font-semibold text-red-400 mb-1">Hard Switch (Pindah Track Wajib)</div>
                  <div className="text-[10px] text-neutral-400">Jika mismatch besar: misal pilih Teknik tapi fondasi hitung sangat lemah. Sistem sarankan: Saintek Balanced + Foundation Sprint 7 hari.</div>
                </div>
                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
                  <div className="text-xs font-semibold text-yellow-400 mb-1">Soft Switch (Pindah Opsional)</div>
                  <div className="text-[10px] text-neutral-400">Mismatch sedang: sistem tawarkan 2 opsi. Tetap di track (menantang) atau pindah Balanced (aman untuk skor).</div>
                </div>
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                  <div className="text-xs font-semibold text-blue-400 mb-1">Dual-Track (Track Utama + Clinic)</div>
                  <div className="text-[10px] text-neutral-400">Track utama mengikuti jurusan target. Track pendamping memperbaiki bottleneck: Speed-Accuracy / Reading-Argument / Data-Interpretation.</div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <Link
                href="/chat"
                className="inline-block bg-red-600 hover:bg-red-500 text-white px-10 py-4 rounded-xl text-base font-bold transition-all shadow-lg shadow-red-500/20"
              >
                Mulai BimTest {durasiInfo.label} Sekarang
              </Link>
            </div>
          </section>
        )}

        {/* Perbedaan dari Tryout Biasa */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-center mb-6">BimTest Bukan Tryout Biasa</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-neutral-400 mb-3">Tryout Biasa</h3>
              <ul className="space-y-2 text-xs text-neutral-500">
                <li>Soal → jawab → dapat skor → selesai</li>
                <li>Tidak ada rencana perbaikan</li>
                <li>Tidak tahu harus latihan apa</li>
                <li>Skor stagnan meski sudah tryout berkali-kali</li>
                <li>Tidak ada pendampingan</li>
              </ul>
            </div>
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-red-400 mb-3">BimTest UTBK</h3>
              <ul className="space-y-2 text-xs text-neutral-300">
                <li>Diagnosa → peta kelemahan → rencana harian</li>
                <li>Tryout → bedah soal AI → remedial indikator lemah</li>
                <li>Retest untuk konfirmasi kenaikan</li>
                <li>Readiness meter + weekly report</li>
                <li>Advisor Agent pendamping konsistensi</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-neutral-800 py-8 text-center text-xs text-neutral-600 mb-8">
          BimTest UTBK by CerdasAI &bull; Bootcamp skor berbasis AI agentic
        </footer>
      </div>
    </div>
  );
}
