import { NextRequest, NextResponse } from "next/server";
import { apiHandler, successResponse } from "@/lib/middleware";

// ============================================================
// BIMTEST UTBK BOOTCAMP ENGINE
// ============================================================

type Rumpun = "saintek" | "soshum";
type Durasi = 14 | 30 | 60;
type TrackSaintek = "teknik-it" | "kedokteran" | "saintek-balanced";
type TrackSoshum = "ekonomi-bisnis" | "hukum-sospol" | "soshum-balanced";

interface BimTestBootcamp {
  bootcamp_id: string;
  student_id: string;
  rumpun: Rumpun;
  track: string;
  durasi: Durasi;
  target_skor: number;
  target_jurusan: string;
  waktu_belajar_harian_menit: number;
  status: "active" | "completed" | "paused";
  started_at: string;
  ends_at: string;
  current_day: number;
  readiness_score: number;
  daily_missions_completed: number;
  tryout_scores: number[];
  indicator_map: Record<string, { score: number; state: "merah" | "kuning" | "hijau"; trend: "naik" | "stabil" | "turun" }>;
  error_patterns: Record<string, number>;
  bolong_days: number;
  recovery_mode: boolean;
}

interface DailyMission {
  day: number;
  date: string;
  blocks: {
    type: "drill" | "remedial" | "mixed";
    title: string;
    indicators: string[];
    estimated_min: number;
    completed: boolean;
    score?: number;
  }[];
  total_min: number;
  completed: boolean;
}

interface WeeklyReport {
  week: number;
  start_date: string;
  end_date: string;
  tryout_score?: number;
  prev_tryout_score?: number;
  score_delta: number;
  indicators_improved: string[];
  indicators_declined: string[];
  top_errors: { pattern: string; count: number }[];
  focus_next_week: string[];
  readiness_change: number;
}

// In-memory stores
const bootcamps: Map<string, BimTestBootcamp> = new Map();
const dailyMissions: Map<string, DailyMission[]> = new Map();
const weeklyReports: Map<string, WeeklyReport[]> = new Map();
const tryoutResults: Map<string, { day: number; score: number; by_indicator: Record<string, number>; errors: string[] }[]> = new Map();

// Indikator per rumpun/track
const INDICATORS: Record<string, string[]> = {
  "saintek-teknik-it": [
    "MATH.ALJEBAR", "MATH.GEOMETRI", "MATH.STATISTIKA",
    "PHYS.MEKANIKA", "PHYS.LISTRIK", "PHYS.GELOMBANG",
    "KIM.STOIKIOMETRI", "KIM.LARUTAN", "BIO.SEL", "BIO.GENETIKA",
  ],
  "saintek-kedokteran": [
    "BIO.SEL", "BIO.GENETIKA", "BIO.EKOLOGI", "BIO.FISIOLOGI",
    "KIM.STOIKIOMETRI", "KIM.LARUTAN", "KIM.ASAM-BASA",
    "MATH.ALJEBAR", "MATH.GEOMETRI", "PHYS.MEKANIKA",
  ],
  "saintek-balanced": [
    "MATH.ALJEBAR", "MATH.GEOMETRI", "MATH.STATISTIKA",
    "PHYS.MEKANIKA", "PHYS.LISTRIK",
    "KIM.STOIKIOMETRI", "KIM.LARUTAN",
    "BIO.SEL", "BIO.GENETIKA", "BIO.EKOLOGI",
  ],
  "soshum-ekonomi-bisnis": [
    "EKO.MIKRO", "EKO.MAKRO", "EKO.INTERNASIONAL",
    "GEO.FISIK", "GEO.SOSIAL", "SOSIO.MASYARAKAT",
    "SEJAWAT.NUSANTARA", "SEJAWAT.DUNIA",
    "MATH.STATISTIKA", "INDO.BACAAN",
  ],
  "soshum-hukum-sospol": [
    "SOSIO.MASYARAKAT", "SOSIO.PERUBAHAN",
    "GEO.FISIK", "GEO.SOSIAL", "GEO.WILAYAH",
    "SEJAWAT.NUSANTARA", "SEJAWAT.DUNIA",
    "EKO.MIKRO", "EKO.MAKRO", "INDO.BACAAN",
  ],
  "soshum-balanced": [
    "EKO.MIKRO", "EKO.MAKRO",
    "GEO.FISIK", "GEO.SOSIAL",
    "SOSIO.MASYARAKAT",
    "SEJAWAT.NUSANTARA", "SEJAWAT.DUNIA",
    "INDO.BACAAN", "MATH.STATISTIKA",
  ],
};

function getIndicators(rumpun: Rumpun, track: string): string[] {
  return INDICATORS[`${rumpun}-${track}`] || INDICATORS[`${rumpun}-balanced`] || [];
}

function generateDailyMission(
  day: number,
  bootcamp: BimTestBootcamp
): DailyMission {
  const indicators = getIndicators(bootcamp.rumpun, bootcamp.track);
  const weakIndicators = Object.entries(bootcamp.indicator_map)
    .filter(([, v]) => v.state === "merah")
    .map(([k]) => k);
  const yellowIndicators = Object.entries(bootcamp.indicator_map)
    .filter(([, v]) => v.state === "kuning")
    .map(([k]) => k);

  const drillIndicators = weakIndicators.length > 0 ? weakIndicators.slice(0, 2) : yellowIndicators.slice(0, 2);
  if (drillIndicators.length === 0) drillIndicators.push(indicators[day % indicators.length] || indicators[0]);

  const remedialIndicators = Object.entries(bootcamp.error_patterns)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 2)
    .map(([k]) => k);

  const dailyMin = bootcamp.waktu_belajar_harian_menit;
  const drillMin = Math.round(dailyMin * 0.5);
  const remedialMin = Math.round(dailyMin * 0.3);
  const mixedMin = dailyMin - drillMin - remedialMin;

  return {
    day,
    date: new Date(Date.now() + (day - 1) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    blocks: [
      { type: "drill", title: `Drill: ${drillIndicators.join(", ")}`, indicators: drillIndicators, estimated_min: drillMin, completed: false },
      { type: "remedial", title: `Remedial: ${remedialIndicators.join(", ") || "Error patterns"}`, indicators: remedialIndicators, estimated_min: remedialMin, completed: false },
      { type: "mixed", title: "Mixed Practice (lintas indikator)", indicators: indicators.slice(0, 3), estimated_min: Math.max(5, mixedMin), completed: false },
    ],
    total_min: dailyMin,
    completed: false,
  };
}

function calculateReadiness(bootcamp: BimTestBootcamp): number {
  const indicators = Object.values(bootcamp.indicator_map);
  if (indicators.length === 0) return 0;
  const avgScore = indicators.reduce((s, i) => s + i.score, 0) / indicators.length;
  const hijauCount = indicators.filter((i) => i.state === "hijau").length;
  const hijauRatio = hijauCount / indicators.length;
  return Math.round(avgScore * 0.6 + hijauRatio * 100 * 0.4);
}

function determineTrackSwitch(bootcamp: BimTestBootcamp): { type: "none" | "hard" | "soft" | "dual"; recommendation: string; clinic?: string } {
  const indicators = Object.values(bootcamp.indicator_map);
  const merahCount = indicators.filter((i) => i.state === "merah").length;
  const avgScore = indicators.length > 0 ? indicators.reduce((s, i) => s + i.score, 0) / indicators.length : 0;

  if (merahCount >= indicators.length * 0.5 && avgScore < 35) {
    if (bootcamp.rumpun === "saintek") {
      return { type: "hard", recommendation: "Pindah ke Saintek Balanced + Foundation Sprint 7 hari", clinic: "Speed-Accuracy Clinic" };
    }
    return { type: "hard", recommendation: "Pindah ke Soshum Balanced + Reading Boot 7 hari", clinic: "Reading-Argument Clinic" };
  }

  if (merahCount >= indicators.length * 0.3) {
    return { type: "soft", recommendation: "Bisa tetap di track atau pindah Balanced untuk kenaikan skor lebih aman" };
  }

  if (merahCount >= 1 && merahCount <= 2) {
    const weakArea = indicators.find((i) => i.state === "merah");
    if (bootcamp.rumpun === "saintek") {
      return { type: "dual", recommendation: `Track utama + Speed-Accuracy Clinic`, clinic: "Speed-Accuracy Clinic" };
    }
    return { type: "dual", recommendation: `Track utama + Data Interpretation Clinic`, clinic: "Data-Interpretation Clinic" };
  }

  return { type: "none", recommendation: "Track sudah tepat, lanjutkan program" };
}

// ============================================================
// API HANDLER
// ============================================================

export async function POST(request: NextRequest) {
  return apiHandler(request, async (body) => {
    const { action } = body as { action: string };

    // CREATE BOOTCAMP
    if (action === "create") {
      const { student_id, rumpun, track, durasi, target_skor, target_jurusan, waktu_belajar } = body as {
        student_id: string; rumpun: Rumpun; track: string; durasi: Durasi;
        target_skor: number; target_jurusan: string; waktu_belajar: number;
      };

      const indicators = getIndicators(rumpun, track);
      const indicatorMap: BimTestBootcamp["indicator_map"] = {};
      for (const ind of indicators) {
        indicatorMap[ind] = { score: 0, state: "merah", trend: "stabil" };
      }

      const startDate = new Date();
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + durasi);

      const bootcamp: BimTestBootcamp = {
        bootcamp_id: `bimtest-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        student_id,
        rumpun,
        track,
        durasi,
        target_skor: target_skor || 600,
        target_jurusan: target_jurusan || "Belum ditentukan",
        waktu_belajar_harian_menit: waktu_belajar || 60,
        status: "active",
        started_at: startDate.toISOString(),
        ends_at: endDate.toISOString(),
        current_day: 1,
        readiness_score: 0,
        daily_missions_completed: 0,
        tryout_scores: [],
        indicator_map: indicatorMap,
        error_patterns: {},
        bolong_days: 0,
        recovery_mode: false,
      };

      bootcamps.set(bootcamp.bootcamp_id, bootcamp);

      // Generate first week daily missions
      const missions: DailyMission[] = [];
      for (let d = 1; d <= Math.min(7, durasi); d++) {
        missions.push(generateDailyMission(d, bootcamp));
      }
      dailyMissions.set(bootcamp.bootcamp_id, missions);

      return successResponse({
        bootcamp,
        daily_missions: missions,
        indicators,
        message: `BimTest ${rumpun === "saintek" ? "Saintek" : "Soshum"} ${track} ${durasi} hari berhasil dibuat!`,
      });
    }

    // GET BOOTCAMP
    if (action === "get") {
      const { bootcamp_id } = body;
      const bootcamp = bootcamps.get(bootcamp_id as string);
      if (!bootcamp) return NextResponse.json({ error: "Bootcamp not found" }, { status: 404 });

      const missions = dailyMissions.get(bootcamp.bootcamp_id) || [];
      const reports = weeklyReports.get(bootcamp.bootcamp_id) || [];
      const tryouts = tryoutResults.get(bootcamp.bootcamp_id) || [];
      const trackCheck = determineTrackSwitch(bootcamp);

      return successResponse({
        bootcamp,
        daily_missions: missions,
        weekly_reports: reports,
        tryout_history: tryouts,
        track_recommendation: trackCheck,
        days_remaining: Math.max(0, Math.ceil((new Date(bootcamp.ends_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24))),
      });
    }

    // COMPLETE DAILY MISSION BLOCK
    if (action === "complete-block") {
      const { bootcamp_id, day, block_index, score } = body as {
        bootcamp_id: string; day: number; block_index: number; score: number;
      };

      const bootcamp = bootcamps.get(bootcamp_id);
      if (!bootcamp) return NextResponse.json({ error: "Bootcamp not found" }, { status: 404 });

      const missions = dailyMissions.get(bootcamp_id) || [];
      const mission = missions.find((m) => m.day === day);
      if (!mission) return NextResponse.json({ error: "Mission not found" }, { status: 404 });

      if (block_index >= 0 && block_index < mission.blocks.length) {
        mission.blocks[block_index].completed = true;
        mission.blocks[block_index].score = score;

        // Update indicator scores
        for (const ind of mission.blocks[block_index].indicators) {
          if (bootcamp.indicator_map[ind]) {
            const prev = bootcamp.indicator_map[ind].score;
            bootcamp.indicator_map[ind].score = Math.round(prev * 0.7 + score * 0.3);
            bootcamp.indicator_map[ind].state = bootcamp.indicator_map[ind].score >= 75 ? "hijau" : bootcamp.indicator_map[ind].score >= 50 ? "kuning" : "merah";
            bootcamp.indicator_map[ind].trend = bootcamp.indicator_map[ind].score > prev ? "naik" : bootcamp.indicator_map[ind].score < prev ? "turun" : "stabil";
          }
        }
      }

      mission.completed = mission.blocks.every((b) => b.completed);
      if (mission.completed) {
        bootcamp.daily_missions_completed++;
        bootcamp.readiness_score = calculateReadiness(bootcamp);
      }

      return successResponse({
        mission,
        bootcamp: { readiness_score: bootcamp.readiness_score, daily_missions_completed: bootcamp.daily_missions_completed },
      });
    }

    // SUBMIT TRYOUT
    if (action === "submit-tryout") {
      const { bootcamp_id, day, score, by_indicator, errors } = body as {
        bootcamp_id: string; day: number; score: number;
        by_indicator: Record<string, number>; errors: string[];
      };

      const bootcamp = bootcamps.get(bootcamp_id);
      if (!bootcamp) return NextResponse.json({ error: "Bootcamp not found" }, { status: 404 });

      const results = tryoutResults.get(bootcamp_id) || [];
      results.push({ day, score, by_indicator, errors: errors || [] });
      tryoutResults.set(bootcamp_id, results);

      bootcamp.tryout_scores.push(score);
      bootcamp.readiness_score = calculateReadiness(bootcamp);

      // Update error patterns
      for (const err of errors || []) {
        bootcamp.error_patterns[err] = (bootcamp.error_patterns[err] || 0) + 1;
      }

      // Update indicators from tryout
      for (const [ind, indScore] of Object.entries(by_indicator)) {
        if (bootcamp.indicator_map[ind]) {
          const prev = bootcamp.indicator_map[ind].score;
          bootcamp.indicator_map[ind].score = Math.round(prev * 0.6 + indScore * 0.4);
          bootcamp.indicator_map[ind].state = bootcamp.indicator_map[ind].score >= 75 ? "hijau" : bootcamp.indicator_map[ind].score >= 50 ? "kuning" : "merah";
          bootcamp.indicator_map[ind].trend = bootcamp.indicator_map[ind].score > prev + 5 ? "naik" : bootcamp.indicator_map[ind].score < prev - 5 ? "turun" : "stabil";
        }
      }

      // Generate weekly report
      const weekNum = Math.ceil(day / 7);
      const prevTryout = results.length >= 2 ? results[results.length - 2].score : 0;
      const weakIndicators = Object.entries(bootcamp.indicator_map)
        .filter(([, v]) => v.state === "merah")
        .map(([k]) => k);

      const report: WeeklyReport = {
        week: weekNum,
        start_date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        end_date: new Date().toISOString().split("T")[0],
        tryout_score: score,
        prev_tryout_score: prevTryout,
        score_delta: score - prevTryout,
        indicators_improved: Object.entries(bootcamp.indicator_map).filter(([, v]) => v.trend === "naik").map(([k]) => k),
        indicators_declined: Object.entries(bootcamp.indicator_map).filter(([, v]) => v.trend === "turun").map(([k]) => k),
        top_errors: Object.entries(bootcamp.error_patterns)
          .sort(([, a], [, b]) => b - a)
          .slice(0, 5)
          .map(([pattern, count]) => ({ pattern, count })),
        focus_next_week: weakIndicators.slice(0, 3),
        readiness_change: bootcamp.readiness_score - (results.length >= 2 ? 0 : 0),
      };

      const reports = weeklyReports.get(bootcamp_id) || [];
      reports.push(report);
      weeklyReports.set(bootcamp_id, reports);

      // Check track switch
      const trackCheck = determineTrackSwitch(bootcamp);

      return successResponse({
        tryout_result: { day, score, by_indicator },
        bootcamp: { readiness_score: bootcamp.readiness_score, tryout_scores: bootcamp.tryout_scores },
        weekly_report: report,
        track_recommendation: trackCheck,
      });
    }

    // RECOVERY PLAN (if bolong)
    if (action === "recovery") {
      const { bootcamp_id, bolong_days } = body as { bootcamp_id: string; bolong_days: number };
      const bootcamp = bootcamps.get(bootcamp_id);
      if (!bootcamp) return NextResponse.json({ error: "Bootcamp not found" }, { status: 404 });

      bootcamp.bolong_days = bolong_days;
      bootcamp.recovery_mode = true;

      const weakIndicators = Object.entries(bootcamp.indicator_map)
        .filter(([, v]) => v.state === "merah")
        .map(([k]) => k);

      const recoveryPlan = {
        mode: bolong_days >= 3 ? "emergency-10min" : "recovery-2day",
        focus_indicators: weakIndicators.slice(0, 2),
        daily_min: bolong_days >= 3 ? 10 : bootcamp.waktu_belajar_harian_menit,
        message: bolong_days >= 3
          ? "Mode darurat: 10 menit/hari untuk menjaga konsistensi"
          : `Rencana pemulihan 2 hari: fokus pada ${weakIndicators.slice(0, 2).join(", ")}`,
        duration_days: bolong_days >= 3 ? 3 : 2,
      };

      return successResponse({ recovery_plan: recoveryPlan, bootcamp });
    }

    // LIST BOOTCAMPS
    if (action === "list") {
      const { student_id } = body;
      const list = Array.from(bootcamps.values()).filter(
        (b) => !student_id || b.student_id === student_id
      );
      return successResponse({ bootcamps: list, total: list.length });
    }

    return NextResponse.json({ error: "Invalid action. Use: create, get, complete-block, submit-tryout, recovery, list" }, { status: 400 });
  }, { requireAction: true, allowedActions: ["create", "get", "complete-block", "submit-tryout", "recovery", "list"] });
}
