"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, User } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/budgeting", label: "Budgeting" },
  { href: "/investments", label: "Investments" },
  { href: "/net-worth", label: "Net Worth" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-[var(--border)] bg-[var(--background)]/80 px-8 backdrop-blur-md"
    >
      <Link href="/" className="flex items-center gap-2">
        <span className="text-lg font-semibold tracking-tight text-white">
          Are You Winning, Son?
        </span>
        <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
      </Link>

      <nav className="flex items-center gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative px-4 py-4 text-sm font-medium transition-colors ${
                isActive ? "text-white" : "text-[var(--muted)] hover:text-white"
              }`}
            >
              {item.label}
              {isActive && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--accent)]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-4">
        <button className="rounded-lg p-2 text-[var(--muted)] transition-colors hover:bg-white/5 hover:text-white">
          <Bell className="h-5 w-5" />
        </button>
        <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)]/20 text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/30">
          <User className="h-4 w-4" />
        </button>
      </div>
    </motion.header>
  );
}
