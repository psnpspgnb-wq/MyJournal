"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { addMonths, eachDayOfInterval, endOfMonth, format, parseISO, startOfMonth, subMonths } from "date-fns";
import { ChevronLeft, ChevronRight, Droplet, Minus, Search, Sparkles, Sun, Cloud } from "lucide-react";
import { getAllEntries, localDateString, type JournalEntry, type Mood } from "../data";

const moodIcons: Record<Mood, typeof Sparkles> = {
  最高: Sparkles,
  いい感じ: Sun,
  普通: Minus,
  少し疲れ: Cloud,
  悲しい: Droplet,
};

export function HistoryPage({ initialDate }: { initialDate: string }) {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [monthDate, setMonthDate] = useState(() => parseISO(initialDate));
  const [filter, setFilter] = useState<"all" | "anniversary">("all");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => setMonthDate(parseISO(localDateString())), 0);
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

  const days = eachDayOfInterval({ start: startOfMonth(monthDate), end: endOfMonth(monthDate) });
  const entryDates = useMemo(() => new Set(entries.map((entry) => entry.date)), [entries]);
  const visibleEntries = entries
    .filter((entry) => {
      if (filter === "anniversary") {
        return entry.date.slice(5) === localDateString().slice(5);
      }
      return !selectedDate || entry.date === selectedDate;
    })
    .filter((entry) => {
      const query = search.trim().toLocaleLowerCase();
      return (
        !query ||
        entry.body.toLocaleLowerCase().includes(query) ||
        entry.mood.toLocaleLowerCase().includes(query) ||
        entry.positives?.some((positive) => positive.toLocaleLowerCase().includes(query))
      );
    })
    .sort((left, right) => right.date.localeCompare(left.date));

  return (
    <div className="mx-auto min-h-screen max-w-md bg-theme p-6 pb-24 text-theme transition-colors duration-300">
      <header className="mb-8 flex items-center justify-between">
        <Link href="/" aria-label="戻る" className="p-2 opacity-50 transition-opacity hover:opacity-100">
          <ChevronLeft size={24} strokeWidth={1.2} />
        </Link>
        <div className="relative flex w-fit rounded-full bg-black/5 p-1 dark:bg-white/10">
          <div
            className={`absolute bottom-1 top-1 w-[calc(50%-4px)] rounded-full bg-theme shadow-sm transition-transform duration-300 ease-out ${
              filter === "anniversary" ? "translate-x-full" : "translate-x-0"
            }`}
          />
          <button
            type="button"
            onClick={() => {
              setFilter("all");
              setSelectedDate(null);
            }}
            className={`z-10 px-8 py-3 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${
              filter === "all" ? "text-theme-reverse" : "text-black/40 dark:text-white/40"
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => {
              setFilter("anniversary");
              setSelectedDate(null);
            }}
            className={`z-10 px-8 py-3 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${
              filter === "anniversary" ? "text-theme-reverse" : "text-black/40 dark:text-white/40"
            }`}
          >
            Anniversary
          </button>
        </div>
      </header>
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          aria-label="前の月"
          onClick={() => setMonthDate((date) => subMonths(date, 1))}
          className="p-2 opacity-40 transition-opacity hover:opacity-100"
        >
          <ChevronLeft size={18} />
        </button>
        <h1 className="text-[11px] font-bold tracking-[0.2em]">{format(monthDate, "yyyy / MM")}</h1>
        <button
          type="button"
          aria-label="次の月"
          onClick={() => setMonthDate((date) => addMonths(date, 1))}
          className="p-2 opacity-40 transition-opacity hover:opacity-100"
        >
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="mb-10 grid grid-cols-7 gap-1 text-center">
        {days.map((day) => {
          const date = format(day, "yyyy-MM-dd");
          const selected = selectedDate === date;
          return (
            <button
              type="button"
              key={date}
              onClick={() => {
                setFilter("all");
                setSelectedDate((current) => (current === date ? null : date));
              }}
              aria-label={date}
              aria-pressed={selected}
              className={`flex h-10 flex-col items-center justify-center rounded-lg transition-all ${
                selected ? "bg-theme text-theme-reverse" : "hover:bg-black/5 dark:hover:bg-white/5"
              }`}
            >
              <span className={`text-[10px] ${selected ? "font-bold" : "opacity-60"}`}>{format(day, "d")}</span>
              {entryDates.has(date) && (
                <span className={`mt-1 h-1.5 w-1.5 rounded-full ${selected ? "bg-theme-reverse" : "bg-current opacity-60"}`} />
              )}
            </button>
          );
        })}
      </div>
      <div className="relative mb-10">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-30" />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          type="search"
          placeholder="Search memories..."
          className="w-full rounded-full border-none bg-black/5 py-3 pl-10 pr-4 text-[12px] tracking-wide outline-none placeholder-theme/20 dark:bg-white/5"
        />
      </div>
      {error && <p role="alert" className="mb-6 text-sm text-red-400">{error}</p>}
      <div className="space-y-8">
        {visibleEntries.map((entry) => {
          const Icon = entry.mood ? moodIcons[entry.mood] ?? Minus : Minus;
          return (
            <Link
              href={`/edit?date=${entry.date}`}
              key={entry.date}
              prefetch={false}
              className="group flex items-start gap-4"
            >
              <div className="mt-1 opacity-30 transition-colors group-hover:opacity-100">
                <Icon size={16} strokeWidth={1.2} />
              </div>
              <div className="border-l border-black/10 pl-4 transition-colors group-hover:border-theme dark:border-white/10">
                <div className="mb-1 font-mono text-[9px] tracking-widest opacity-30">{entry.date}</div>
                <p className="line-clamp-2 text-[13px] leading-relaxed opacity-80">{entry.body}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
