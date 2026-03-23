import { create } from "zustand";
import { persist } from "zustand/middleware";

export type SinIcon = "Utensils" | "ShoppingBag" | "Car" | "CreditCard" | "Coffee";

export interface FinancialSin {
  id: string;
  icon: SinIcon;
  title: string;
  subtext: string;
  value: number;
  time: string;
}

export interface InvestmentSprint {
  id: string;
  title: string;
  subtext: string;
  percent: number;
  invested: number;
  goal: number;
}

export interface FD {
  id: string;
  amount: number;
  bank: string;
  tenure: number;
  createdAt: string;
}

interface DashboardState {
  portfolioValue: number;
  portfolioChangePercent: number;
  financialSins: FinancialSin[];
  investmentSprints: InvestmentSprint[];
  fds: FD[];

  addSin: (sin: Omit<FinancialSin, "id">) => void;
  removeSin: (id: string) => void;
  clearSins: () => void;

  addSprint: (sprint: Omit<InvestmentSprint, "id">) => void;
  updateSprint: (id: string, updates: Partial<InvestmentSprint>) => void;
  removeSprint: (id: string) => void;

  addFD: (fd: Omit<FD, "id" | "createdAt">) => void;
  removeFD: (id: string) => void;

  setPortfolioValue: (value: number) => void;
  setPortfolioChangePercent: (percent: number) => void;
}

const defaultSins: FinancialSin[] = [
  {
    id: "1",
    icon: "Utensils",
    title: "Midnight Zomato Binge",
    subtext: "₹42 Platform Fee (Criminal)",
    value: 1240,
    time: "Yesterday",
  },
  {
    id: "2",
    icon: "ShoppingBag",
    title: "Impulse Tech Upgrade",
    subtext: "Because shiny things exist",
    value: 14999,
    time: "4 days ago",
  },
  {
    id: "3",
    icon: "Car",
    title: "Surge Pricing Cab",
    subtext: "Should have taken the Metro",
    value: 650,
    time: "5 days ago",
  },
];

const defaultSprints: InvestmentSprint[] = [
  {
    id: "1",
    title: "Index SIP Sprint",
    subtext: "Consistent monthly discipline",
    percent: 75,
    invested: 37500,
    goal: 50000,
  },
  {
    id: "2",
    title: "Emergency FD Buffer",
    subtext: "Rainy day fund",
    percent: 40,
    invested: 80000,
    goal: 200000,
  },
];

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      portfolioValue: 8422500,
      portfolioChangePercent: 12.4,
      financialSins: defaultSins,
      investmentSprints: defaultSprints,
      fds: [],

      addSin: (sin) =>
        set((s) => ({
          financialSins: [
            ...s.financialSins,
            { ...sin, id: crypto.randomUUID() },
          ],
        })),

      removeSin: (id) =>
        set((s) => ({
          financialSins: s.financialSins.filter((x) => x.id !== id),
        })),

      clearSins: () => set({ financialSins: [] }),

      addSprint: (sprint) =>
        set((s) => ({
          investmentSprints: [
            ...s.investmentSprints,
            { ...sprint, id: crypto.randomUUID() },
          ],
        })),

      updateSprint: (id, updates) =>
        set((s) => ({
          investmentSprints: s.investmentSprints.map((x) =>
            x.id === id ? { ...x, ...updates } : x
          ),
        })),

      removeSprint: (id) =>
        set((s) => ({
          investmentSprints: s.investmentSprints.filter((x) => x.id !== id),
        })),

      addFD: (fd) =>
        set((s) => ({
          fds: [
            ...s.fds,
            {
              ...fd,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString(),
            },
          ],
        })),

      removeFD: (id) =>
        set((s) => ({ fds: s.fds.filter((x) => x.id !== id) })),

      setPortfolioValue: (portfolioValue) => set({ portfolioValue }),
      setPortfolioChangePercent: (portfolioChangePercent) =>
        set({ portfolioChangePercent }),
    }),
    { name: "dashboard-storage" }
  )
);
