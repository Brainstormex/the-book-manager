export type BookStatus = "Want to Read" | "Reading" | "Completed";

export type Book = {
  _id: string;
  userId: string;
  title: string;
  author: string;
  tags: string[];
  status: BookStatus;
  createdAt: string;
  updatedAt: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
};

export const BOOK_STATUSES: BookStatus[] = [
  "Want to Read",
  "Reading",
  "Completed",
];

export const STATUS_META: Record<
  BookStatus,
  { label: string; emoji: string; className: string }
> = {
  "Want to Read": {
    label: "Want to Read",
    emoji: "📖",
    className: "bg-amber-50 text-amber-800 ring-amber-200",
  },
  Reading: {
    label: "Reading",
    emoji: "📘",
    className: "bg-sky-50 text-sky-800 ring-sky-200",
  },
  Completed: {
    label: "Completed",
    emoji: "✅",
    className: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  },
};
