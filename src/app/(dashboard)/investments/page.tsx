"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Modal } from "@/components/ui/Modal";
import {
  Target,
  Snowflake,
  ShoppingBag,
  Users,
  Rocket,
  PiggyBank,
  Plus,
  CheckCircle2,
  Circle,
  TrendingUp,
} from "lucide-react";
import { motion } from "framer-motion";
import { useInvestmentsStore } from "@/store/investments-store";

const goalIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Emergencies: Snowflake,
  "Big Expenses": ShoppingBag,
  Family: Users,
  Wealth: Rocket,
  Retirement: PiggyBank,
};

function formatCurrency(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

export default function InvestmentsPage() {
  const [showDefineGoal, setShowDefineGoal] = useState(false);
  const [defineTitle, setDefineTitle] = useState("");
  const [defineSub, setDefineSub] = useState("");
  const [addRowGoalId, setAddRowGoalId] = useState<string | null>(null);
  const [addRowName, setAddRowName] = useState("");
  const [addRowAmount, setAddRowAmount] = useState("");
  const [addRowTag, setAddRowTag] = useState("");

  const {
    goals,
    plannedExecution,
    actualRealized,
    portfolioDelta,
    addGoal,
    addRowToGoal,
    toggleRowDone,
    updateGoalRemarks,
  } = useInvestmentsStore();

  const velocityPercent =
    plannedExecution > 0 ? (actualRealized / plannedExecution) * 100 : 0;

  const handleDefineGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (defineTitle.trim()) {
      addGoal({
        title: defineTitle.trim(),
        sub: defineSub.trim() || "Strategic Allocation",
        rows: [],
        remarks: "",
      });
      setDefineTitle("");
      setDefineSub("");
      setShowDefineGoal(false);
    }
  };

  const handleAddRow = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(addRowAmount);
    if (addRowGoalId && addRowName.trim() && amt > 0) {
      addRowToGoal(addRowGoalId, {
        name: addRowName.trim(),
        amount: amt,
        tag: addRowTag.trim() || "Investment",
        done: false,
      });
      setAddRowName("");
      setAddRowAmount("");
      setAddRowTag("");
      setAddRowGoalId(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Investments Beta"
        subtitle="Check your SIPs, beta."
      />
      <div className="space-y-6 p-4 sm:p-6 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard spotlight delay={0.1} className="lg:col-span-2 p-4 sm:p-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Execution Velocity
                </h3>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Planned vs actual SIP execution
                </p>
                <div className="mt-4 flex gap-6">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                    <span className="text-sm text-[var(--muted)]">
                      Planned Execution
                    </span>
                    <span className="font-semibold text-white">
                      {formatCurrency(plannedExecution)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[var(--magenta)]" />
                    <span className="text-sm text-[var(--muted)]">
                      Actual Realized
                    </span>
                    <span className="font-semibold text-white">
                      {formatCurrency(actualRealized)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="h-24 w-24">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="8"
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#22d3ee"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={251}
                      initial={{ strokeDashoffset: 251 }}
                      animate={{ strokeDashoffset: 251 - 251 * (velocityPercent / 100) }}
                      transition={{ duration: 1.5 }}
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--accent)]">
                    {Math.round(velocityPercent)}%
                  </p>
                  <p className="text-xs text-[var(--muted)]">ACTIVE</p>
                </div>
              </div>
            </div>
            <div className="mt-6">
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-[var(--muted)]">
                  {Math.round(velocityPercent)}% GOAL REACHED
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(velocityPercent, 100)}%` }}
                  transition={{ duration: 1 }}
                  className="h-full rounded-full bg-[var(--accent)]"
                />
              </div>
            </div>
          </GlassCard>

          <GlassCard delay={0.15} className="p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
              PORTFOLIO DELTA
            </p>
            <p className="mt-2 text-3xl font-bold text-[var(--magenta)]">
              +{formatCurrency(portfolioDelta)}
            </p>
            <p className="mt-1 flex items-center gap-1 text-sm text-[var(--muted)]">
              <TrendingUp className="h-4 w-4" />
              Vs last month&apos;s SIP cycle
            </p>
          </GlassCard>
        </div>

        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-[var(--accent)]" />
          <h2 className="text-xl font-semibold text-white">
            Strategic Goal Buckets
          </h2>
        </div>

        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {goals.map((goal, i) => {
            const Icon = goalIcons[goal.title];
            return (
              <GlassCard key={goal.id} delay={0.2 + i * 0.05}>
                <div className="flex items-start justify-between p-4">
                  <div>
                    <h3 className="font-semibold text-white">{goal.title}</h3>
                    <p className="text-sm text-[var(--muted)]">{goal.sub}</p>
                  </div>
                  {Icon && (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/20">
                      <Icon className="h-5 w-5 text-[var(--accent)]" />
                    </div>
                  )}
                </div>
                <div className="space-y-2 border-t border-[var(--border)] p-4">
                  {goal.rows.map((row) => (
                    <div
                      key={row.id}
                      className="flex items-center justify-between gap-2 rounded-lg glass-subtle p-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-white">
                          {row.name}
                        </p>
                        <p className="text-sm text-[var(--muted)]">
                          {formatCurrency(row.amount)}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-md bg-[var(--accent)]/20 px-2 py-0.5 text-xs font-medium text-[var(--accent)]">
                        {row.tag}
                      </span>
                      <button
                        onClick={() => toggleRowDone(goal.id, row.id)}
                        className="shrink-0"
                      >
                        {row.done ? (
                          <CheckCircle2 className="h-5 w-5 text-[var(--accent)]" />
                        ) : (
                          <Circle className="h-5 w-5 text-[var(--muted)]" />
                        )}
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => setAddRowGoalId(goal.id)}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[var(--border)] py-3 text-sm text-[var(--muted)] hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
                  >
                    <Plus className="h-4 w-4" />
                    Add Custom Row
                  </button>
                </div>
                <div className="border-t border-[var(--border)] p-4">
                  <textarea
                    value={goal.remarks}
                    onChange={(e) => updateGoalRemarks(goal.id, e.target.value)}
                    placeholder="Add context..."
                    className="w-full rounded-lg glass-subtle border border-[var(--card-border)] px-3 py-2 text-sm text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                    rows={2}
                  />
                </div>
              </GlassCard>
            );
          })}

          <motion.button
            onClick={() => setShowDefineGoal(true)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex min-h-[280px] flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-[var(--border)] bg-transparent p-6 text-[var(--muted)] transition-colors hover:border-[var(--accent)]/50 hover:bg-[var(--accent)]/5 hover:text-[var(--accent)]"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-current">
              <Plus className="h-6 w-6" />
            </div>
            <div className="text-center">
              <p className="font-semibold">Define New Goal</p>
              <p className="text-xs uppercase tracking-wider">
                Strategic Allocation
              </p>
            </div>
          </motion.button>
        </div>
      </div>

      <Modal
        isOpen={showDefineGoal}
        onClose={() => setShowDefineGoal(false)}
        title="Define New Goal"
      >
        <form onSubmit={handleDefineGoal} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Goal Name
            </label>
            <input
              type="text"
              value={defineTitle}
              onChange={(e) => setDefineTitle(e.target.value)}
              placeholder="e.g. Dream Car"
              required
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Description
            </label>
            <input
              type="text"
              value={defineSub}
              onChange={(e) => setDefineSub(e.target.value)}
              placeholder="e.g. Down payment for SUV"
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--accent)] py-3 font-semibold text-black"
          >
            Create Goal
          </button>
        </form>
      </Modal>

      <Modal
        isOpen={addRowGoalId !== null}
        onClose={() => {
          setAddRowGoalId(null);
          setAddRowName("");
          setAddRowAmount("");
          setAddRowTag("");
        }}
        title="Add Custom Row"
      >
        <form onSubmit={handleAddRow} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Row Name
            </label>
            <input
              type="text"
              value={addRowName}
              onChange={(e) => setAddRowName(e.target.value)}
              placeholder="e.g. NIFTY 50 INDEX"
              required
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Amount (₹)
            </label>
            <input
              type="number"
              value={addRowAmount}
              onChange={(e) => setAddRowAmount(e.target.value)}
              placeholder="e.g. 320000"
              min={1}
              required
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Tag
            </label>
            <input
              type="text"
              value={addRowTag}
              onChange={(e) => setAddRowTag(e.target.value)}
              placeholder="e.g. ETF, Mutual Fund"
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--accent)] py-3 font-semibold text-black"
          >
            Add Row
          </button>
        </form>
      </Modal>
    </>
  );
}
