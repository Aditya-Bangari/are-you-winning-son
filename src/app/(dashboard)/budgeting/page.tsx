"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { MonthSelector } from "@/components/budgeting/MonthSelector";
import { GlassCard } from "@/components/ui/GlassCard";
import { Modal } from "@/components/ui/Modal";
import {
  PiggyBank,
  TrendingUp,
  AlertCircle,
  Zap,
  Sparkles,
  CheckCircle2,
  Info,
} from "lucide-react";
import { motion } from "framer-motion";
import { useBudgetingStore } from "@/store/budgeting-store";
import { CountUp } from "@/components/ui/CountUp";

function formatCurrency(n: number) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)} L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`;
  return `₹${n.toLocaleString("en-IN")}`;
}

export default function BudgetingPage() {
  const [showAddSource, setShowAddSource] = useState(false);
  const [showReviewDamages, setShowReviewDamages] = useState(false);
  const [addSourceName, setAddSourceName] = useState("");
  const [addSourceSub, setAddSourceSub] = useState("");
  const [addSourceAmount, setAddSourceAmount] = useState("");
  const [addLiabilityLabel, setAddLiabilityLabel] = useState("");
  const [addLiabilityAmount, setAddLiabilityAmount] = useState("");
  const [showAddLiability, setShowAddLiability] = useState(false);
  const [editSourceId, setEditSourceId] = useState<string | null>(null);
  const [editLiabilityId, setEditLiabilityId] = useState<string | null>(null);

  const {
    month,
    year,
    incomeSources,
    fixedLiabilities,
    totalSavings,
    burnRatePerDay,
    projectedEndMonthCash,
    addIncomeSource,
    updateIncomeSource,
    toggleLiabilityPaid,
    addLiability,
    updateLiability,
    recalculateFromData,
  } = useBudgetingStore();

  const totalIncome = incomeSources.reduce((a, b) => a + b.amount, 0);
  const totalLiabilities = fixedLiabilities.reduce((a, b) => a + b.amount, 0);
  const chaosSpending = totalIncome - totalLiabilities - totalSavings;
  const chaosPercent = totalIncome > 0 ? Math.min(100, (chaosSpending / (totalIncome * 0.3)) * 100) : 0;

  const handleAddSource = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(addSourceAmount);
    if (addSourceName.trim() && amt > 0) {
      addIncomeSource({
        name: addSourceName.trim(),
        sub: addSourceSub.trim() || "Income",
        amount: amt,
      });
      setAddSourceName("");
      setAddSourceSub("");
      setAddSourceAmount("");
      setShowAddSource(false);
      recalculateFromData();
    }
  };

  const handleAddLiability = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(addLiabilityAmount);
    if (addLiabilityLabel.trim() && amt > 0) {
      addLiability({
        label: addLiabilityLabel.trim(),
        amount: amt,
        paid: false,
      });
      setAddLiabilityLabel("");
      setAddLiabilityAmount("");
      setShowAddLiability(false);
      recalculateFromData();
    }
  };

  const handleEditSource = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(addSourceAmount);
    if (editSourceId && addSourceName.trim() && amt > 0) {
      updateIncomeSource(editSourceId, {
        name: addSourceName.trim(),
        sub: addSourceSub.trim() || "Income",
        amount: amt,
      });
      setEditSourceId(null);
      setAddSourceName("");
      setAddSourceSub("");
      setAddSourceAmount("");
      recalculateFromData();
    }
  };

  const handleEditLiability = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(addLiabilityAmount);
    if (editLiabilityId && addLiabilityLabel.trim() && amt > 0) {
      updateLiability(editLiabilityId, {
        label: addLiabilityLabel.trim(),
        amount: amt,
      });
      setEditLiabilityId(null);
      setAddLiabilityLabel("");
      setAddLiabilityAmount("");
      recalculateFromData();
    }
  };

  const openEditSource = (src: { id: string; name: string; sub: string; amount: number }) => {
    setEditSourceId(src.id);
    setAddSourceName(src.name);
    setAddSourceSub(src.sub);
    setAddSourceAmount(String(src.amount));
  };

  const openEditLiability = (item: { id: string; label: string; amount: number }) => {
    setEditLiabilityId(item.id);
    setAddLiabilityLabel(item.label);
    setAddLiabilityAmount(String(item.amount));
  };

  return (
    <>
      <PageHeader
        title="Monthly Ledger"
        subtitle={`Tracking your capital flow for ${month} ${year}`}
        topContent={<MonthSelector />}
        rightContent={
          <GlassCard spotlight delay={0.1} className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/20">
                <PiggyBank className="h-5 w-5 text-[var(--accent)]" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                  Total Savings
                </p>
                <p className="text-xl font-bold text-white">
                  <CountUp value={totalSavings} prefix="₹" duration={800} inView={false} />
                </p>
              </div>
            </div>
          </GlassCard>
        }
      />
      <div className="space-y-6 p-4 sm:p-6 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard delay={0.15}>
            <div className="flex items-center gap-2 p-4 sm:p-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/20">
                <TrendingUp className="h-4 w-4 text-cyan-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Income Sources</h3>
            </div>
            <ul className="border-t border-[var(--border)] px-4 py-4 sm:px-6">
              {incomeSources.map((src) => (
                <li key={src.id}>
                  <button
                    onClick={() => openEditSource(src)}
                    className="flex w-full items-center justify-between py-3 text-left transition-colors hover:bg-white/5 -mx-2 px-2 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-white">{src.name}</p>
                      <p className="text-sm text-[var(--muted)]">{src.sub}</p>
                    </div>
                    <span className="font-semibold text-white">
                      {formatCurrency(src.amount)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <button
              onClick={() => {
                setAddSourceName("");
                setAddSourceSub("");
                setAddSourceAmount("");
                setShowAddSource(true);
              }}
              className="mx-4 mb-6 flex w-[calc(100%-2rem)] items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[var(--border)] py-3 text-sm text-[var(--muted)] hover:border-[var(--accent)]/50 hover:text-[var(--accent)] sm:mx-6 sm:w-[calc(100%-3rem)]"
            >
              + Add Source
            </button>
          </GlassCard>

          <GlassCard delay={0.2}>
            <div className="flex items-center gap-2 p-4 sm:p-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/20">
                <AlertCircle className="h-4 w-4 text-red-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                Fixed Liabilities
              </h3>
            </div>
            <ul className="border-t border-[var(--border)] px-4 py-4 sm:px-6">
              {fixedLiabilities.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <button
                    onClick={() => toggleLiabilityPaid(item.id)}
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-[var(--accent)]"
                    aria-label={item.paid ? "Mark unpaid" : "Mark paid"}
                  >
                    {item.paid && (
                      <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />
                    )}
                  </button>
                  <button
                    onClick={() => openEditLiability(item)}
                    className="flex flex-1 items-center justify-between gap-3 py-1 text-left transition-colors hover:bg-white/5 -mx-2 px-2 rounded-lg min-w-0"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-white truncate">{item.label}</p>
                      <p className="text-sm text-[var(--muted)]">
                        {formatCurrency(item.amount)}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-xs ${
                        item.paid ? "text-[var(--green)]" : "text-[var(--muted)]"
                      }`}
                    >
                      {item.paid ? "Paid" : "Pending"}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <button
              onClick={() => {
                setAddLiabilityLabel("");
                setAddLiabilityAmount("");
                setShowAddLiability(true);
              }}
              className="mx-4 mb-6 flex w-[calc(100%-2rem)] items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[var(--border)] py-3 text-sm text-[var(--muted)] hover:border-red-500/50 hover:text-red-400 sm:mx-6 sm:w-[calc(100%-3rem)]"
            >
              + Add Liability
            </button>
          </GlassCard>

          <GlassCard delay={0.25} className="spotlight spotlight-glow">
            <div className="flex items-center gap-2 p-4 sm:p-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--purple)]/20">
                <Zap className="h-4 w-4 text-[var(--purple)]" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                Chaos Spending
              </h3>
            </div>
            <div className="border-t border-[var(--border)] px-4 py-6 sm:px-6">
              <p className="text-3xl font-bold text-white">
                <CountUp
                  value={Math.max(0, chaosSpending)}
                  prefix="₹"
                  duration={600}
                  inView={false}
                />
              </p>
              <div className="mt-3">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-[var(--muted)]">
                    {Math.round(chaosPercent)}% of flexible budget used
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(chaosPercent, 100)}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full bg-[var(--purple)]"
                  />
                </div>
              </div>
              <button
                onClick={() => setShowReviewDamages(true)}
                className="mt-4 w-full rounded-xl bg-[var(--purple)]/80 py-3 text-sm font-semibold text-white hover:bg-[var(--purple)]"
              >
                Review Damages
              </button>
            </div>
          </GlassCard>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div />
          <div />
          <GlassCard delay={0.3}>
            <div className="p-4 sm:p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                Burn Rate
              </p>
              <p className="mt-2 text-2xl font-bold text-white">
                <CountUp value={burnRatePerDay} prefix="₹" inView={false} />{" "}
                <span className="text-lg text-[var(--muted)]">/day</span>
              </p>
            </div>
          </GlassCard>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard delay={0.35} className="lg:col-span-2">
            <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <p className="text-[var(--muted)]">
                Based on current spending, you&apos;ll end the month with{" "}
                <span className="font-semibold text-white">
                  <CountUp value={projectedEndMonthCash} prefix="₹" inView={false} />
                </span>{" "}
                in liquid cash — not bad, son.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={recalculateFromData}
                  className="flex items-center gap-2 rounded-xl border border-[var(--accent)]/50 bg-[var(--accent)]/10 px-4 py-2.5 text-sm font-semibold text-[var(--accent)] hover:bg-[var(--accent)]/20"
                >
                  <TrendingUp className="h-4 w-4" />
                  SAVE
                </button>
                <button
                  onClick={recalculateFromData}
                  className="flex items-center gap-2 rounded-xl border border-[var(--purple)]/50 bg-[var(--purple)]/10 px-4 py-2.5 text-sm font-semibold text-[var(--purple)] hover:bg-[var(--purple)]/20"
                >
                  <Sparkles className="h-4 w-4" />
                  OPTIMIZE
                </button>
              </div>
            </div>
          </GlassCard>

          <GlassCard delay={0.4}>
            <h3 className="p-4 pb-0 text-lg font-semibold text-white sm:p-6">
              Quick Insights
            </h3>
            <ul className="space-y-4 p-4 sm:p-6">
              <li className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--green)]" />
                <p className="text-sm text-[var(--muted)]">
                  {fixedLiabilities.filter((l) => l.paid).length} of{" "}
                  {fixedLiabilities.length} liabilities paid
                </p>
              </li>
              <li className="flex gap-3">
                <Info className="h-5 w-5 shrink-0 text-[var(--accent)]" />
                <p className="text-sm text-[var(--muted)]">
                  Total income: {formatCurrency(totalIncome)} | Savings rate:{" "}
                  {totalIncome > 0
                    ? Math.round((totalSavings / totalIncome) * 100)
                    : 0}
                  %
                </p>
              </li>
            </ul>
          </GlassCard>
        </div>
      </div>

      <Modal
        isOpen={showAddSource}
        onClose={() => setShowAddSource(false)}
        title="Add Income Source"
      >
        <form onSubmit={handleAddSource} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Source Name
            </label>
            <input
              type="text"
              value={addSourceName}
              onChange={(e) => setAddSourceName(e.target.value)}
              placeholder="e.g. Side Hustle"
              required
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Description (optional)
            </label>
            <input
              type="text"
              value={addSourceSub}
              onChange={(e) => setAddSourceSub(e.target.value)}
              placeholder="e.g. Freelance projects"
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Amount (₹)
            </label>
            <input
              type="number"
              value={addSourceAmount}
              onChange={(e) => setAddSourceAmount(e.target.value)}
              placeholder="e.g. 25000"
              min={1}
              required
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--accent)] py-3 font-semibold text-black"
          >
            Add Source
          </button>
        </form>
      </Modal>

      <Modal
        isOpen={editSourceId !== null}
        onClose={() => {
          setEditSourceId(null);
          setAddSourceName("");
          setAddSourceSub("");
          setAddSourceAmount("");
        }}
        title="Edit Income Source"
      >
        <form onSubmit={handleEditSource} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Source Name
            </label>
            <input
              type="text"
              value={addSourceName}
              onChange={(e) => setAddSourceName(e.target.value)}
              placeholder="e.g. Side Hustle"
              required
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Description (optional)
            </label>
            <input
              type="text"
              value={addSourceSub}
              onChange={(e) => setAddSourceSub(e.target.value)}
              placeholder="e.g. Freelance projects"
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Amount (₹)
            </label>
            <input
              type="number"
              value={addSourceAmount}
              onChange={(e) => setAddSourceAmount(e.target.value)}
              placeholder="e.g. 25000"
              min={1}
              required
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--accent)] py-3 font-semibold text-black"
          >
            Save Changes
          </button>
        </form>
      </Modal>

      <Modal
        isOpen={showAddLiability}
        onClose={() => setShowAddLiability(false)}
        title="Add Fixed Liability"
      >
        <form onSubmit={handleAddLiability} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Label
            </label>
            <input
              type="text"
              value={addLiabilityLabel}
              onChange={(e) => setAddLiabilityLabel(e.target.value)}
              placeholder="e.g. Internet"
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
              value={addLiabilityAmount}
              onChange={(e) => setAddLiabilityAmount(e.target.value)}
              placeholder="e.g. 1500"
              min={1}
              required
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--accent)] py-3 font-semibold text-black"
          >
            Add Liability
          </button>
        </form>
      </Modal>

      <Modal
        isOpen={editLiabilityId !== null}
        onClose={() => {
          setEditLiabilityId(null);
          setAddLiabilityLabel("");
          setAddLiabilityAmount("");
        }}
        title="Edit Fixed Liability"
      >
        <form onSubmit={handleEditLiability} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Label
            </label>
            <input
              type="text"
              value={addLiabilityLabel}
              onChange={(e) => setAddLiabilityLabel(e.target.value)}
              placeholder="e.g. Internet"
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
              value={addLiabilityAmount}
              onChange={(e) => setAddLiabilityAmount(e.target.value)}
              placeholder="e.g. 1500"
              min={1}
              required
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--accent)] py-3 font-semibold text-black"
          >
            Save Changes
          </button>
        </form>
      </Modal>

      <Modal
        isOpen={showReviewDamages}
        onClose={() => setShowReviewDamages(false)}
        title="Review Damages"
      >
        <p className="text-[var(--muted)]">
          Your flexible spending breakdown. Chaos spending = Income − Liabilities
          − Savings.
        </p>
        <ul className="mt-4 space-y-3">
          <li className="flex justify-between rounded-lg bg-white/5 px-4 py-2">
            <span className="text-white">Total Income</span>
            <span className="text-[var(--muted)]">{formatCurrency(totalIncome)}</span>
          </li>
          <li className="flex justify-between rounded-lg bg-white/5 px-4 py-2">
            <span className="text-white">Fixed Liabilities</span>
            <span className="text-[var(--muted)]">−{formatCurrency(totalLiabilities)}</span>
          </li>
          <li className="flex justify-between rounded-lg bg-white/5 px-4 py-2">
            <span className="text-white">Chaos Spending</span>
            <span className="text-[var(--purple)]">{formatCurrency(Math.max(0, chaosSpending))}</span>
          </li>
          <li className="flex justify-between rounded-lg bg-white/5 px-4 py-2">
            <span className="text-white">Savings</span>
            <span className="text-[var(--green)]">{formatCurrency(totalSavings)}</span>
          </li>
        </ul>
        <button
          onClick={() => setShowReviewDamages(false)}
          className="mt-6 w-full rounded-xl bg-[var(--purple)] py-3 font-semibold text-white"
        >
          Done
        </button>
      </Modal>
    </>
  );
}
