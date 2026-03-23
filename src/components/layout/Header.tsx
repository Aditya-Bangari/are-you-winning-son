"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, User, LayoutGrid, Wallet } from "lucide-react";

export function Header({ pageTitle }: { pageTitle?: string }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-bold text-white">
          {pageTitle || "Are You Winning, Son?"}
        </h1>
        <nav className="hidden items-center gap-2 text-sm text-[var(--muted)] md:flex">
          <Link
            href="/"
            className={pathname === "/" ? "text-[var(--accent)]" : "hover:text-white"}
          >
            Dashboard
          </Link>
          <span>/</span>
          <Link
            href="/budgeting"
            className={pathname === "/budgeting" ? "text-[var(--accent)]" : "hover:text-white"}
          >
            Budgeting
          </Link>
          <span>/</span>
          <Link
            href="/investments"
            className={pathname === "/investments" ? "text-[var(--accent)]" : "hover:text-white"}
          >
            Investments
          </Link>
          <span>/</span>
          <Link
            href="/net-worth"
            className={pathname === "/net-worth" ? "text-[var(--accent)]" : "hover:text-white"}
          >
            Net Worth
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-2">
        <button className="relative rounded-lg p-2 text-[var(--muted)] transition-colors hover:bg-white/5 hover:text-white">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <button className="rounded-lg p-2 text-[var(--muted)] transition-colors hover:bg-white/5 hover:text-white">
          <LayoutGrid className="h-5 w-5" />
        </button>
        <button className="rounded-lg p-2 text-[var(--muted)] transition-colors hover:bg-white/5 hover:text-white">
          <Wallet className="h-5 w-5" />
        </button>
        <button className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--accent)]/50 bg-[var(--accent)]/10 text-[var(--accent)]">
          <User className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
