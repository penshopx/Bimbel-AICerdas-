import { PracticeSet, Question } from "@/types";

interface QuestionTemplate {
  stem: string;
  options?: string[];
  correct_answer: string;
  solution_steps: string[];
  level: 1 | 2 | 3;
  misconception_traps: string[];
}

const QUESTION_TEMPLATES: Record<string, QuestionTemplate[]> = {
  "SPLDV": [
    {
      stem: "Selesaikan SPLDV berikut dengan metode eliminasi:\nx + y = 9\nx - y = 3",
      correct_answer: "x = 6, y = 3",
      solution_steps: [
        "Jumlahkan kedua persamaan: (x+y) + (x-y) = 9 + 3",
        "2x = 12 → x = 6",
        "Substitusi x = 6 ke persamaan 1: 6 + y = 9 → y = 3",
        "Cek: 6 - 3 = 3 ✓",
      ],
      level: 1,
      misconception_traps: ["Salah tanda saat mengurangkan"],
    },
    {
      stem: "Selesaikan SPLDV:\n3x + y = 16\n3x - y = 8",
      correct_answer: "x = 4, y = 4",
      solution_steps: [
        "Jumlahkan: 6x = 24 → x = 4",
        "Substitusi: 3(4) + y = 16 → y = 4",
        "Cek: 3(4) - 4 = 8 ✓",
      ],
      level: 1,
      misconception_traps: ["Lupa cek jawaban"],
    },
    {
      stem: "Selesaikan SPLDV:\n2x + y = 13\nx + y = 8",
      correct_answer: "x = 5, y = 3",
      solution_steps: [
        "Kurangkan persamaan 1 - persamaan 2: x = 5",
        "Substitusi: 5 + y = 8 → y = 3",
        "Cek: 2(5) + 3 = 13 ✓",
      ],
      level: 2,
      misconception_traps: ["Salah mengurangkan persamaan"],
    },
    {
      stem: "Selesaikan SPLDV:\n3x + 2y = 18\n3x - y = 9",
      correct_answer: "x = 4, y = 3",
      solution_steps: [
        "Kurangkan persamaan 1 - persamaan 2: 3y = 9 → y = 3",
        "Substitusi: 3x - 3 = 9 → 3x = 12 → x = 4",
        "Cek: 3(4) + 2(3) = 18 ✓",
      ],
      level: 2,
      misconception_traps: ["Koefisien y berbeda, perlu perhatian lebih"],
    },
    {
      stem: "Harga 2 buku dan 1 pensil adalah Rp13.000. Harga 1 buku dan 1 pensil adalah Rp8.000. Berapa harga 1 buku?",
      correct_answer: "Rp5.000",
      solution_steps: [
        "Misal: x = harga buku, y = harga pensil",
        "2x + y = 13000 ... (1)",
        "x + y = 8000 ... (2)",
        "(1) - (2): x = 5000",
        "Cek: 2(5000) + 3000 = 13000 ✓",
      ],
      level: 3,
      misconception_traps: ["Tidak bisa memodelkan masalah jadi SPLDV"],
    },
    {
      stem: "Dalam kantin, harga 3 roti + 2 susu = Rp28.000 dan 1 roti + 2 susu = Rp16.000. Berapa harga 1 roti dan 1 susu?",
      correct_answer: "Roti = Rp6.000, Susu = Rp5.000",
      solution_steps: [
        "3x + 2y = 28000 ... (1)",
        "x + 2y = 16000 ... (2)",
        "(1) - (2): 2x = 12000 → x = 6000",
        "6000 + 2y = 16000 → 2y = 10000 → y = 5000",
      ],
      level: 3,
      misconception_traps: ["Salah mendefinisikan variabel"],
    },
  ],
  "Pereaksi Pembatas": [
    {
      stem: "Pada reaksi N₂ + 3H₂ → 2NH₃, diberi 2 mol N₂ dan 3 mol H₂. Tentukan pereaksi pembatas dan mol NH₃ terbentuk.",
      correct_answer: "H₂ pembatas, NH₃ = 2 mol",
      solution_steps: [
        "Rasio N₂ = 2/1 = 2",
        "Rasio H₂ = 3/3 = 1 (terkecil → pembatas)",
        "Dari H₂: 3 mol H₂ → 2 mol NH₃",
        "Jadi NH₃ = 2 mol",
      ],
      level: 1,
      misconception_traps: ["Langsung pakai massa tanpa mol"],
    },
    {
      stem: "Pada reaksi 2Mg + O₂ → 2MgO, diberi 5 mol Mg dan 2 mol O₂. Tentukan pembatas dan mol MgO.",
      correct_answer: "O₂ pembatas, MgO = 4 mol",
      solution_steps: [
        "Rasio Mg = 5/2 = 2,5",
        "Rasio O₂ = 2/1 = 2 (terkecil → pembatas)",
        "Dari O₂: 1 mol O₂ → 2 mol MgO",
        "2 mol O₂ → 4 mol MgO",
      ],
      level: 1,
      misconception_traps: ["Salah perbandingan koefisien"],
    },
    {
      stem: "2H₂ + O₂ → 2H₂O. Diberi 6 g H₂ (Mr=2) dan 32 g O₂ (Mr=32). Tentukan pereaksi pembatas.",
      correct_answer: "O₂ pembatas",
      solution_steps: [
        "n H₂ = 6/2 = 3 mol",
        "n O₂ = 32/32 = 1 mol",
        "Rasio H₂ = 3/2 = 1,5",
        "Rasio O₂ = 1/1 = 1 (terkecil → pembatas)",
      ],
      level: 2,
      misconception_traps: ["Tidak mengubah massa ke mol"],
    },
    {
      stem: "2Al + 3Cl₂ → 2AlCl₃. Diberi 5,4 g Al (Mr=27) dan 10,65 g Cl₂ (Mr=71). Tentukan massa AlCl₃ terbentuk (Mr=133,5).",
      correct_answer: "13,35 g AlCl₃",
      solution_steps: [
        "n Al = 5,4/27 = 0,2 mol",
        "n Cl₂ = 10,65/71 = 0,15 mol",
        "Rasio Al = 0,2/2 = 0,1",
        "Rasio Cl₂ = 0,15/3 = 0,05 (pembatas)",
        "n AlCl₃ = (2/3) × 0,15 = 0,1 mol",
        "massa = 0,1 × 133,5 = 13,35 g",
      ],
      level: 3,
      misconception_traps: ["Salah konversi massa ke mol", "Salah perbandingan stoikiometri"],
    },
  ],
  "Persilangan Dihibrid": [
    {
      stem: "Dari genotipe AaBb, sebutkan semua jenis gamet yang mungkin.",
      correct_answer: "AB, Ab, aB, ab",
      solution_steps: [
        "AaBb memiliki 2 gen heterozigot",
        "Setiap gen menghasilkan 2 alel → A atau a, B atau b",
        "Kombinasi: AB, Ab, aB, ab (4 macam)",
      ],
      level: 1,
      misconception_traps: ["Mengira hanya AB dan ab"],
    },
    {
      stem: "Pada persilangan AaBb × AaBb, berapa rasio fenotipe F2?",
      correct_answer: "9:3:3:1",
      solution_steps: [
        "Aa × Aa → 3/4 A_, 1/4 aa",
        "Bb × Bb → 3/4 B_, 1/4 bb",
        "A_B_ = 3/4 × 3/4 = 9/16",
        "A_bb = 3/4 × 1/4 = 3/16",
        "aaB_ = 1/4 × 3/4 = 3/16",
        "aabb = 1/4 × 1/4 = 1/16",
      ],
      level: 2,
      misconception_traps: ["Tidak mengalikan peluang"],
    },
    {
      stem: "A = biji bulat (dominan), a = keriput. B = warna kuning (dominan), b = hijau. Jika AaBb × AaBb, berapa peluang biji keriput dan hijau?",
      correct_answer: "1/16",
      solution_steps: [
        "Keriput = aa, Hijau = bb",
        "Peluang aa = 1/4",
        "Peluang bb = 1/4",
        "Peluang aabb = 1/4 × 1/4 = 1/16",
      ],
      level: 3,
      misconception_traps: ["Salah mengidentifikasi genotipe yang ditanya"],
    },
  ],
  "Hukum Newton": [
    {
      stem: "Balok 2 kg di lantai tanpa gesek didorong gaya 10 N. Hitung percepatan.",
      correct_answer: "5 m/s²",
      solution_steps: [
        "ΣF = m·a",
        "10 = 2·a",
        "a = 5 m/s²",
      ],
      level: 1,
      misconception_traps: [],
    },
    {
      stem: "Balok m = 3 kg, ditarik F = 15 N, μ_k = 0,1, g = 10. Hitung percepatan.",
      correct_answer: "4 m/s²",
      solution_steps: [
        "N = mg = 3 × 10 = 30 N",
        "f_k = μ_k × N = 0,1 × 30 = 3 N",
        "ΣFx = F - f_k = 15 - 3 = 12 N",
        "a = 12/3 = 4 m/s²",
      ],
      level: 2,
      misconception_traps: ["Lupa menghitung gaya gesek"],
    },
    {
      stem: "Balok 5 kg pada bidang miring θ = 37° dengan μ_k = 0,2. Hitung percepatan saat meluncur turun. (sin 37° = 0,6, cos 37° = 0,8, g = 10)",
      correct_answer: "4,4 m/s²",
      solution_steps: [
        "N = mg cos θ = 5×10×0,8 = 40 N",
        "f_k = μ_k × N = 0,2 × 40 = 8 N",
        "mg sin θ = 5×10×0,6 = 30 N",
        "ΣF‖ = 30 - 8 = 22 N",
        "a = 22/5 = 4,4 m/s²",
      ],
      level: 3,
      misconception_traps: ["Menukar sin dan cos", "Salah arah gesek"],
    },
  ],
  "Persamaan Kuadrat": [
    {
      stem: "Selesaikan: x² - 5x + 6 = 0",
      correct_answer: "x = 2 atau x = 3",
      solution_steps: [
        "Faktorkan: (x-2)(x-3) = 0",
        "x - 2 = 0 → x = 2",
        "x - 3 = 0 → x = 3",
        "Cek: 2² - 5(2) + 6 = 0 ✓",
      ],
      level: 1,
      misconception_traps: ["Salah tanda pada faktorisasi"],
    },
    {
      stem: "Tentukan diskriminan dan jenis akar: 2x² + 3x + 5 = 0",
      correct_answer: "D = -31, tidak ada akar real",
      solution_steps: [
        "a = 2, b = 3, c = 5",
        "D = b² - 4ac = 9 - 40 = -31",
        "Karena D < 0, tidak ada akar real",
      ],
      level: 2,
      misconception_traps: ["Salah hitung diskriminan"],
    },
  ],
  "Stoikiometri": [
    {
      stem: "Dalam reaksi 2Na + Cl₂ → 2NaCl, berapa gram NaCl dari 46 g Na? (Mr Na=23, NaCl=58,5)",
      correct_answer: "117 g NaCl",
      solution_steps: [
        "n Na = 46/23 = 2 mol",
        "Perbandingan 2Na : 2NaCl = 1:1",
        "n NaCl = 2 mol",
        "massa NaCl = 2 × 58,5 = 117 g",
      ],
      level: 2,
      misconception_traps: ["Salah menghitung Mr", "Salah perbandingan mol"],
    },
  ],
  "Limit Fungsi": [
    {
      stem: "Tentukan lim(x→2) (x²-4)/(x-2)",
      correct_answer: "4",
      solution_steps: [
        "Substitusi: 0/0 bentuk tak tentu",
        "Faktorkan: (x²-4) = (x-2)(x+2)",
        "(x-2)(x+2)/(x-2) = x+2",
        "lim(x→2) (x+2) = 4",
      ],
      level: 2,
      misconception_traps: ["Tidak memfaktorkan terlebih dahulu"],
    },
  ],
};

const QUICK_CHECK_TEMPLATES: Record<string, QuestionTemplate[]> = {
  "SPLDV": [
    {
      stem: "Sebutkan langkah metode eliminasi secara urut (minimal 3 langkah).",
      correct_answer: "1) Samakan koefisien, 2) Jumlahkan/kurangkan, 3) Selesaikan satu variabel, 4) Substitusi balik",
      solution_steps: ["Langkah standar eliminasi"],
      level: 1,
      misconception_traps: [],
    },
    {
      stem: "Jika koefisien y adalah 2y dan 5y, apa cara tercepat menyamakannya?",
      correct_answer: "Kalikan persamaan pertama dengan 5 dan kedua dengan 2 (atau sebaliknya)",
      solution_steps: ["KPK dari 2 dan 5 = 10"],
      level: 1,
      misconception_traps: [],
    },
    {
      stem: "Kenapa hasil perlu dicek dengan substitusi ke persamaan awal?",
      correct_answer: "Untuk memastikan jawaban memenuhi kedua persamaan dan tidak ada kesalahan perhitungan",
      solution_steps: ["Verifikasi konsistensi"],
      level: 1,
      misconception_traps: [],
    },
  ],
};

export function generatePracticeSet(topic: string): PracticeSet {
  const topicLower = topic.toLowerCase();

  let templates: QuestionTemplate[] = [];
  let quickTemplates: QuestionTemplate[] = [];

  for (const [key, val] of Object.entries(QUESTION_TEMPLATES)) {
    if (topicLower.includes(key.toLowerCase()) || key.toLowerCase().includes(topicLower)) {
      templates = val;
      quickTemplates = QUICK_CHECK_TEMPLATES[key] || [];
      break;
    }
  }

  if (templates.length === 0) {
    templates = generateGenericQuestions(topic);
    quickTemplates = generateGenericQuickCheck(topic);
  }

  const questions: Question[] = templates.map((t, i) => ({
    id: `q-${Date.now()}-${i}`,
    competency_id: "",
    level: t.level,
    difficulty: t.level,
    stem: t.stem,
    options: t.options,
    correct_answer: t.correct_answer,
    solution_steps: t.solution_steps,
    estimated_time_sec: t.level === 1 ? 60 : t.level === 2 ? 120 : 180,
    misconception_traps: t.misconception_traps,
  }));

  const quickCheck: Question[] = quickTemplates.map((t, i) => ({
    id: `qc-${Date.now()}-${i}`,
    competency_id: "",
    level: 1,
    difficulty: 1,
    stem: t.stem,
    options: t.options,
    correct_answer: t.correct_answer,
    solution_steps: t.solution_steps,
    estimated_time_sec: 30,
    misconception_traps: [],
  }));

  return { questions, quick_check: quickCheck };
}

function generateGenericQuestions(topic: string): QuestionTemplate[] {
  return [
    {
      stem: `Jelaskan konsep dasar ${topic} dengan bahasa sendiri.`,
      correct_answer: "Jawaban mengandung definisi inti dan contoh sederhana",
      solution_steps: ["Definisi", "Contoh"],
      level: 1,
      misconception_traps: [],
    },
    {
      stem: `Berikan 1 contoh penerapan ${topic} dalam kehidupan sehari-hari.`,
      correct_answer: "Contoh relevan dan penjelasan benar",
      solution_steps: ["Identifikasi konteks", "Terapkan konsep"],
      level: 2,
      misconception_traps: [],
    },
    {
      stem: `Selesaikan soal berikut yang berkaitan dengan ${topic}: [soal spesifik akan dihasilkan sesuai topik].`,
      correct_answer: "Sesuai langkah penyelesaian",
      solution_steps: ["Langkah 1", "Langkah 2", "Langkah 3"],
      level: 3,
      misconception_traps: [],
    },
  ];
}

function generateGenericQuickCheck(topic: string): QuestionTemplate[] {
  return [
    {
      stem: `Apa yang paling penting untuk diingat tentang ${topic}?`,
      correct_answer: "Konsep inti topik tersebut",
      solution_steps: [],
      level: 1,
      misconception_traps: [],
    },
    {
      stem: `Apa kesalahan paling umum saat mengerjakan soal ${topic}?`,
      correct_answer: "Kesalahan umum yang relevan",
      solution_steps: [],
      level: 1,
      misconception_traps: [],
    },
  ];
}
