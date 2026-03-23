import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface IncomeSource {
  id: string;
  name: string;
  sub: string;
  amount: number;
}

export interface FixedLiability {
  id: string;
  label: string;
  amount: number;
  paid: boolean;
}

export interface ChaosSpend {
  id: string;
  category: string;
  amount: number;
}

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

export function getMonthKey(month: string, year: number): string {
  const idx = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  const m = idx >= 0 ? idx + 1 : 6;
  return `${year}-${String(m).padStart(2, "0")}`;
}

interface MonthData {
  incomeSources: IncomeSource[];
  fixedLiabilities: FixedLiability[];
  chaosSpending: ChaosSpend[];
  totalSavings: number;
  burnRatePerDay: number;
  projectedEndMonthCash: number;
}

interface BudgetingState {
  month: string;
  year: number;
  incomeSources: IncomeSource[];
  fixedLiabilities: FixedLiability[];
  chaosSpending: ChaosSpend[];
  totalSavings: number;
  burnRatePerDay: number;
  projectedEndMonthCash: number;
  dataByMonth: Record<string, MonthData>;

  setMonthYear: (month: string, year: number) => void;

  addIncomeSource: (source: Omit<IncomeSource, "id">) => void;
  updateIncomeSource: (id: string, updates: Partial<Omit<IncomeSource, "id">>) => void;
  removeIncomeSource: (id: string) => void;

  addLiability: (liability: Omit<FixedLiability, "id">) => void;
  updateLiability: (id: string, updates: Partial<Omit<FixedLiability, "id">>) => void;
  toggleLiabilityPaid: (id: string) => void;
  removeLiability: (id: string) => void;

  addChaosSpend: (spend: Omit<ChaosSpend, "id">) => void;
  removeChaosSpend: (id: string) => void;
  clearChaosSpending: () => void;

  setTotalSavings: (value: number) => void;
  setBurnRate: (rate: number) => void;
  setProjectedCash: (value: number) => void;
  recalculateFromData: () => void;
}

const defaultIncome: IncomeSource[] = [
  { id: "1", name: "IT Overlords", sub: "Primary Salary", amount: 150000 },
  { id: "2", name: "Freelance", sub: "Design Projects", amount: 25000 },
];

const defaultLiabilities: FixedLiability[] = [
  { id: "1", label: "BHK Rent", amount: 28000, paid: true },
  { id: "2", label: "Gym", amount: 3500, paid: true },
  { id: "3", label: "Electricity", amount: 2200, paid: false },
];

function sum(arr: { amount: number }[]): number {
  return arr.reduce((a, b) => a + b.amount, 0);
}

const emptyMonthData: MonthData = {
  incomeSources: [],
  fixedLiabilities: [],
  chaosSpending: [],
  totalSavings: 0,
  burnRatePerDay: 0,
  projectedEndMonthCash: 0,
};

const defaultMonthData: MonthData = {
  incomeSources: defaultIncome,
  fixedLiabilities: defaultLiabilities,
  chaosSpending: [],
  totalSavings: 42069,
  burnRatePerDay: 4200,
  projectedEndMonthCash: 44000,
};

export const useBudgetingStore = create<BudgetingState>()(
  persist(
    (set, get) => ({
      month: "June",
      year: 2024,
      incomeSources: defaultIncome,
      fixedLiabilities: defaultLiabilities,
      chaosSpending: [],
      totalSavings: 42069,
      burnRatePerDay: 4200,
      projectedEndMonthCash: 44000,
      dataByMonth: {},

      setMonthYear: (month, year) => {
        const s = get();
        const prevKey = getMonthKey(s.month, s.year);
        const newKey = getMonthKey(month, year);
        const prevData: MonthData = {
          incomeSources: s.incomeSources,
          fixedLiabilities: s.fixedLiabilities,
          chaosSpending: s.chaosSpending,
          totalSavings: s.totalSavings,
          burnRatePerDay: s.burnRatePerDay,
          projectedEndMonthCash: s.projectedEndMonthCash,
        };
        const nextData =
          s.dataByMonth[newKey] ??
          (newKey === getMonthKey("June", 2024) ? defaultMonthData : emptyMonthData);
        set({
          month,
          year,
          dataByMonth: {
            ...s.dataByMonth,
            [prevKey]: prevData,
          },
          incomeSources: nextData.incomeSources,
          fixedLiabilities: nextData.fixedLiabilities,
          chaosSpending: nextData.chaosSpending,
          totalSavings: nextData.totalSavings,
          burnRatePerDay: nextData.burnRatePerDay,
          projectedEndMonthCash: nextData.projectedEndMonthCash,
        });
      },

      addIncomeSource: (source) =>
        set((s) => ({
          incomeSources: [
            ...s.incomeSources,
            { ...source, id: crypto.randomUUID() },
          ],
        })),

      updateIncomeSource: (id, updates) =>
        set((s) => ({
          incomeSources: s.incomeSources.map((x) =>
            x.id === id ? { ...x, ...updates } : x
          ),
        })),

      removeIncomeSource: (id) =>
        set((s) => ({
          incomeSources: s.incomeSources.filter((x) => x.id !== id),
        })),

      addLiability: (liability) =>
        set((s) => ({
          fixedLiabilities: [
            ...s.fixedLiabilities,
            { ...liability, id: crypto.randomUUID(), paid: false },
          ],
        })),

      updateLiability: (id, updates) =>
        set((s) => ({
          fixedLiabilities: s.fixedLiabilities.map((x) =>
            x.id === id ? { ...x, ...updates } : x
          ),
        })),

      toggleLiabilityPaid: (id) =>
        set((s) => ({
          fixedLiabilities: s.fixedLiabilities.map((x) =>
            x.id === id ? { ...x, paid: !x.paid } : x
          ),
        })),

      removeLiability: (id) =>
        set((s) => ({
          fixedLiabilities: s.fixedLiabilities.filter((x) => x.id !== id),
        })),

      addChaosSpend: (spend) =>
        set((s) => ({
          chaosSpending: [
            ...s.chaosSpending,
            { ...spend, id: crypto.randomUUID() },
          ],
        })),

      removeChaosSpend: (id) =>
        set((s) => ({
          chaosSpending: s.chaosSpending.filter((x) => x.id !== id),
        })),

      clearChaosSpending: () => set({ chaosSpending: [] }),

      setTotalSavings: (totalSavings) => set({ totalSavings }),
      setBurnRate: (burnRatePerDay) => set({ burnRatePerDay }),
      setProjectedCash: (projectedEndMonthCash) => set({ projectedEndMonthCash }),

      recalculateFromData: () => {
        const s = get();
        const totalIncome = sum(s.incomeSources);
        const totalLiabilities = sum(s.fixedLiabilities);
        const totalChaos = sum(s.chaosSpending);
        const totalSavings = totalIncome - totalLiabilities - totalChaos;
        set({
          totalSavings: Math.max(0, totalSavings),
          projectedEndMonthCash: Math.max(0, totalSavings),
        });
      },
    }),
    { name: "budgeting-storage" }
  )
);
