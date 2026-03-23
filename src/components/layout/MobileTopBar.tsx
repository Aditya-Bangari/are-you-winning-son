"use client";

import { Menu, Bell, User } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

interface MobileTopBarProps {
  onMenuClick: () => void;
}

export function MobileTopBar({ onMenuClick }: MobileTopBarProps) {
  return (
    <header className="fixed left-0 right-0 top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--card-border)] px-4 glass lg:hidden">
      <button
        onClick={onMenuClick}
        aria-label="Open menu"
        className="-ml-1 flex h-10 w-10 items-center justify-center rounded-xl text-[var(--muted)] hover:bg-white/5 hover:text-white active:bg-white/10"
      >
        <Menu className="h-6 w-6" />
      </button>
      <Logo href="/" size="sm" />
      <div className="flex items-center gap-1">
        <button className="relative flex h-10 w-10 items-center justify-center rounded-xl text-[var(--muted)] hover:bg-white/5 hover:text-white">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent)]/50 bg-[var(--accent)]/10 text-[var(--accent)]">
          <User className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
