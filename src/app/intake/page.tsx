"use client";

import { useState } from "react";
import Link from "next/link";

export default function IntakePage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const totalSteps = 6;

  if (submitted) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-2xl font-bold mb-3">Form Intake Terkirim!</h1>
          <p className="text-sm text-neutral-400 mb-6">
            Terima kasih telah mengisi form. Tim kami akan menghubungi dalam 1-2 hari kerja
            untuk menjadwalkan sesi awal.
          </p>
          <div className="space-y-3">
            <Link href="/guidance" className="block bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl text-sm font-medium transition-all">
              Lihat Paket Global Guidance
            </Link>
            <Link href="/" className="block bg-neutral-800 hover:bg-neutral-700 text-neutral-300 px-6 py-3 rounded-xl text-sm font-medium transition-all border border-neutral-700">
              Kembali ke Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">CerdasAI</Link>
            <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full">Form Intake</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/guidance" className="text-sm text-neutral-400 hover:text-white transition-colors">Global Guidance</Link>
            <Link href="/parent" className="text-sm text-neutral-400 hover:text-white transition-colors">Dashboard Ortu</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-neutral-300">Form Intake Global Guidance</span>
            <span className="text-xs text-neutral-500">Langkah {step}/{totalSteps}</span>
          </div>
          <div className="bg-neutral-800 rounded-full h-2 overflow-hidden">
            <div className="bg-purple-500 h-full rounded-full transition-all" style={{ width: `${(step / totalSteps) * 100}%` }} />
          </div>
        </div>

        {/* Step 1: Identitas & Kontak */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold">A. Identitas & Kontak</h2>
            {[
              { field: "nama_ortu", label: "Nama Orang Tua/Wali", type: "text" },
              { field: "wa", label: "Nomor WhatsApp Aktif", type: "text" },
              { field: "email", label: "Email", type: "email" },
              { field: "kota", label: "Kota Domisili", type: "text" },
            ].map((item) => (
              <div key={item.field}>
                <label className="text-xs text-neutral-400 block mb-1">{item.label}</label>
                <input
                  type={item.type}
                  value={formData[item.field] || ""}
                  onChange={(e) => updateField(item.field, e.target.value)}
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-purple-500"
                />
              </div>
            ))}
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Preferensi Komunikasi</label>
              <div className="flex gap-2">
                {["WhatsApp", "Email", "Keduanya"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => updateField("komunikasi", opt)}
                    className={`px-3 py-2 rounded-lg text-xs transition-all ${
                      formData.komunikasi === opt ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
                    }`}
                  >{opt}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Data Siswa */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold">B. Data Siswa</h2>
            {[
              { field: "nama_siswa", label: "Nama Siswa", type: "text" },
              { field: "sekolah", label: "Sekolah Asal", type: "text" },
            ].map((item) => (
              <div key={item.field}>
                <label className="text-xs text-neutral-400 block mb-1">{item.label}</label>
                <input
                  type={item.type}
                  value={formData[item.field] || ""}
                  onChange={(e) => updateField(item.field, e.target.value)}
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-purple-500"
                />
              </div>
            ))}
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Status</label>
              <div className="flex gap-2">
                {["Kelas 12", "Alumni (Gap Year)", "Alumni (UTBK Ulang)"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => updateField("status", opt)}
                    className={`px-3 py-2 rounded-lg text-xs transition-all ${
                      formData.status === opt ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
                    }`}
                  >{opt}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Jurusan Sekolah</label>
              <div className="flex gap-2">
                {["IPA", "IPS", "SMK (sebutkan)"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => updateField("jurusan_sekolah", opt)}
                    className={`px-3 py-2 rounded-lg text-xs transition-all ${
                      formData.jurusan_sekolah === opt ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
                    }`}
                  >{opt}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Target & Motivasi */}
        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold">C. Target & Motivasi Keluarga</h2>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Target Utama (pilih maks 2)</label>
              <div className="grid grid-cols-2 gap-2">
                {["Jurusan jelas", "Negara/jalur jelas", "Dokumen submit-ready", "Timeline terjaga", "Kesiapan mental", "Skor terukur"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      const current = (formData.target_utama || "").split(",").filter(Boolean);
                      if (current.includes(opt)) {
                        updateField("target_utama", current.filter((t) => t !== opt).join(","));
                      } else if (current.length < 2) {
                        updateField("target_utama", [...current, opt].join(","));
                      }
                    }}
                    className={`px-3 py-2 rounded-lg text-xs transition-all text-left ${
                      (formData.target_utama || "").includes(opt) ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
                    }`}
                  >{opt}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Alasan studi luar negeri (1-3 kalimat)</label>
              <textarea
                value={formData.alasan_ln || ""}
                onChange={(e) => updateField("alasan_ln", e.target.value)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-purple-500 h-20 resize-none"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Target intake (perkiraan)</label>
              <input
                value={formData.target_intake || ""}
                onChange={(e) => updateField("target_intake", e.target.value)}
                placeholder="Contoh: Agustus 2027"
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>
        )}

        {/* Step 4: Negara & Jalur */}
        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold">D. Negara & Jalur Tujuan</h2>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Negara Prioritas (urutkan 1-4)</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "australia", label: "Australia 🇦🇺" },
                  { id: "us", label: "Amerika 🇺🇸" },
                  { id: "uk", label: "Inggris 🇬🇧" },
                  { id: "singapura", label: "Singapura 🇸🇬" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => updateField("negara_prioritas", opt.id)}
                    className={`px-3 py-3 rounded-lg text-xs transition-all ${
                      formData.negara_prioritas === opt.id ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
                    }`}
                  >{opt.label}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Jenjang Target</label>
              <div className="flex gap-2">
                {["S1", "Diploma", "Foundation/Pathway"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => updateField("jenjang_target", opt)}
                    className={`px-3 py-2 rounded-lg text-xs transition-all ${
                      formData.jenjang_target === opt ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
                    }`}
                  >{opt}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Jurusan Target (jika sudah ada)</label>
              <input
                value={formData.jurusan_target || ""}
                onChange={(e) => updateField("jurusan_target", e.target.value)}
                placeholder="Contoh: Computer Science, Kedokteran, Bisnis"
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>
        )}

        {/* Step 5: Profil Akademik & Bahasa */}
        {step === 5 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold">E. Profil Akademik & Bahasa</h2>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Mata Pelajaran Terkuat</label>
              <input
                value={formData.mapel_terkuat || ""}
                onChange={(e) => updateField("mapel_terkuat", e.target.value)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-purple-500"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Level Bahasa Inggris</label>
              <div className="flex gap-2">
                {["Dasar", "Menengah", "Mahir"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => updateField("level_bahasa", opt)}
                    className={`px-3 py-2 rounded-lg text-xs transition-all ${
                      formData.level_bahasa === opt ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
                    }`}
                  >{opt}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Tes yang sudah ada</label>
              <div className="flex flex-wrap gap-2">
                {["IELTS", "TOEFL", "Duolingo", "SAT", "Belum ada"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      const current = (formData.tes_ada || "").split(",").filter(Boolean);
                      if (current.includes(opt)) {
                        updateField("tes_ada", current.filter((t) => t !== opt).join(","));
                      } else {
                        updateField("tes_ada", [...current, opt].join(","));
                      }
                    }}
                    className={`px-3 py-2 rounded-lg text-xs transition-all ${
                      (formData.tes_ada || "").includes(opt) ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
                    }`}
                  >{opt}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Prestasi / Aktivitas yang menonjol</label>
              <textarea
                value={formData.prestasi || ""}
                onChange={(e) => updateField("prestasi", e.target.value)}
                placeholder="Contoh: Olimpiade Matematika, Ketua OSIS, Volunteer"
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-purple-500 h-20 resize-none"
              />
            </div>
          </div>
        )}

        {/* Step 6: Budget & Komitmen */}
        {step === 6 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold">F. Budget & Komitmen</h2>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Preferensi Paket</label>
              <div className="space-y-2">
                {[
                  { id: "map", label: "Global Map (2 minggu) - Kunci arah & jalur" },
                  { id: "sprint", label: "Application Sprint (6-10 minggu) - Dokumen submit-ready" },
                  { id: "full", label: "Full Cycle (3-6 bulan) - End-to-end sampai submit" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => updateField("paket", opt.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-xs transition-all ${
                      formData.paket === opt.id ? "bg-purple-600/20 border-purple-500/50 text-neutral-200" : "bg-neutral-800/30 border-neutral-700 text-neutral-400"
                    } border`}
                  >{opt.label}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Prioritas Beasiswa</label>
              <div className="flex gap-2">
                {["Penting", "Opsional", "Tidak"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => updateField("beasiswa", opt)}
                    className={`px-3 py-2 rounded-lg text-xs transition-all ${
                      formData.beasiswa === opt ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
                    }`}
                  >{opt}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Apa hasil yang dianggap &quot;sukses&quot; oleh keluarga?</label>
              <textarea
                value={formData.sukses || ""}
                onChange={(e) => updateField("sukses", e.target.value)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-purple-500 h-20 resize-none"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Catatan Tambahan</label>
              <textarea
                value={formData.catatan || ""}
                onChange={(e) => updateField("catatan", e.target.value)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-purple-500 h-20 resize-none"
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-3 mt-8">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="flex-1 bg-neutral-800 hover:bg-neutral-700 disabled:opacity-50 text-neutral-300 py-3 rounded-xl text-sm font-medium transition-all border border-neutral-700"
          >
            Sebelumnya
          </button>
          {step < totalSteps ? (
            <button
              onClick={() => setStep(Math.min(totalSteps, step + 1))}
              className="flex-1 bg-purple-600 hover:bg-purple-500 text-white py-3 rounded-xl text-sm font-medium transition-all"
            >
              Selanjutnya
            </button>
          ) : (
            <button
              onClick={() => setSubmitted(true)}
              className="flex-1 bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl text-sm font-bold transition-all"
            >
              Kirim Form Intake
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
