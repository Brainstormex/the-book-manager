"use client";

import { BookStatus } from "@/lib/types";

type DashboardStatsProps = {
  total: number;
  wantToRead: number;
  reading: number;
  completed: number;
};

export default function DashboardStats({
  total,
  wantToRead,
  reading,
  completed,
}: DashboardStatsProps) {
  const items: { label: string; value: number; accent: string }[] = [
    { label: "Total books", value: total, accent: "text-slate-800" },
    { label: "Want to Read", value: wantToRead, accent: "text-amber-700" },
    { label: "Reading", value: reading, accent: "text-sky-700" },
    { label: "Completed", value: completed, accent: "text-emerald-700" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm transition hover:shadow-md"
        >
          <p className="text-sm text-slate-500">{item.label}</p>
          <p className={`mt-1 text-2xl font-semibold tracking-tight ${item.accent}`}>
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export function getStatusCounts(books: { status: BookStatus }[]) {
  return {
    total: books.length,
    wantToRead: books.filter((b) => b.status === "Want to Read").length,
    reading: books.filter((b) => b.status === "Reading").length,
    completed: books.filter((b) => b.status === "Completed").length,
  };
}
