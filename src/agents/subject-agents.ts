import { ConceptKernel, Subject } from "@/types";
import { getContentModule } from "@/data/content";

interface ConceptTemplate {
  definisi: string;
  metode: string[];
  rumus?: string[];
  common_mistakes: string[];
  examples: { title: string; problem: string; steps: string[]; answer: string }[];
}

const CONCEPT_DATABASE: Record<string, ConceptTemplate> = {
  "SPLDV": {
    definisi: "SPLDV (Sistem Persamaan Linear Dua Variabel) adalah dua persamaan linear dengan dua variabel yang diselesaikan bersamaan untuk menemukan nilai kedua variabel yang memenuhi kedua persamaan.",
    metode: [
      "Metode Eliminasi: Samakan koefisien salah satu variabel, lalu jumlahkan/kurangkan kedua persamaan",
      "Metode Substitusi: Nyatakan satu variabel dari salah satu persamaan, substitusikan ke persamaan lain",
      "Metode Grafik: Gambarkan kedua persamaan, titik potong adalah solusi",
    ],
    rumus: [
      "Eliminasi: Kalikan persamaan agar koefisien salah satu variabel sama",
      "a₁x + b₁y = c₁",
      "a₂x + b₂y = c₂",
    ],
    common_mistakes: [
      "Salah tanda saat mengurangkan dua persamaan",
      "Tidak mengalikan kedua ruas saat menyamakan koefisien",
      "Lupa mengecek jawaban dengan substitusi ke persamaan awal",
      "Mengalikan hanya satu ruas",
    ],
    examples: [
      {
        title: "Contoh 1: Eliminasi Sederhana",
        problem: "Selesaikan: x + y = 10 dan x - y = 2",
        steps: [
          "Jumlahkan kedua persamaan: (x+y) + (x-y) = 10 + 2",
          "2x = 12 → x = 6",
          "Substitusi ke persamaan 1: 6 + y = 10 → y = 4",
          "Cek: 6 + 4 = 10 ✓, 6 - 4 = 2 ✓",
        ],
        answer: "x = 6, y = 4",
      },
      {
        title: "Contoh 2: Perlu Pengalian",
        problem: "Selesaikan: 2x + y = 13 dan x + y = 8",
        steps: [
          "Eliminasi y: kurangkan persamaan 1 - persamaan 2",
          "(2x+y) - (x+y) = 13 - 8",
          "x = 5",
          "Substitusi: 5 + y = 8 → y = 3",
          "Cek: 2(5) + 3 = 13 ✓, 5 + 3 = 8 ✓",
        ],
        answer: "x = 5, y = 3",
      },
    ],
  },
  "Persamaan Kuadrat": {
    definisi: "Persamaan kuadrat adalah persamaan polynomial derajat 2 dalam bentuk ax² + bx + c = 0, di mana a ≠ 0.",
    metode: [
      "Faktorisasi: Memfaktorkan bentuk kuadrat menjadi dua faktor linear",
      "Melengkapi Kuadrat (Completing the Square): Mengubah bentuk menjadi (x + p)² = q",
      "Rumus ABC: x = (-b ± √(b²-4ac)) / 2a",
    ],
    rumus: [
      "ax² + bx + c = 0",
      "Diskriminan D = b² - 4ac",
      "x = (-b ± √D) / 2a",
      "Jika D > 0: 2 akar real berbeda",
      "Jika D = 0: 1 akar real kembar",
      "Jika D < 0: tidak ada akar real",
    ],
    common_mistakes: [
      "Salah tanda pada rumus ABC (lupa minus pada -b)",
      "Tidak mengecek diskriminan terlebih dahulu",
      "Salah faktorisasi (tidak memperhatikan tanda)",
      "Lupa a ≠ 0 dalam definisi kuadrat",
    ],
    examples: [
      {
        title: "Contoh 1: Rumus ABC",
        problem: "Selesaikan: x² - 5x + 6 = 0",
        steps: [
          "a = 1, b = -5, c = 6",
          "D = (-5)² - 4(1)(6) = 25 - 24 = 1",
          "x = (5 ± √1) / 2 = (5 ± 1) / 2",
          "x₁ = 6/2 = 3, x₂ = 4/2 = 2",
          "Cek: 3² - 5(3) + 6 = 9 - 15 + 6 = 0 ✓",
        ],
        answer: "x = 3 atau x = 2",
      },
    ],
  },
  "Hukum Newton": {
    definisi: "Hukum Newton menjelaskan hubungan antara gaya yang bekerja pada suatu benda dengan gerak benda tersebut. Hukum II: ΣF = m·a (resultan gaya = massa × percepatan).",
    metode: [
      "Gambar Free Body Diagram (FBD) semua gaya pada benda",
      "Pilih sumbu koordinat yang memudahkan",
      "Tulis ΣFx = m·ax dan ΣFy = m·ay",
      "Selesaikan sistem persamaan",
      "Cek satuan dan kewajaran jawaban",
    ],
    rumus: [
      "ΣF = m·a (Hukum II Newton)",
      "W = m·g (gaya berat)",
      "f_k = μ_k·N (gesek kinetik)",
      "f_s ≤ μ_s·N (gesek statis)",
      "Di bidang miring: N = mg·cos θ, mg‖ = mg·sin θ",
    ],
    common_mistakes: [
      "Salah arah gaya gesek (harus melawan arah gerak)",
      "Menganggap N = mg pada bidang miring (harus mg cos θ)",
      "Menukar sin dan cos untuk komponen berat",
      "Menaruh gaya aksi-reaksi pada FBD benda yang sama",
    ],
    examples: [
      {
        title: "Contoh 1: Bidang Datar dengan Gesek",
        problem: "Balok 5 kg ditarik 30 N, μ_k = 0,2. Tentukan percepatan. (g = 10 m/s²)",
        steps: [
          "FBD: W = 50 N ke bawah, N ke atas, F = 30 N ke kanan, f_k ke kiri",
          "ΣFy = 0 → N = W = 50 N",
          "f_k = μ_k·N = 0,2 × 50 = 10 N",
          "ΣFx = F - f_k = m·a → 30 - 10 = 5a",
          "a = 20/5 = 4 m/s²",
        ],
        answer: "a = 4 m/s²",
      },
      {
        title: "Contoh 2: Bidang Miring",
        problem: "Balok 2 kg pada bidang miring 30° tanpa gesek. Tentukan percepatan.",
        steps: [
          "mg‖ = mg sin 30° = 2 × 10 × 0,5 = 10 N",
          "ΣF‖ = m·a → 10 = 2a",
          "a = 5 m/s² (turun bidang)",
        ],
        answer: "a = 5 m/s²",
      },
    ],
  },
  "Pereaksi Pembatas": {
    definisi: "Pereaksi pembatas (limiting reagent) adalah pereaksi yang habis lebih dulu dalam reaksi kimia, sehingga menentukan jumlah produk maksimum yang dapat terbentuk.",
    metode: [
      "Setarakan reaksi kimia terlebih dahulu",
      "Ubah jumlah tiap pereaksi menjadi mol",
      "Hitung rasio mol/koefisien untuk tiap pereaksi",
      "Pereaksi dengan rasio terkecil adalah pereaksi pembatas",
      "Hitung mol produk dari pereaksi pembatas",
    ],
    rumus: [
      "n = massa / Mr (konversi massa ke mol)",
      "Rasio = n / koefisien",
      "Pereaksi pembatas = rasio terkecil",
    ],
    common_mistakes: [
      "Langsung menggunakan massa tanpa mengubah ke mol terlebih dahulu",
      "Reaksi belum disetarakan",
      "Salah menggunakan koefisien reaksi",
      "Lupa menghitung sisa pereaksi berlebih",
    ],
    examples: [
      {
        title: "Contoh 1: Mol Saja",
        problem: "2H₂ + O₂ → 2H₂O. Diberi 5 mol H₂ dan 2 mol O₂. Tentukan pereaksi pembatas.",
        steps: [
          "Reaksi sudah setara",
          "Rasio H₂ = 5/2 = 2,5",
          "Rasio O₂ = 2/1 = 2 (terkecil → pembatas)",
          "H₂O dari O₂: 2 × 2 = 4 mol",
        ],
        answer: "O₂ pembatas, H₂O terbentuk = 4 mol",
      },
    ],
  },
  "Persilangan Dihibrid": {
    definisi: "Persilangan dihibrid adalah persilangan yang melibatkan dua sifat sekaligus. Jika dua gen berada pada kromosom berbeda, mengikuti Hukum Asortasi Bebas Mendel.",
    metode: [
      "Pecah menjadi dua persilangan monohibrid",
      "Untuk setiap gen, tentukan rasio fenotipe (3:1 untuk dominan-resesif penuh)",
      "Kalikan peluang setiap sifat",
      "Rasio fenotipe F2 = 9:3:3:1 (untuk AaBb × AaBb)",
    ],
    rumus: [
      "Aa × Aa → 3/4 A_ (dominan), 1/4 aa (resesif)",
      "Bb × Bb → 3/4 B_ (dominan), 1/4 bb (resesif)",
      "A_B_ = 9/16",
      "A_bb = 3/16",
      "aaB_ = 3/16",
      "aabb = 1/16",
    ],
    common_mistakes: [
      "Salah menentukan gamet (AaBb menghasilkan 4 gamet: AB, Ab, aB, ab)",
      "Mengira rasio 9:3:3:1 selalu berlaku (tidak untuk pautan gen)",
      "Tidak membedakan genotipe vs fenotipe",
    ],
    examples: [
      {
        title: "Contoh: Dihibrid Standar",
        problem: "AaBb × AaBb. Tentukan rasio fenotipe F2.",
        steps: [
          "Gen A: Aa × Aa → 3/4 dominan, 1/4 resesif",
          "Gen B: Bb × Bb → 3/4 dominan, 1/4 resesif",
          "A_B_ = 3/4 × 3/4 = 9/16",
          "A_bb = 3/4 × 1/4 = 3/16",
          "aaB_ = 1/4 × 3/4 = 3/16",
          "aabb = 1/4 × 1/4 = 1/16",
        ],
        answer: "Rasio fenotipe = 9:3:3:1",
      },
    ],
  },
  "Stoikiometri": {
    definisi: "Stoikiometri adalah perhitungan kuantitatif zat-zat yang terlibat dalam reaksi kimia berdasarkan persamaan reaksi yang setara.",
    metode: [
      "Setarakan persamaan reaksi",
      "Tentukan mol pereaksi yang diketahui",
      "Gunakan perbandingan mol dari koefisien reaksi",
      "Hitung mol produk, lalu konversi ke massa jika perlu",
    ],
    rumus: [
      "n = massa / Mr",
      "massa = n × Mr",
      "Perbandingan mol sesuai koefisien reaksi",
    ],
    common_mistakes: [
      "Reaksi belum disetarakan",
      "Salah menghitung Mr (massa molar)",
      "Tidak konsisten satuan (gram vs kg)",
      "Salah perbandingan mol",
    ],
    examples: [
      {
        title: "Contoh: Hitung Produk",
        problem: "Dalam reaksi 2Na + Cl₂ → 2NaCl, berapa gram NaCl dari 46 g Na? (Mr Na=23, Cl=35,5)",
        steps: [
          "Mr NaCl = 23 + 35,5 = 58,5 g/mol",
          "n Na = 46/23 = 2 mol",
          "Perbandingan 2Na : 2NaCl = 2:2 = 1:1",
          "n NaCl = 2 mol",
          "massa NaCl = 2 × 58,5 = 117 g",
        ],
        answer: "117 g NaCl",
      },
    ],
  },
  "Limit Fungsi": {
    definisi: "Limit fungsi adalah nilai yang didekati oleh f(x) saat x mendekati suatu nilai tertentu (a). Ditulis lim(x→a) f(x) = L.",
    metode: [
      "Substitusi langsung (jika fungsi kontinu)",
      "Pemfaktoran (jika bentuk 0/0)",
      "Perkalian sekawan (jika ada akar)",
      "Aturan L'Hopital (jika 0/0 atau ∞/∞)",
    ],
    rumus: [
      "lim(x→a) f(x) = L jika f(x) mendekati L saat x → a",
      "Aturan L'Hopital: lim f(x)/g(x) = lim f'(x)/g'(x)",
    ],
    common_mistakes: [
      "Membagi nol tanpa memfaktorkan terlebih dahulu",
      "Lupa aturan L'Hopital hanya untuk bentuk tak tentu",
      "Salah menghitung turunan",
    ],
    examples: [
      {
        title: "Contoh: Pemfaktoran",
        problem: "Tentukan lim(x→2) (x²-4)/(x-2)",
        steps: [
          "Substitusi: (4-4)/(2-2) = 0/0 (bentuk tak tentu)",
          "Faktorkan: (x²-4) = (x-2)(x+2)",
          "(x²-4)/(x-2) = (x-2)(x+2)/(x-2) = x+2",
          "lim(x→2) (x+2) = 4",
        ],
        answer: "4",
      },
    ],
  },
};

export function getSubjectConcept(
  topic: string,
  subject: Subject,
  grade: string
): ConceptKernel {
  // First, try to get from content modules (real learning content)
  const jenjang = grade.split("-")[0] as "TK" | "SD" | "SMP" | "SMA" | "SMK";
  if (["TK", "SD", "SMP", "SMA", "SMK"].includes(jenjang)) {
    const contentModule = getContentModule(jenjang, grade, subject, topic);
    if (contentModule?.materi_inti) {
      return {
        definisi: contentModule.identitas?.judul
          ? `Materi "${contentModule.identitas.judul}" untuk ${jenjang} ${contentModule.identitas.mapel}.`
          : `${topic} merupakan konsep penting yang perlu dipahami.`,
        metode: contentModule.tujuan_pembelajaran || [],
        rumus: undefined,
        syarat_pemakaian: contentModule.identitas?.prasyarat || [],
        worked_examples: [],
        common_mistakes: [],
      };
    }
  }

  // Fallback to concept template database
  const topicLower = topic.toLowerCase();

  let template: ConceptTemplate | undefined;
  for (const [key, val] of Object.entries(CONCEPT_DATABASE)) {
    if (topicLower.includes(key.toLowerCase()) || key.toLowerCase().includes(topicLower)) {
      template = val;
      break;
    }
  }

  if (!template) {
    template = {
      definisi: `${topic} merupakan konsep penting dalam mata pelajaran yang perlu dipahami dengan baik.`,
      metode: [
        "Pahami konsep dasar terlebih dahulu",
        "Kerjakan contoh soal langkah demi langkah",
        "Latihan soal bertingkat dari mudah ke sulit",
      ],
      common_mistakes: [
        "Tidak membaca soal dengan teliti",
        "Langsung menjawab tanpa membuat langkah penyelesaian",
        "Tidak mengecek jawaban",
      ],
      examples: [],
    };
  }

  return {
    definisi: template.definisi,
    metode: template.metode,
    rumus: template.rumus,
    syarat_pemakaian: [],
    worked_examples: template.examples.map((ex, i) => ({
      title: ex.title,
      problem: ex.problem,
      steps: ex.steps,
      answer: ex.answer,
      verification: ex.steps[ex.steps.length - 1]?.includes("✓")
        ? "Terverifikasi"
        : undefined,
    })),
    common_mistakes: template.common_mistakes,
  };
}
