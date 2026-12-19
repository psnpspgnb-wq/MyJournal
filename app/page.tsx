"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { hasPassword, updatePassword, verifyPassword } from "./data";

export default function HomePage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [isInitializing, setIsInitializing] = useState(false);
  const [incorrect, setIncorrect] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    hasPassword()
      .then((exists) => setIsInitializing(!exists))
      .catch(() => setError("アプリを開けませんでした。端末のストレージを確認してください。"));
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIncorrect(false);
    setError("");

    try {
      if (isInitializing) {
        await updatePassword(password);
        router.push("/write");
      } else if (await verifyPassword(password)) {
        router.push("/write");
      } else {
        setIncorrect(true);
        setPassword("");
      }
    } catch {
      setError("パスコードを保存できませんでした。もう一度お試しください。");
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-theme p-6 text-theme transition-colors duration-300">
      <div className="w-full max-w-xs space-y-12">
        <div className="text-center">
          <h1 className="mb-2 text-2xl font-light tracking-[0.3em]">MY JOURNAL</h1>
          <p className="text-[10px] uppercase tracking-[0.5em] opacity-40">
            {isInitializing ? "Initialize App" : "Personal Archive"}
          </p>
        </div>
        <form onSubmit={submit} className="space-y-6">
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={isInitializing ? "Set New Passcode" : "····"}
            className="w-full border-b border-black/20 bg-transparent py-4 text-center text-2xl tracking-[1em] outline-none transition-colors focus:border-theme dark:border-white/20"
            autoFocus
            required
          />
          {incorrect && (
            <p className="text-center text-[10px] uppercase tracking-widest text-red-400 opacity-60">
              Incorrect passcode.
            </p>
          )}
          {error && <p role="alert" className="text-center text-xs text-red-400">{error}</p>}
          <button
            type="submit"
            className="w-full border border-theme bg-transparent py-4 text-[10px] font-bold uppercase tracking-[0.4em] transition-all hover:bg-theme hover:text-[var(--bg-color)]"
          >
            {isInitializing ? "Initialize" : "Enter"}
          </button>
        </form>
      </div>
      <footer className="absolute bottom-8 text-[9px] uppercase tracking-widest opacity-30">
        © 2026 My Journal
        <br />
        create By S.S
      </footer>
    </div>
  );
}
