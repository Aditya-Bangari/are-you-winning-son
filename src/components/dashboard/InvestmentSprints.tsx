"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CountUp } from "@/components/ui/CountUp";
import { useDashboardStore } from "@/store/dashboard-store";

function ProgressBar({ percent }: { percent: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <div
      ref={ref}
      className="h-2 overflow-hidden rounded-full bg-white/10"
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: inView ? `${percent}%` : 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-full rounded-full bg-[var(--accent)]"
      />
    </div>
  );
}

export function InvestmentSprints() {
  const investmentSprints = useDashboardStore((s) => s.investmentSprints);

  return (
    <motion.section
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="rounded-2xl glass p-4 sm:p-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">
          Investment Sprints
        </h3>
        <span className="text-sm text-[var(--muted)]">March 2024</span>
      </div>
      <div className="mt-6 space-y-6">
        {investmentSprints.map((sprint, i) => (
          <motion.div
            key={sprint.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">{sprint.title}</p>
                <p className="text-sm text-[var(--muted)]">{sprint.subtext}</p>
              </div>
              <span className="text-lg font-bold text-[var(--accent)]">
                <CountUp
                  value={sprint.percent}
                  suffix="%"
                  duration={450}
                  delay={350 + i * 100}
                />
              </span>
            </div>
            <div className="mt-3">
              <ProgressBar percent={sprint.percent} />
            </div>
            <div className="mt-2 flex justify-between text-xs text-[var(--muted)]">
              <span>
                <CountUp
                  value={sprint.invested}
                  prefix="₹"
                  duration={500}
                  delay={450 + i * 100}
                />{" "}
                INVESTED
              </span>
              <span>
                GOAL:{" "}
                <CountUp
                  value={sprint.goal}
                  prefix="₹"
                  duration={500}
                  delay={500 + i * 100}
                />
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
