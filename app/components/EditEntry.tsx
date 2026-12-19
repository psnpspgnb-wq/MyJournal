"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Cloud, Droplet, Minus, Sparkles, Sun } from "lucide-react";
import { getEntry, saveEntry, type JournalEntry, type Mood } from "../data";

const moods = [
  { label: "最高", Icon: Sparkles },
  { label: "いい感じ", Icon: Sun },
  { label: "普通", Icon: Minus },
  { label: "少し疲れ", Icon: Cloud },
  { label: "悲しい", Icon: Droplet },
] satisfies { label: Mood; Icon: typeof Sparkles }[];

export function EditEntry({ date }: { date: string }) {
  const router = useRouter();
  const [entry, setEntry] = useState<JournalEntry | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getEntry(date)
      .then((result) => {
        if (result) {
          setEntry({
            ...result,
            positives: Array.isArray(result.positives) ? result.positives : ["", "", ""],
          });
        } else {
          setError("この日付の日記が見つかりません。");
        }
      })
      .catch(() => setError("日記を読み込めませんでした。"));
  }, [date]);

  async function update() {
    if (!entry) return;
    try {
      await saveEntry(entry);
      router.back();
    } catch {
      setError("日記を保存できませんでした。");
    }
  }

  if (!entry) {
    return <div className="p-6 text-center text-sm opacity-50">{error || "Loading..."}</div>;
  }

  return (
    <div className="mx-auto min-h-screen max-w-md bg-theme p-6 pb-24 text-theme transition-colors duration-300">
      <header className="mb-10 flex items-center">
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-full p-2 opacity-50 transition-colors hover-theme"
          aria-label="戻る"
        >
          <ArrowLeft size={24} strokeWidth={1.2} />
        </button>
        <h1 className="ml-2 text-[11px] uppercase tracking-[0.2em] opacity-50">{date} の再編集</h1>
      </header>
      <div className="space-y-16">
        <section>
          <h2 className="mb-6 text-center text-[11px] uppercase tracking-[0.2em] opacity-30">
            How was your day, really?
          </h2>
          <div className="mb-16 flex justify-between px-2">
            {moods.map(({ label, Icon }) => (
              <button
                type="button"
                key={label}
                aria-label={label}
                aria-pressed={entry.mood === label}
                onClick={() => setEntry({ ...entry, mood: label })}
                className={`p-2 transition-all duration-300 ${
                  entry.mood === label ? "scale-110 opacity-100" : "opacity-20 hover:opacity-50"
                }`}
              >
                <Icon size={20} strokeWidth={1.2} />
              </button>
            ))}
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-[11px] uppercase tracking-[0.2em] opacity-40">Three Positives</h2>
          {entry.positives.map((value, index) => (
            <input
              key={index}
              value={value}
              onChange={(event) =>
                setEntry({
                  ...entry,
                  positives: entry.positives.map((positive, positiveIndex) =>
                    positiveIndex === index ? event.target.value : positive,
                  ),
                })
              }
              aria-label={`Positive ${index + 1}`}
              className="mb-2 w-full border-b border-black/10 bg-transparent py-3 text-sm outline-none transition-all focus:border-theme dark:border-white/10"
            />
          ))}
        </section>
        <section>
          <h2 className="mb-4 text-[11px] uppercase tracking-[0.2em] opacity-40">Thoughts</h2>
          <textarea
            value={entry.body}
            onChange={(event) => setEntry({ ...entry, body: event.target.value })}
            className="h-64 w-full resize-none border-none bg-transparent p-0 text-sm leading-relaxed outline-none"
          />
        </section>
        {error && <p role="alert" className="text-center text-sm text-red-400">{error}</p>}
        <button
          type="button"
          onClick={update}
          className="w-full border border-theme bg-theme-reverse py-4 text-[11px] font-bold tracking-[0.3em] text-theme-reverse transition-all duration-300"
        >
          UPDATE MEMORY
        </button>
      </div>
    </div>
  );
}
