"use client";

import { logoutAndRedirect } from "@/lib/session";

type NavbarProps = {
  name?: string;
};

export default function Navbar({ name }: NavbarProps) {
  async function handleLogout() {
    await logoutAndRedirect();
  }

  return (
    <header className="border-b border-slate-200/80 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <div>
          <p className="text-lg font-semibold tracking-tight text-slate-900">
            Book Manager
          </p>
          {name && (
            <p className="text-sm text-slate-500">Welcome back, {name}</p>
          )}
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          Log out
        </button>
      </div>
    </header>
  );
}
