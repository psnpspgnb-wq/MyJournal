"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { format, parseISO, subDays } from "date-fns";
import { ArrowLeft } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getAllEntries, localDateString, type JournalEntry, type Mood } from "../data";

const moodScores: Record<Mood, number> = {
  最高: 5,
  いい感じ: 4,
  普通: 3,
  少し疲れ: 2,
  悲しい: 1,
};

function scoreForMood(mood: Mood | ""): number {
  return mood ? moodScores[mood] ?? 3 : 3;
}

export function AnalysisPage({ initialDate }: { initialDate: string }) {
  const router = useRouter();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [startDate, setStartDate] = useState(() => format(subDays(parseISO(initialDate), 7), "yyyy-MM-dd"));
  const [endDate, setEndDate] = useState(initialDate);
  const [showExport, setShowExport] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      const today = localDateString();
      setEndDate(today);
      setStartDate(format(subDays(parseISO(today), 7), "yyyy-MM-dd"));
    }, 0);
    getAllEntries()
      .then((result) => {
        if (active) setEntries(result);
      })
      .catch(() => {
        if (active) setError("日記を読み込めませんでした。");
      });
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  const filtered = useMemo(
    () =>
      entries
        .filter((entry) => entry.date >= startDate && entry.date <= endDate)
        .sort((left, right) => left.date.localeCompare(right.date)),
    [entries, startDate, endDate],
  );
  const chartData = filtered.map((entry) => ({
    date: entry.date.slice(5),
    score: scoreForMood(entry.mood),
  }));
  const average =
    filtered.length > 0
      ? filtered.reduce((sum, entry) => sum + scoreForMood(entry.mood), 0) / filtered.length
      : 0;
  const vitalityScore = filtered.length > 0 ? Math.round((average / 5) * 100) : null;
  const moodPercent = filtered.length > 0 ? Math.round((average / 5) * 100) : 0;
  const daysPercent = Math.min(Math.round((filtered.length / 7) * 100), 100);
  const circleCircumference = 2 * Math.PI * 54;
  const circleOffset =
    vitalityScore === null ? circleCircumference : circleCircumference * (1 - vitalityScore / 100);
  const insight =
    average >= 4.5
      ? "非常に高いバイタリティです。"
      : average >= 3.5
        ? "安定したリズムを刻んでいます。"
        : average >= 2.5
          ? "均衡状態ですが、少し休息を。"
          : average > 0
            ? "今は静かな回復の時です。"
            : "まずは3日間、記録してみましょう。";
  const prompt = `あなたは高度な心理分析を行うメンタルヘルスエキスパートです。ユーザーが記録した日々のジャーナルデータを基に、深い洞察と温かいフィードバックを提供してください。

### 1. データ定義
- "date": 日付, "mood": 5段階の気分, "positives": 3つのポジティブな出来事, "body": ジャーナルの詳細

### 2. 感情の定義
最高(5)〜悲しい(1)までの5段階。

### 3. 分析タスク
1.感情トレンドの分析
2.幸福感・ストレス要因の考察
3.温かいセルフケアのアドバイス

### 4. 分析対象データ
${JSON.stringify(filtered, null, 2)}`;

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      setError("クリップボードへコピーできませんでした。");
    }
  }

  return (
    <div className="mx-auto min-h-screen max-w-md bg-theme p-6 pb-24 text-theme transition-colors duration-300">
      <header className="mb-6 -ml-2">
        <button
          type="button"
          onClick={() => router.push("/")}
          className="rounded-full p-2 opacity-50 transition-colors hover-theme"
          aria-label="ホームへ戻る"
        >
          <ArrowLeft size={24} strokeWidth={1.2} />
        </button>
      </header>
      <h1 className="mb-1 text-xl font-bold tracking-tight">Analysis</h1>
      <p className="mb-8 text-[11px] uppercase tracking-[0.3em] opacity-40">Vitality Rhythm</p>
      <div className="mb-10 flex items-center gap-2 rounded-2xl bg-black/5 p-4 text-[11px] uppercase tracking-wider opacity-60 dark:bg-white/5">
        <input
          type="date"
          value={startDate}
          onChange={(event) => setStartDate(event.target.value)}
          className="min-w-0 bg-transparent focus:outline-none"
          aria-label="開始日"
        />
        <span className="opacity-30">→</span>
        <input
          type="date"
          value={endDate}
          onChange={(event) => setEndDate(event.target.value)}
          className="min-w-0 bg-transparent focus:outline-none"
          aria-label="終了日"
        />
      </div>
      <div className="mb-12 h-56 w-full">
        <ResponsiveContainer
          width="100%"
          height="100%"
          minWidth={0}
          initialDimension={{ width: 0, height: 224 }}
        >
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" opacity={0.1} />
            <XAxis
              dataKey="date"
              fontSize={9}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "currentColor", opacity: 0.3 }}
              dy={10}
            />
            <YAxis hide domain={[1, 5]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--bg-color)",
                fontSize: "11px",
                borderRadius: "12px",
                border: "1px solid rgba(128,128,128,0.2)",
              }}
            />
            <Line type="monotone" dataKey="score" stroke="currentColor" strokeWidth={1.5} dot={{ r: 3, fill: "currentColor" }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <section className="mb-12">
        <h2 className="mb-6 text-[11px] font-bold uppercase tracking-[0.3em] opacity-30">Vitality Score</h2>
        <div className="flex items-center justify-center gap-10">
          <div className="relative flex items-center justify-center">
            <svg width="140" height="140" viewBox="0 0 140 140" aria-hidden="true">
              <circle cx="70" cy="70" r="54" fill="none" stroke="currentColor" strokeWidth="8" opacity="0.08" />
              <circle
                cx="70"
                cy="70"
                r="54"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circleCircumference}
                strokeDashoffset={circleOffset}
                transform="rotate(-90 70 70)"
                opacity="0.8"
                style={{ transition: "stroke-dashoffset 1.2s ease" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-light tracking-tight">{vitalityScore ?? "—"}</span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.3em] opacity-30">/ 100</span>
            </div>
          </div>
          <div className="space-y-4 text-[11px]">
            <p className="text-base font-light tracking-[0.2em] opacity-50">
              {filtered.length ? average.toFixed(1) : "—"}
            </p>
            <div className="space-y-2 opacity-50">
              <MetricBar label="Mood" value={filtered.length ? average.toFixed(1) : "—"} percent={moodPercent} />
              <MetricBar label="Days" value={String(filtered.length)} percent={daysPercent} />
            </div>
          </div>
        </div>
      </section>
      {error && <p role="alert" className="mb-4 text-sm text-red-400">{error}</p>}
      <section className="space-y-4">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] opacity-30">Mental Insight</h2>
        <div className="rounded-[2rem] border border-black/10 bg-black/5 p-6 dark:border-white/10 dark:bg-white/5">
          <p className="text-[15px] leading-relaxed opacity-90">{insight}</p>
        </div>
      </section>
      <section className="mt-12 border-t border-black/10 pt-8 dark:border-white/10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-[11px] uppercase tracking-[0.3em] opacity-50">AI Analysis Export</h2>
          <button
            type="button"
            role="switch"
            aria-checked={showExport}
            aria-label="AI Analysis Export"
            onClick={() => setShowExport((value) => !value)}
            className={`relative h-6 w-12 rounded-full border transition-all duration-300 ${
              showExport
                ? "border-theme bg-theme"
                : "border-black/10 bg-black/5 dark:border-white/10 dark:bg-white/10"
            }`}
          >
            <span
              className={`absolute left-1 top-1 h-4 w-4 rounded-full shadow-sm transition-all duration-300 ${
                showExport ? "translate-x-6 bg-white dark:bg-black" : "translate-x-0 bg-black/40 dark:bg-white/40"
              }`}
            />
          </button>
        </div>
        {showExport && (
          <div className="animate-in fade-in duration-500">
            <textarea
              readOnly
              value={prompt}
              className="mb-4 h-40 w-full rounded-2xl border border-black/5 bg-black/5 p-4 font-mono text-[11px] outline-none dark:bg-white/5"
              aria-label="AI分析用プロンプト"
            />
            <button
              type="button"
              onClick={copyPrompt}
              className="w-full rounded-xl border border-theme py-4 text-[11px] font-bold tracking-[0.4em] transition-all hover:bg-theme hover:text-theme-reverse"
            >
              COPY PROMPT
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

function MetricBar({ label, value, percent }: { label: string; value: string; percent: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-16 text-[10px] uppercase tracking-wider">{label}</span>
      <span className="relative h-px w-20 bg-current opacity-20">
        <span className="absolute left-0 top-0 h-px bg-current" style={{ width: `${percent}%`, opacity: 0.8 }} />
      </span>
      <span className="w-6 text-right font-mono text-[10px]">{value}</span>
    </div>
  );
}
