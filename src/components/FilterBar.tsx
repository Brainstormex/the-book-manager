"use client";

import { BOOK_STATUSES, BookStatus } from "@/lib/types";

type FilterBarProps = {
  status: string;
  tag: string;
  tags: string[];
  onStatusChange: (status: string) => void;
  onTagChange: (tag: string) => void;
};

export default function FilterBar({
  status,
  tag,
  tags,
  onStatusChange,
  onTagChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <label className="flex flex-1 flex-col gap-1.5 text-sm text-slate-600">
        Status
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-800 shadow-sm outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
        >
          <option value="">All statuses</option>
          {BOOK_STATUSES.map((s: BookStatus) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-1 flex-col gap-1.5 text-sm text-slate-600">
        Tag
        <select
          value={tag}
          onChange={(e) => onTagChange(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-800 shadow-sm outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
        >
          <option value="">All tags</option>
          {tags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
