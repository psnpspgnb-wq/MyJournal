"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Archive, ChartColumn, House, Pencil, Settings } from "lucide-react";

const items = [
  { name: "Home", path: "/", icon: House },
  { name: "Write", path: "/write", icon: Pencil },
  { name: "Archive", path: "/history", icon: Archive },
  { name: "Analysis", path: "/analysis", icon: ChartColumn },
  { name: "Settings", path: "/settings", icon: Settings },
];

export function AppFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      <main className={isHome ? "" : "pb-20"}>{children}</main>
      {!isHome && (
        <nav className="fixed bottom-0 left-0 z-50 flex w-full justify-between border-t border-black/10 bg-theme/90 px-6 py-5 backdrop-blur-md dark:border-white/10">
          {items.map(({ name, path, icon: Icon }) => {
            const active = path === "/" ? pathname === "/" : pathname?.startsWith(path);
            return (
              <Link
                href={path}
                key={name}
                prefetch={false}
                className="group flex min-w-[60px] flex-col items-center gap-2"
              >
                <Icon
                  size={20}
                  strokeWidth={active ? 1.5 : 1}
                  className={`transition-all duration-300 ${
                    active ? "scale-110 text-theme" : "text-theme opacity-30 group-hover:opacity-80"
                  }`}
                />
                <span
                  className={`text-[9px] uppercase tracking-[0.25em] transition-all duration-300 ${
                    active ? "font-bold text-theme opacity-100" : "text-theme opacity-20 group-hover:opacity-50"
                  }`}
                >
                  {name}
                </span>
              </Link>
            );
          })}
        </nav>
      )}
    </>
  );
}
