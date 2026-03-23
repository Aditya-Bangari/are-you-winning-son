"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useBudgetingStore, MONTHS } from "@/store/budgeting-store";
import { motion, AnimatePresence } from "framer-motion";

const MONTH_ABBREV = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function MonthSelector() {
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(() => new Date().getFullYear());
  const { month, year, setMonthYear } = useBudgetingStore();
  const popoverRef = useRef<HTMLDivElement>(null);

  const currentYear = new Date().getFullYear();
  const monthIndex = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  const safeIndex = monthIndex >= 0 ? monthIndex : new Date().getMonth();
  const displayMonth = MONTH_ABBREV[safeIndex];
  const isCurrentMonth =
    year === currentYear && safeIndex === new Date().getMonth();

  useEffect(() => {
    if (open) setViewYear(year);
  }, [open, year]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const selectMonth = (m: string, y: number) => {
    const idx = MONTH_ABBREV.indexOf(m);
    if (idx >= 0) {
      setMonthYear(MONTHS[idx], y);
      setOpen(false);
    }
  };

  return (
    <div className="relative" ref={popoverRef}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded-lg border border-[var(--card-border)] bg-white/5 px-3 py-2 text-sm text-white transition-colors hover:border-[var(--accent)]/30 hover:bg-white/8"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className="font-medium tabular-nums">
          {displayMonth} {year}
        </span>
        {isCurrentMonth && (
          <span className="rounded bg-[var(--accent)]/20 px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
            Now
          </span>
        )}
        <ChevronDown
          className={`h-4 w-4 text-[var(--muted)] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-full z-[200] mt-2 w-52 origin-top-left rounded-xl border border-[var(--card-border)] p-3 shadow-2xl"
            style={{ background: "rgb(11, 14, 20)" }}
          >
            <div className="mb-3 flex items-center justify-between">
              <button
                onClick={() => setViewYear((y) => y - 1)}
                aria-label="Previous year"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-white/10 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-sm font-semibold text-white tabular-nums">
                {viewYear}
              </span>
              <button
                onClick={() => setViewYear((y) => y + 1)}
                aria-label="Next year"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-white/10 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-1">
              {MONTH_ABBREV.map((m, i) => {
                const isSelected = MONTHS[i] === month && viewYear === year;
                const isCurrent =
                  viewYear === currentYear && i === new Date().getMonth();
                return (
                  <button
                    key={m}
                    onClick={() => selectMonth(m, viewYear)}
                    className={`rounded-lg py-2 text-center text-xs font-medium transition-colors ${
                      isSelected
                        ? "bg-[var(--accent)]/25 text-[var(--accent)]"
                        : isCurrent
                          ? "text-white hover:bg-white/10"
                          : "text-[var(--muted)] hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
