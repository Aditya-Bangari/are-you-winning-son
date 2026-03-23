"use client";

import { useState } from "react";
import { TrendingUp, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { CountUp } from "@/components/ui/CountUp";
import { useDashboardStore } from "@/store/dashboard-store";
import { useNetWorthStore } from "@/store/networth-store";

const FUN_TOOLTIPS = [
  "Your empire. Dad would be proud.",
  "Net worth = assets + cash. You're winning.",
  "Son, this is the number that matters.",
  "All your buckets, one glorious sum.",
  "The master plan is working.",
];

export function PortfolioHero() {
  const [tooltip, setTooltip] = useState(false);
  const portfolioValue = useNetWorthStore((s) => s.consolidatedValue);
  const portfolioChangePercent = useDashboardStore((s) => s.portfolioChangePercent);
  const funLine = FUN_TOOLTIPS[Math.floor(portfolioValue / 1000) % FUN_TOOLTIPS.length];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative max-h-[400px] overflow-hidden rounded-2xl border border-[var(--card-border)] p-5 spotlight spotlight-glow sm:p-6 lg:p-8"
      style={{
        background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 50%, rgba(11,14,20,0.4) 100%)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        boxShadow: "inset 0 1px 1px rgba(255,255,255,0.08), 0 8px 32px rgba(0,0,0,0.3)",
      }}
    >
      {/* Top-right radial gradient light effect - z-0 keeps behind content */}
      <div
        className="absolute -right-16 -top-12 z-0 h-72 w-72 rounded-full bg-[var(--accent)]/20 blur-3xl"
        style={{ animation: "blur-float-1 12s ease-in-out infinite" }}
        aria-hidden
      />
      <div
        className="absolute right-1/3 top-1/4 z-0 h-48 w-48 rounded-full bg-[var(--purple)]/15 blur-3xl"
        style={{ animation: "blur-float-2 15s ease-in-out infinite" }}
        aria-hidden
      />
      <div
        className="absolute -bottom-8 left-1/4 z-0 h-56 w-56 rounded-full bg-[var(--accent)]/12 blur-3xl"
        style={{ animation: "blur-float-3 14s ease-in-out infinite" }}
        aria-hidden
      />
      <div className="relative z-10">
        <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]" style={{ color: "rgb(148, 163, 184)" }}>
          Current Portfolio Value
        </p>
        <div className="mt-2 flex flex-wrap items-baseline gap-2 sm:gap-4">
          <div
            className="relative inline-flex cursor-help items-baseline"
            onMouseEnter={() => setTooltip(true)}
            onMouseLeave={() => setTooltip(false)}
          >
            <motion.p
              initial={{ opacity: 0.95, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.3 }}
              className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl drop-shadow-sm"
              style={{ textShadow: "0 0 20px rgba(0,0,0,0.5), 0 1px 2px rgba(0,0,0,0.3)" }}
            >
              <CountUp
                value={portfolioValue}
                prefix="₹"
                duration={1600}
                delay={150}
                inView={false}
              />
            </motion.p>
            {tooltip && (
              <div className="absolute left-0 top-full z-10 mt-2 flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/30 bg-[var(--background)]/95 px-3 py-2 shadow-xl backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                <span className="whitespace-nowrap text-xs font-medium text-white">
                  {funLine}
                </span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-1.5 text-[var(--accent)]" style={{ color: "#22d3ee" }}>
            <TrendingUp className="h-5 w-5" />
            <CountUp
              value={portfolioChangePercent}
              prefix="+"
              suffix="%"
              decimals={1}
              duration={500}
              delay={250}
              className="text-sm font-semibold"
              inView={false}
            />
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0.9 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.3 }}
          className="mt-4 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-2 sm:px-4"
          style={{ color: "#22d3ee" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          <span className="text-xs font-medium sm:text-sm" style={{ color: "#22d3ee" }}>
            Vibe Check: Son, you&apos;re actually winning today.
          </span>
        </motion.div>
      </div>
    </motion.section>
  );
}
