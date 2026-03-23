"use client";

import { motion } from "framer-motion";

export function Header() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--border)] bg-[var(--background)]/80 px-8 backdrop-blur-md"
    >
      <h1 className="text-lg font-semibold">Overview</h1>
      <div className="flex items-center gap-4">
        <input
          type="search"
          placeholder="Search..."
          className="w-48 rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2 text-sm outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]"
        />
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-medium text-white">
          A
        </div>
      </div>
    </motion.header>
  );
}
