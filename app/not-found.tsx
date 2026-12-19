import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto min-h-screen max-w-md bg-theme p-6 pb-24 text-center text-theme">
      <p className="mt-20 text-xl font-light tracking-[0.3em]">MY JOURNAL</p>
      <h1 className="mt-12 text-2xl font-bold">404</h1>
      <p className="mt-3 text-sm opacity-60">This page could not be found.</p>
      <Link href="/" className="mt-8 inline-block text-xs underline">Home</Link>
    </div>
  );
}
