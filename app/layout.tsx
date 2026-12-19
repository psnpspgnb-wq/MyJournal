import type { Metadata } from "next";
import "./globals.css";
import { AppFrame } from "./components/Navigation";

export const metadata: Metadata = {
  title: "MY JOURNAL",
  description: "Personal Archive",
  appleWebApp: {
    capable: true,
    title: "MY JOURNAL",
    statusBarStyle: "default",
  },
};

export const viewport = {
  themeColor: "#fdfdfd",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <head>
        <link rel="manifest" href="/MyJournal/manifest.json" />
        <link rel="apple-touch-icon" href="/MyJournal/icon-192.png" />
        <link rel="icon" href="/MyJournal/favicon.ico" />
      </head>
      <body className="inter_5972bc34-module__OU16Qa__className bg-theme text-theme transition-colors duration-300">
        <AppFrame>{children}</AppFrame>
      </body>
    </html>
  );
}
