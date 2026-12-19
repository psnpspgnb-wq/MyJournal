import { openDB, type DBSchema, type IDBPDatabase } from "idb";

export const MOODS = ["最高", "いい感じ", "普通", "少し疲れ", "悲しい"] as const;
export type Mood = (typeof MOODS)[number];

export interface JournalEntry {
  date: string;
  mood: Mood | "";
  positives: string[];
  body: string;
}

interface JournalDatabase extends DBSchema {
  entries: {
    key: string;
    value: JournalEntry;
  };
  settings: {
    key: string;
    value: string;
  };
}

let databasePromise: Promise<IDBPDatabase<JournalDatabase>> | undefined;

function getDatabase(): Promise<IDBPDatabase<JournalDatabase>> {
  if (!databasePromise) {
    const opening = openDB<JournalDatabase>("MyJournalDB", 2, {
      upgrade(db) {
        if (!db.objectStoreNames.contains("entries")) {
          db.createObjectStore("entries", { keyPath: "date" });
        }
        if (!db.objectStoreNames.contains("settings")) {
          db.createObjectStore("settings");
        }
      },
    });
    databasePromise = opening;
    void opening.catch(() => {
      if (databasePromise === opening) databasePromise = undefined;
    });
  }
  return databasePromise;
}

function normalizeEntry(value: unknown): JournalEntry | undefined {
  if (!value || typeof value !== "object") return undefined;
  const record = value as Record<string, unknown>;
  if (
    typeof record.date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(record.date) ||
    typeof record.body !== "string" ||
    typeof record.mood !== "string"
  ) {
    return undefined;
  }

  const positives =
    Array.isArray(record.positives) &&
    record.positives.every((positive: unknown) => typeof positive === "string")
      ? record.positives
      : ["", "", ""];
  const mood = MOODS.find((candidate) => candidate === record.mood) ?? "";
  return { date: record.date, mood, positives, body: record.body };
}

export async function getAllEntries(): Promise<JournalEntry[]> {
  return (await getDatabase()).getAll("entries");
}

export async function getEntry(date: string): Promise<JournalEntry | undefined> {
  return (await getDatabase()).get("entries", date);
}

export async function saveEntry(entry: JournalEntry): Promise<void> {
  await (await getDatabase()).put("entries", entry);
}

export async function hasPassword(): Promise<boolean> {
  return (await getDatabase()).get("settings", "app_password").then((value) => value != null);
}

export async function verifyPassword(password: string): Promise<boolean> {
  return (await getDatabase()).get("settings", "app_password").then((value) => value === password);
}

export async function updatePassword(password: string): Promise<void> {
  await (await getDatabase()).put("settings", password, "app_password");
}

export async function exportData(): Promise<void> {
  const contents = JSON.stringify(await getAllEntries(), null, 2);
  const url = URL.createObjectURL(new Blob([contents], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `myjournal-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

export async function importData(file: File): Promise<void> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(await file.text());
  } catch {
    throw new Error("バックアップファイルの形式が正しくありません。");
  }
  if (!Array.isArray(parsed)) {
    throw new Error("バックアップファイルの形式が正しくありません。");
  }
  const entries = parsed.map(normalizeEntry);
  if (entries.some((entry) => !entry)) {
    throw new Error("バックアップファイルの形式が正しくありません。");
  }
  const validEntries = entries.filter((entry): entry is JournalEntry => entry !== undefined);

  const db = await getDatabase();
  const transaction = db.transaction("entries", "readwrite");
  await Promise.all(validEntries.map((entry) => transaction.store.put(entry)));
  await transaction.done;
}

export async function clearAllData(): Promise<void> {
  const db = await getDatabase();
  const transaction = db.transaction(["entries", "settings"], "readwrite");
  await Promise.all([transaction.objectStore("entries").clear(), transaction.objectStore("settings").clear()]);
  await transaction.done;
}

export function localDateString(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
