"use client";

import { Subject, GradeLevel } from "@/types";

interface SubjectSelectorProps {
  currentSubject: Subject;
  currentGrade: GradeLevel;
  onSubjectChange: (subject: Subject) => void;
  onGradeChange: (grade: GradeLevel) => void;
}

const SUBJECTS: { id: Subject; label: string; icon: string; color: string }[] = [
  { id: "Matematika", label: "Matematika", icon: "📐", color: "from-blue-600 to-blue-700" },
  { id: "Fisika", label: "Fisika", icon: "⚡", color: "from-green-600 to-green-700" },
  { id: "Kimia", label: "Kimia", icon: "🧪", color: "from-yellow-600 to-yellow-700" },
  { id: "Biologi", label: "Biologi", icon: "🧬", color: "from-emerald-600 to-emerald-700" },
  { id: "IPA", label: "IPA", icon: "🔬", color: "from-teal-600 to-teal-700" },
  { id: "Literasi", label: "Literasi", icon: "📖", color: "from-rose-600 to-rose-700" },
  { id: "Numerasi", label: "Numerasi", icon: "🔢", color: "from-amber-600 to-amber-700" },
  { id: "Motorik", label: "Motorik", icon: "✋", color: "from-pink-600 to-pink-700" },
  { id: "Sosial-Emosional", label: "Sosial", icon: "🤝", color: "from-violet-600 to-violet-700" },
  { id: "Produktif", label: "Produktif", icon: "🔧", color: "from-slate-600 to-slate-700" },
];

const GRADES: { id: GradeLevel; label: string; desc: string }[] = [
  { id: "TK", label: "TK", desc: "Usia 4-6 tahun" },
  { id: "SD", label: "SD", desc: "Kelas 1-6" },
  { id: "SMP", label: "SMP", desc: "Kelas 7-9" },
  { id: "SMA", label: "SMA", desc: "Kelas 10-12" },
  { id: "SMK", label: "SMK", desc: "Kelas 10-12" },
];

function getSubjectsForGrade(grade: GradeLevel): { id: Subject; label: string; icon: string; color: string }[] {
  return SUBJECTS.filter((s) => {
    switch (grade) {
      case "TK":
        return ["Motorik", "Sosial-Emosional", "Literasi", "Numerasi"].includes(s.id);
      case "SD":
        return ["Matematika", "IPA", "Literasi", "Numerasi"].includes(s.id);
      case "SMP":
        return ["Matematika", "Fisika", "Kimia", "Biologi", "IPA"].includes(s.id);
      case "SMA":
        return ["Matematika", "Fisika", "Kimia", "Biologi"].includes(s.id);
      case "SMK":
        return ["Matematika", "Fisika", "Kimia", "Produktif"].includes(s.id);
      default:
        return true;
    }
  });
}

export default function SubjectSelector({
  currentSubject,
  currentGrade,
  onSubjectChange,
  onGradeChange,
}: SubjectSelectorProps) {
  const availableSubjects = getSubjectsForGrade(currentGrade);

  return (
    <div className="space-y-4">
      {/* Grade selector */}
      <div>
        <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
          Jenjang
        </h3>
        <div className="flex gap-2 flex-wrap">
          {GRADES.map((grade) => (
            <button
              key={grade.id}
              onClick={() => onGradeChange(grade.id)}
              className={`flex-1 min-w-[60px] py-2 px-3 rounded-lg text-center transition-all ${
                currentGrade === grade.id
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                  : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-neutral-300 border border-neutral-700"
              }`}
            >
              <div className="text-sm font-bold">{grade.label}</div>
              <div className="text-[10px] opacity-70">{grade.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Subject selector */}
      <div>
        <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
          Mata Pelajaran / Area
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {availableSubjects.map((subject) => (
            <button
              key={subject.id}
              onClick={() => onSubjectChange(subject.id)}
              className={`relative py-3 px-3 rounded-xl text-center transition-all border ${
                currentSubject === subject.id
                  ? `bg-gradient-to-br ${subject.color} text-white border-transparent shadow-lg`
                  : "bg-neutral-800/50 text-neutral-400 border-neutral-700 hover:border-neutral-600 hover:bg-neutral-800"
              }`}
            >
              <div className="text-xl mb-1">{subject.icon}</div>
              <div className="text-xs font-medium">{subject.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
