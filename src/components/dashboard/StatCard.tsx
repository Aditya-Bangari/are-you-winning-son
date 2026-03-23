"use client";

import { motion } from "framer-motion";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon?: string;
  index?: number;
}

export function StatCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon = "●",
  index = 0,
}: StatCardProps) {
  const changeColors = {
    positive: "text-[var(--success)]",
    negative: "text-red-500",
    neutral: "text-[var(--muted)]",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index, duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[var(--muted)]">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight">{value}</p>
          {change && (
            <p className={`mt-1 text-sm ${changeColors[changeType]}`}>
              {change}
            </p>
          )}
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)]/20 text-[var(--accent)]">
          {icon}
        </span>
      </div>
    </motion.div>
  );
}
