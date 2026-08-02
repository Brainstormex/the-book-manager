"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import BookCard from "@/components/BookCard";
import BookFormModal from "@/components/BookFormModal";
import DashboardStats, { getStatusCounts } from "@/components/DashboardStats";
import FilterBar from "@/components/FilterBar";
import Navbar from "@/components/Navbar";
import { logoutAndRedirect } from "@/lib/session";
import { Book, BookStatus, User } from "@/lib/types";

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [tagFilter, setTagFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const loadBooks = useCallback(async () => {
    const res = await fetch("/api/books");

    if (res.status === 401) {
      await logoutAndRedirect();
      return;
    }

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to load books");
      return;
    }

    setBooks(data.books);
    setError("");
  }, []);

  useEffect(() => {
    async function init() {
      setLoading(true);
      try {
        const meRes = await fetch("/api/auth/me");
        if (meRes.status === 401) {
          await logoutAndRedirect();
          return;
        }
        const meData = await meRes.json();
        setUser(meData.user);
        await loadBooks();
      } catch {
        setError("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [loadBooks]);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    books.forEach((book) => book.tags.forEach((tag) => set.add(tag)));
    return Array.from(set).sort();
  }, [books]);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const statusOk = !statusFilter || book.status === statusFilter;
      const tagOk = !tagFilter || book.tags.includes(tagFilter);
      return statusOk && tagOk;
    });
  }, [books, statusFilter, tagFilter]);

  const stats = getStatusCounts(books);

  function openAddModal() {
    setEditingBook(null);
    setModalOpen(true);
  }

  function openEditModal(book: Book) {
    setEditingBook(book);
    setModalOpen(true);
  }

  async function handleSave(data: {
    title: string;
    author: string;
    tags: string[];
    status: BookStatus;
  }) {
    const isEdit = Boolean(editingBook);
    const url = isEdit ? `/api/books/${editingBook!._id}` : "/api/books";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.status === 401) {
      await logoutAndRedirect();
      return;
    }

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.error || "Could not save book");
    }

    await loadBooks();
  }

  async function handleStatusChange(book: Book, status: BookStatus) {
    setBooks((prev) =>
      prev.map((b) => (b._id === book._id ? { ...b, status } : b))
    );

    const res = await fetch(`/api/books/${book._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (res.status === 401) {
      await logoutAndRedirect();
      return;
    }

    if (!res.ok) {
      await loadBooks();
      const data = await res.json();
      setError(data.error || "Could not update status");
    }
  }

  async function handleDelete(book: Book) {
    const confirmed = window.confirm(
      `Delete "${book.title}"? This cannot be undone.`
    );
    if (!confirmed) return;

    const res = await fetch(`/api/books/${book._id}`, { method: "DELETE" });

    if (res.status === 401) {
      await logoutAndRedirect();
      return;
    }

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Could not delete book");
      return;
    }

    setBooks((prev) => prev.filter((b) => b._id !== book._id));
  }

  const emptyMessage =
    books.length === 0
      ? "No books yet — add your first one"
      : "No books match these filters";

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_#f0fdfa_0%,_#f8fafc_50%,_#f1f5f9_100%)]">
      <Navbar name={user?.name} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Your library
            </h1>
            <p className="mt-1 text-slate-500">
              Track what you want to read, what you&apos;re reading, and what
              you&apos;ve finished.
            </p>
          </div>
          <button
            type="button"
            onClick={openAddModal}
            className="rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
          >
            Add book
          </button>
        </div>

        <div className="space-y-6">
          <DashboardStats
            total={stats.total}
            wantToRead={stats.wantToRead}
            reading={stats.reading}
            completed={stats.completed}
          />

          <FilterBar
            status={statusFilter}
            tag={tagFilter}
            tags={allTags}
            onStatusChange={setStatusFilter}
            onTagChange={setTagFilter}
          />

          {error && (
            <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </p>
          )}

          {loading ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 px-6 py-16 text-center text-slate-500">
              Loading your books...
            </div>
          ) : filteredBooks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 px-6 py-16 text-center">
              <p className="text-lg font-medium text-slate-800">{emptyMessage}</p>
              {books.length === 0 && (
                <>
                  <p className="mt-2 text-sm text-slate-500">
                    Start building your personal reading list.
                  </p>
                  <button
                    type="button"
                    onClick={openAddModal}
                    className="mt-5 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
                  >
                    Add your first book
                  </button>
                </>
              )}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book._id}
                  book={book}
                  onEdit={openEditModal}
                  onDelete={handleDelete}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <BookFormModal
        open={modalOpen}
        book={editingBook}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSave}
      />
    </div>
  );
}
