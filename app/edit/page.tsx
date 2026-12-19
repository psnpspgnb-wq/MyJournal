"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { EditEntry } from "../components/EditEntry";

function EditFromQuery() {
  const searchParams = useSearchParams();
  const date = searchParams.get("date");

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return (
      <div className="p-6 text-center">
        <p className="text-sm opacity-50">Invalid Date</p>
        <Link href="/" className="mt-4 inline-block text-xs underline">Back to Home</Link>
      </div>
    );
  }

  return <EditEntry date={date} />;
}

export default function EditPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm opacity-30">Loading...</div>}>
      <EditFromQuery />
    </Suspense>
  );
}
