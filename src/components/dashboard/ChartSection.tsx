"use client";

import { motion } from "framer-motion";

export function ChartSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6"
    >
      <h3 className="text-lg font-semibold">Activity Overview</h3>
      <p className="mt-1 text-sm text-[var(--muted)]">
        Your performance over the last 30 days
      </p>
      <div className="mt-6 flex h-64 items-end justify-between gap-4">
        {[65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95, 40].map((height, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${height}%` }}
            transition={{
              delay: 0.5 + i * 0.05,
              duration: 0.6,
              ease: "easeOut",
            }}
            className="flex-1 rounded-t bg-[var(--accent)]/60"
          />
        ))}
      </div>
      <div className="mt-4 flex justify-between text-xs text-[var(--muted)]">
        <span>Jan</span>
        <span>Feb</span>
        <span>Mar</span>
        <span>Apr</span>
        <span>May</span>
        <span>Jun</span>
        <span>Jul</span>
        <span>Aug</span>
        <span>Sep</span>
        <span>Oct</span>
        <span>Nov</span>
        <span>Dec</span>
      </div>
    </motion.section>
  );
}
