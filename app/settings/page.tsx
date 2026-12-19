"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, ChevronLeft, Cloud, Droplet, FileDown, FileUp, Minus, Moon, Sparkles, Sun, Trash2, X } from "lucide-react";
import { clearAllData, exportData, importData, type Mood } from "../data";

const moodDescriptions: { label: Mood; description: string; Icon: typeof Sparkles }[] = [
  { label: "最高", description: "心が輝くような素晴らしい1日", Icon: Sparkles },
  { label: "いい感じ", description: "穏やかで心地よい、前向きな気分", Icon: Sun },
  { label: "普通", description: "波のない、いつもの日常", Icon: Minus },
  { label: "少し疲れ", description: "少し休息が必要な、曇り空の心", Icon: Cloud },
  { label: "悲しい", description: "涙や寂しさを抱えた、繊細な時間", Icon: Droplet },
];

export default function SettingsPage() {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const enabled = localStorage.getItem("theme") === "dark";
    setDarkMode(enabled);
    document.documentElement.classList.toggle("dark", enabled);
  }, []);

  function toggleTheme() {
    const enabled = !darkMode;
    document.documentElement.classList.toggle("dark", enabled);
    localStorage.setItem("theme", enabled ? "dark" : "light");
    setDarkMode(enabled);
  }

  async function handleImport(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setMessage("");
    try {
      await importData(file);
      setMessage("インポートが完了しました。");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "インポートに失敗しました。");
    } finally {
      event.target.value = "";
    }
  }

  async function resetData() {
    if (!window.confirm("日記と設定をすべて初期化しますか？")) return;
    try {
      await clearAllData();
      localStorage.clear();
      window.location.reload();
    } catch {
      setMessage("データを初期化できませんでした。");
    }
  }

  return (
    <div className="mx-auto min-h-screen max-w-md bg-theme p-6 pb-24 text-theme transition-colors">
      <header className="mb-10">
        <button
          type="button"
          onClick={() => router.back()}
          className="mb-4 -ml-2 rounded-full p-2 transition-colors hover-theme"
          aria-label="戻る"
        >
          <ChevronLeft size={24} strokeWidth={1.2} />
        </button>
        <h1 className="text-[11px] uppercase tracking-[0.4em]">Settings</h1>
      </header>
      <div className="space-y-16">
        <section>
          <h2 className="mb-6 text-[11px] uppercase tracking-[0.2em] opacity-50">Appearance</h2>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex w-full items-center justify-between rounded-2xl p-4 transition-all hover-theme"
          >
            <span className="flex items-center gap-4">
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              <span className="text-sm">ダークモード</span>
            </span>
            <span className={`h-5 w-10 rounded-full transition-colors ${darkMode ? "bg-white/20" : "bg-gray-200"}`}>
              <span className={`block h-5 w-5 rounded-full bg-white transition-transform ${darkMode ? "translate-x-5" : "translate-x-0"}`} />
            </span>
          </button>
        </section>
        <section>
          <h2 className="mb-6 text-[11px] uppercase tracking-[0.2em] opacity-50">General</h2>
          <button
            type="button"
            onClick={() => setShowTutorial(true)}
            className="flex w-full items-center gap-4 rounded-2xl p-4 transition-all hover-theme"
          >
            <BookOpen size={18} />
            <span className="text-sm">チュートリアルを見る</span>
          </button>
        </section>
        <section>
          <h2 className="mb-6 text-[11px] uppercase tracking-[0.2em] opacity-50">Data</h2>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => exportData().catch(() => setMessage("データをエクスポートできませんでした。"))}
              className="flex w-full items-center gap-4 rounded-2xl p-4 transition-all hover-theme"
            >
              <FileDown size={18} />
              <span className="text-sm">データをエクスポート</span>
            </button>
            <input ref={fileInput} type="file" accept="application/json,.json" className="hidden" onChange={handleImport} />
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="flex w-full items-center gap-4 rounded-2xl p-4 transition-all hover-theme"
            >
              <FileUp size={18} />
              <span className="text-sm">データをインポート</span>
            </button>
          </div>
          {message && <p role="status" className="mt-4 text-sm opacity-70">{message}</p>}
        </section>
        <section className="border-t border-black/10 pt-10 dark:border-white/10">
          <button
            type="button"
            onClick={resetData}
            className="flex w-full items-center gap-4 rounded-2xl p-4 text-red-400 transition-all hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <Trash2 size={18} />
            <span className="text-sm font-bold tracking-widest">全データを初期化する</span>
          </button>
        </section>
      </div>
      {showTutorial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6 backdrop-blur-sm">
          <div className="relative max-h-[80vh] w-full max-w-sm overflow-y-auto rounded-3xl border border-white/10 bg-theme p-8 text-theme shadow-2xl">
            <button
              type="button"
              onClick={() => setShowTutorial(false)}
              className="absolute right-4 top-4 p-2 opacity-50 hover:opacity-100"
              aria-label="閉じる"
            >
              <X size={20} />
            </button>
            <div className="space-y-8">
              <section>
                <h2 className="mb-4 text-[11px] uppercase tracking-[0.2em] opacity-30">Concept</h2>
                <p className="text-xs leading-relaxed opacity-80">
                  My Journal は、日々の感情を可視化し、心の変化を静かに見守るためのあなただけの場所です。何気ない1日の中にある「小さな光」を記録することで、自分自身をより深く理解することを目指しています。
                </p>
              </section>
              <section>
                <h2 className="mb-4 text-[11px] uppercase tracking-[0.2em] opacity-30">Anniversary</h2>
                <p className="text-xs leading-relaxed opacity-80">
                  「ARCHIVE」ページには「Anniversary」ボタンが画面右上部にあります。 5年日記のように同月同日の過去の表示に切り替えることが可能です。過去のあなたを振り替えてってみてください。
                </p>
              </section>
              <section>
                <h2 className="mb-4 text-[11px] uppercase tracking-[0.2em] opacity-30">Usage</h2>
                <ul className="space-y-3 text-xs opacity-80">
                  <li>・その日の気分を5つのアイコンから直感的に選ぶ</li>
                  <li>・3つの「良かったこと」を書き出す</li>
                  <li>・自由な文章で心の内を記録する</li>
                  <li>・履歴ページから過去の自分と対話する</li>
                </ul>
              </section>
              <section>
                <h2 className="mb-4 text-[11px] uppercase tracking-[0.2em] opacity-30">AI Analysis Export</h2>
                <p className="text-xs leading-relaxed opacity-80">
                  「ANALYSIS」ページには「AI Analysis Export」ボタンが画面下部にあります。”ON”にすると、AIチャットに張り付けるプロンプトコードが表示します。 普段使うAIにあなたの記録を見せてカウンセリングしてみてください。
                </p>
              </section>
              <section>
                <h2 className="mb-4 text-[11px] uppercase tracking-[0.2em] opacity-30">Mood Icons</h2>
                <div className="space-y-4">
                  {moodDescriptions.map(({ label, description, Icon }) => (
                    <div className="flex items-center gap-4" key={label}>
                      <Icon size={16} strokeWidth={1.2} className="opacity-60" />
                      <div>
                        <div className="text-[11px] font-bold">{label}</div>
                        <div className="text-[9px] opacity-50">{description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
            <button
              type="button"
              onClick={() => setShowTutorial(false)}
              className="mt-10 w-full rounded-xl bg-black/5 py-3 text-[11px] tracking-widest transition-all hover:bg-black/10 dark:bg-white/5"
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
