"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Cloud, Minus, Sparkles, Sun, Droplet } from "lucide-react";
import { getAllEntries, localDateString, saveEntry, type Mood } from "../data";

const moods = [
  { label: "最高", Icon: Sparkles },
  { label: "いい感じ", Icon: Sun },
  { label: "普通", Icon: Minus },
  { label: "少し疲れ", Icon: Cloud },
  { label: "悲しい", Icon: Droplet },
] satisfies { label: Mood; Icon: typeof Sparkles }[];

export function WriteForm({ initialDate }: { initialDate: string }) {
  const router = useRouter();
  const [date, setDate] = useState(initialDate);
  const [mood, setMood] = useState<Mood | "">("");
  const [positives, setPositives] = useState(["", "", ""]);
  const [body, setBody] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setDate(localDateString()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function save() {
    setError("");
    try {
      if ((await getAllEntries()).some((entry) => entry.date === date)) {
        setError("THIS DATE HAS ALREADY BEEN RECORDED.");
        return;
      }
      await saveEntry({ date, mood, positives, body });
      router.push("/history");
    } catch {
      setError("日記を保存できませんでした。端末のストレージを確認してください。");
    }
  }

  return (
    <div className="mx-auto min-h-screen max-w-md bg-theme p-6 pb-24 text-theme transition-colors duration-300">
      <header className="mb-10 flex items-center justify-between">
        <h1 className="text-[10px] uppercase tracking-[0.4em]">New Entry</h1>
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="bg-transparent text-[10px] uppercase tracking-[0.2em] opacity-40 outline-none"
        />
      </header>
      <div className="space-y-16">
        <section>
          <h2 className="mb-6 text-center text-[10px] uppercase tracking-[0.2em] opacity-30">
            How was your day, really?
          </h2>
          <div className="mb-16 flex justify-between px-2">
            {moods.map(({ label, Icon }) => (
              <button
                type="button"
                key={label}
                aria-label={label}
                aria-pressed={mood === label}
                onClick={() => setMood(label)}
                className={`p-2 transition-all ${mood === label ? "scale-110 opacity-100" : "opacity-20 hover:opacity-50"}`}
              >
                <Icon size={20} strokeWidth={1.2} />
              </button>
            ))}
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-[10px] uppercase tracking-[0.2em] opacity-40">Three Positives</h2>
          {positives.map((value, index) => (
            <input
              key={index}
              value={value}
              onChange={(event) =>
                setPositives((current) =>
                  current.map((positive, positiveIndex) =>
                    positiveIndex === index ? event.target.value : positive,
                  ),
                )
              }
              className="mb-2 w-full border-b border-black/10 bg-transparent py-3 text-sm outline-none transition-colors placeholder-theme/20 focus:border-theme dark:border-white/10"
              placeholder="····"
              aria-label={`Positive ${index + 1}`}
            />
          ))}
        </section>
        <section>
          <h2 className="mb-4 text-[10px] uppercase tracking-[0.2em] opacity-40">Thoughts</h2>
          <textarea
            value={body}
            onChange={(event) => setBody(event.target.value)}
            className="h-64 w-full resize-none border-none bg-transparent p-0 text-sm leading-relaxed outline-none placeholder-theme/20"
            placeholder="Write your thoughts here..."
          />
        </section>
        <div className="flex flex-col gap-4">
          <button
            type="button"
            onClick={save}
            className="w-full border border-theme bg-transparent py-4 text-[10px] font-bold tracking-[0.3em] text-theme transition-all hover:bg-theme hover:text-[var(--bg-color)]"
          >
            SAVE
          </button>
          {error && <p role="alert" className="text-center text-[8px] uppercase tracking-[0.2em] text-red-400">{error}</p>}
        </div>
      </div>
    </div>
  );
}
