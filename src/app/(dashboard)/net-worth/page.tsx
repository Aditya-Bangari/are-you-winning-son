"use client";

import { useState, useMemo } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Modal } from "@/components/ui/Modal";
import { Home, Trash2, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { useNetWorthStore } from "@/store/networth-store";
import { useBudgetingStore } from "@/store/budgeting-store";
import { useInvestmentsStore } from "@/store/investments-store";
import { useDashboardStore } from "@/store/dashboard-store";
import type { AssetCategory } from "@/store/networth-store";
import { CountUp } from "@/components/ui/CountUp";
import { jsPDF } from "jspdf";

function formatCr(n: number) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(1)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)} L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`;
  return `₹${n.toLocaleString("en-IN")}`;
}

function formatIndian(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

export default function NetWorthPage() {
  const [showAddAsset, setShowAddAsset] = useState(false);
  const [addName, setAddName] = useState("");
  const [addCategory, setAddCategory] = useState<AssetCategory>("STOCKS");
  const [addPurchase, setAddPurchase] = useState("");
  const [addMarket, setAddMarket] = useState("");

  const {
    consolidatedValue: assetsValue,
    changePercent,
    liquidAssets: assetsLiquid,
    lockedRealEstate,
    goldReserves,
    assets,
    goals,
    addAsset,
    removeAsset,
    recalculateFromAssets,
    getCategoryColor,
  } = useNetWorthStore();

  const totalSavings = useBudgetingStore((s) => s.totalSavings);
  const portfolioDelta = useInvestmentsStore((s) => s.portfolioDelta);
  const fds = useDashboardStore((s) => s.fds);

  const fdAmountNotInAssets = useMemo(() => {
    const fdAssetsTotal = assets
      .filter((a) => a.category === "FD")
      .reduce((sum, a) => sum + a.marketValue, 0);
    const dashboardFdTotal = fds.reduce((sum, fd) => sum + fd.amount, 0);
    return Math.max(0, dashboardFdTotal - fdAssetsTotal);
  }, [assets, fds]);

  const cashBuffer = totalSavings;
  const consolidatedValue = assetsValue + cashBuffer + fdAmountNotInAssets;
  const liquidAssets = assetsLiquid + cashBuffer;

  const allocationData = useMemo(() => {
    const base = assets.reduce(
    (acc, a) => {
      const cat = a.category.replace(" ", "");
      const existing = acc.find((x) => x.name === cat);
      if (existing) existing.value += a.marketValue;
      else
        acc.push({
          name: cat,
          value: a.marketValue,
          color:
            a.category === "REAL ESTATE"
              ? "#a855f7"
              : a.category === "STOCKS"
                ? "#22d3ee"
                : a.category === "FD"
                  ? "#67e8f9"
                  : a.category === "GOLD"
                    ? "#fbbf24"
                    : "#ec4899",
        });
      return acc;
    },
    [] as { name: string; value: number; color: string }[]
  );
    if (cashBuffer > 0) {
      base.push({ name: "Cash", value: cashBuffer, color: "#4ade80" });
    }
    return base;
  }, [assets, cashBuffer]);

  const handleAddAsset = (e: React.FormEvent) => {
    e.preventDefault();
    const purchase = parseFloat(addPurchase);
    const market = parseFloat(addMarket) || purchase;
    if (addName.trim() && purchase > 0) {
      addAsset({
        name: addName.trim(),
        category: addCategory,
        purchaseValue: purchase,
        marketValue: market,
      });
      setAddName("");
      setAddCategory("STOCKS");
      setAddPurchase("");
      setAddMarket("");
      setShowAddAsset(false);
      recalculateFromAssets();
    }
  };

  const handleRemoveAsset = (id: string) => {
    removeAsset(id);
    recalculateFromAssets();
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("War Chest — Net Worth Ledger", 14, 20);
    doc.setFontSize(10);
    doc.text(`Generated ${new Date().toLocaleDateString()}`, 14, 28);
    doc.text(`Total: ${formatIndian(consolidatedValue)} (Assets + Cash from Budgeting)`, 14, 35);
    let y = 45;
    doc.setFontSize(12);
    doc.text("Asset", 14, y);
    doc.text("Category", 60, y);
    doc.text("Purchase", 100, y);
    doc.text("Market", 140, y);
    doc.text("ROI", 180, y);
    y += 8;
    doc.setFontSize(10);
    assets.forEach((a) => {
      const roi =
        a.purchaseValue > 0
          ? (((a.marketValue - a.purchaseValue) / a.purchaseValue) * 100).toFixed(1)
          : "0";
      doc.text(a.name.slice(0, 20), 14, y);
      doc.text(a.category, 60, y);
      doc.text(formatIndian(a.purchaseValue), 100, y);
      doc.text(formatIndian(a.marketValue), 140, y);
      doc.text(`+${roi}%`, 180, y);
      y += 7;
    });
    doc.save("net-worth-war-chest.pdf");
  };

  return (
    <>
      <PageHeader
        title="Are You Winning, Son?"
        subtitle="Net Worth — The Master Plan"
      />
      <div className="space-y-6 p-4 sm:p-6 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <GlassCard spotlight delay={0.1} className="overflow-hidden p-5 sm:p-6 lg:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
              The Master Plan
            </p>
            <h3 className="mt-2 text-base font-medium text-[var(--muted)]">
              Current Consolidated Empire
            </h3>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Assets + Cash from Budgeting
            </p>
            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                <CountUp value={consolidatedValue} prefix="₹" inView={false} />
              </p>
              <span className="flex items-center gap-1 rounded-full border border-[var(--green)]/30 bg-[var(--green)]/15 px-2.5 py-0.5 text-sm font-semibold text-[var(--green)]">
                <TrendingUp className="h-3.5 w-3.5" />
                {changePercent}%
              </span>
              {portfolioDelta !== 0 && (
                <span className="flex items-center gap-1 text-xs text-[var(--muted)]">
                  {portfolioDelta > 0 ? "+" : ""}
                  {formatIndian(portfolioDelta)} vs last month
                </span>
              )}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl glass-card-cyan p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Liquid Assets
                </p>
                <p className="mt-2 font-bold text-white">{formatCr(liquidAssets)}</p>
                <p className="mt-0.5 text-[10px] text-[var(--muted)]">incl. cash buffer</p>
              </div>
              <div className="rounded-xl glass-subtle p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Cash Buffer
                </p>
                <p className="mt-2 font-bold text-white">{formatCr(cashBuffer)}</p>
                <p className="mt-0.5 text-[10px] text-[var(--muted)]">from Budgeting</p>
              </div>
              <div className="rounded-xl glass-card-purple p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--purple)]">
                  Locked (Real Estate)
                </p>
                <p className="mt-2 font-bold text-white">{formatCr(lockedRealEstate)}</p>
              </div>
              <div className="rounded-xl glass-card-amber p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-400/90">
                  Gold Reserves
                </p>
                <p className="mt-2 font-bold text-white">{formatCr(goldReserves)}</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard delay={0.15} className="p-5 sm:p-6 lg:p-8">
            <h3 className="text-sm font-medium uppercase tracking-wider text-[var(--muted)]">
              Asset Allocation
            </h3>
            <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
              <div className="h-40 w-full shrink-0 sm:h-48 sm:flex-1">
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie
                      data={allocationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {allocationData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "rgba(11, 14, 20, 0.95)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: "8px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-col gap-2 text-sm">
                <span className="font-bold text-[var(--accent)]">
                  {assets.length > 0 ? "DEPLOYED" : "NO ASSETS"}
                </span>
                {allocationData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-[var(--muted)]">
                      {item.name} (
                      {consolidatedValue > 0
                        ? Math.round((item.value / consolidatedValue) * 100)
                        : 0}
                      %)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        {goals.length > 0 && (
          <div className="grid gap-6 lg:grid-cols-2">
            {goals.map((goal, i) => {
              const pct = goal.target > 0 ? (goal.current / goal.target) * 100 : 0;
              return (
                <GlassCard key={goal.id} delay={0.2 + i * 0.05}>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-white">{goal.title}</h3>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {Math.round(pct)}% Achieved
                    </p>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(pct, 100)}%` }}
                        transition={{ duration: 1 }}
                        className="h-full rounded-full bg-[var(--accent)]"
                      />
                    </div>
                    <div className="mt-3 flex justify-between text-sm">
                      <span className="text-white">{formatCr(goal.current)}</span>
                      <span className="text-[var(--muted)]">Target: {formatCr(goal.target)}</span>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        )}

        <GlassCard delay={0.3}>
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">THE WAR CHEST</h3>
              <p className="text-sm text-[var(--muted)]">
                Your consolidated asset ledger
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleExportPDF}
                className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--muted)] hover:bg-white/5 hover:text-white"
              >
                Export to PDF
              </button>
              <button
                onClick={() => setShowAddAsset(true)}
                className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-black hover:bg-[var(--accent-hover)]"
              >
                + Add Asset
              </button>
            </div>
          </div>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-[var(--border)] text-left text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                  <th className="px-6 py-4">ASSET NAME</th>
                  <th className="px-6 py-4">CATEGORY</th>
                  <th className="px-6 py-4">PURCHASE VALUE</th>
                  <th className="px-6 py-4">MARKET VALUE</th>
                  <th className="px-6 py-4">ROI</th>
                  <th className="px-6 py-4">ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {assets.map((row) => {
                  const roi =
                    row.purchaseValue > 0
                      ? (((row.marketValue - row.purchaseValue) / row.purchaseValue) * 100).toFixed(
                          1
                        )
                      : "0";
                  return (
                    <tr
                      key={row.id}
                      className="border-b border-[var(--border)] transition-colors hover:bg-white/5"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                            <Home className="h-4 w-4 text-[var(--muted)]" />
                          </div>
                          <span className="font-medium text-white">{row.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`rounded-lg px-2 py-1 text-xs font-semibold ${getCategoryColor(row.category)}`}
                        >
                          {row.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-white">{formatIndian(row.purchaseValue)}</td>
                      <td className="px-6 py-4 text-white">{formatIndian(row.marketValue)}</td>
                      <td className="px-6 py-4 font-semibold text-[var(--green)]">+{roi}%</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleRemoveAsset(row.id)}
                          className="rounded p-2 text-[var(--muted)] hover:bg-red-500/20 hover:text-red-400"
                          title="Remove asset"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="border-t border-[var(--border)] px-6 py-4 text-xs text-[var(--muted)]">
            Past performance is not indicative of future returns. This is not
            financial advice. You do you, son.
          </p>
        </GlassCard>
      </div>

      <Modal
        isOpen={showAddAsset}
        onClose={() => setShowAddAsset(false)}
        title="Add Asset"
      >
        <form onSubmit={handleAddAsset} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">Asset Name</label>
            <input
              type="text"
              value={addName}
              onChange={(e) => setAddName(e.target.value)}
              placeholder="e.g. Hiranandani Flat"
              required
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">Category</label>
            <select
              value={addCategory}
              onChange={(e) => setAddCategory(e.target.value as AssetCategory)}
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white focus:border-[var(--accent)] focus:outline-none"
            >
              <option value="REAL ESTATE">REAL ESTATE</option>
              <option value="STOCKS">STOCKS</option>
              <option value="FD">FD</option>
              <option value="GOLD">GOLD</option>
              <option value="MUTUAL FUND">MUTUAL FUND</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Purchase Value (₹)
            </label>
            <input
              type="number"
              value={addPurchase}
              onChange={(e) => setAddPurchase(e.target.value)}
              placeholder="e.g. 2100000"
              min={1}
              required
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Market Value (₹) — optional, defaults to purchase
            </label>
            <input
              type="number"
              value={addMarket}
              onChange={(e) => setAddMarket(e.target.value)}
              placeholder="e.g. 2500000"
              min={0}
              className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--accent)] py-3 font-semibold text-black"
          >
            Add Asset
          </button>
        </form>
      </Modal>
    </>
  );
}
