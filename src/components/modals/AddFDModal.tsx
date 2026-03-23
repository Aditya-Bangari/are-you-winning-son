"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useDashboardStore } from "@/store/dashboard-store";
import { useNetWorthStore } from "@/store/networth-store";

interface AddFDModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddFDModal({ isOpen, onClose }: AddFDModalProps) {
  const [amount, setAmount] = useState("");
  const [bank, setBank] = useState("");
  const [tenure, setTenure] = useState("");
  const addFD = useDashboardStore((s) => s.addFD);
  const addAsset = useNetWorthStore((s) => s.addAsset);
  const recalculateFromAssets = useNetWorthStore((s) => s.recalculateFromAssets);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    const ten = parseInt(tenure, 10);
    if (amt > 0 && bank.trim() && ten > 0) {
      addFD({ amount: amt, bank: bank.trim(), tenure: ten });
      addAsset({
        name: `FD ${bank.trim()} (${ten}m)`,
        category: "FD",
        purchaseValue: amt,
        marketValue: amt,
      });
      recalculateFromAssets();
      setAmount("");
      setBank("");
      setTenure("");
      onClose();
    }
  };

  const handleClose = () => {
    setAmount("");
    setBank("");
    setTenure("");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Add New FD">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm text-[var(--muted)]">
            Amount (₹)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="e.g. 100000"
            min={1}
            required
            className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-[var(--muted)]">
            Bank
          </label>
          <input
            type="text"
            value={bank}
            onChange={(e) => setBank(e.target.value)}
            placeholder="e.g. HDFC, SBI"
            required
            className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-[var(--muted)]">
            Tenure (months)
          </label>
          <input
            type="number"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
            placeholder="e.g. 12"
            min={1}
            required
            className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
          />
        </div>
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={handleClose}
            className="flex-1 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-medium text-[var(--muted)] hover:bg-white/5"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-black hover:bg-[var(--accent-hover)]"
          >
            Add FD
          </button>
        </div>
      </form>
    </Modal>
  );
}
