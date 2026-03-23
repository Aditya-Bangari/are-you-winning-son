"use client";

import { Utensils, ShoppingBag, Car, CreditCard, Coffee } from "lucide-react";
import { motion } from "framer-motion";
import { CountUp } from "@/components/ui/CountUp";
import { useDashboardStore } from "@/store/dashboard-store";
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Utensils,
  ShoppingBag,
  Car,
  CreditCard,
  Coffee,
};

export function FinancialSins() {
  const financialSins = useDashboardStore((s) => s.financialSins);
  const clearSins = useDashboardStore((s) => s.clearSins);

  return (
    <motion.section
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="rounded-2xl glass p-4 sm:p-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Financial Sins</h3>
        <button
          onClick={clearSins}
          disabled={financialSins.length === 0}
          className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Clear Conscience
        </button>
      </div>
      <ul className="mt-6 space-y-4">
        {financialSins.map((sin, i) => {
          const SinIcon = iconMap[sin.icon];
          return (
          <motion.li
            key={sin.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className="flex items-start gap-4 rounded-xl glass-subtle p-4"
          >
            {SinIcon && (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--sin-icon)]/20">
              <SinIcon className="h-5 w-5 text-[var(--sin-icon)]" />
            </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="font-medium text-white">{sin.title}</p>
              <p className="mt-0.5 text-sm text-[var(--muted)]">
                {sin.subtext}
              </p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-white">
                <CountUp
                  value={sin.value}
                  prefix="₹"
                  duration={500}
                  delay={400 + i * 80}
                />
              </p>
              <p className="text-xs text-[var(--muted)]">{sin.time}</p>
            </div>
          </motion.li>
        ); })}
      </ul>
    </motion.section>
  );
}
