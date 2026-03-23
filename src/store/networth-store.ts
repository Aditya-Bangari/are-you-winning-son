import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AssetCategory =
  | "REAL ESTATE"
  | "STOCKS"
  | "FD"
  | "GOLD"
  | "MUTUAL FUND";

const CATEGORY_COLORS: Record<AssetCategory, string> = {
  "REAL ESTATE": "bg-[var(--purple)]/20 text-[var(--purple)]",
  STOCKS: "bg-[var(--accent)]/20 text-[var(--accent)]",
  FD: "bg-cyan-500/20 text-cyan-400",
  GOLD: "bg-amber-500/20 text-amber-400",
  "MUTUAL FUND": "bg-[var(--magenta)]/20 text-[var(--magenta)]",
};

export interface Asset {
  id: string;
  name: string;
  category: AssetCategory;
  purchaseValue: number;
  marketValue: number;
  createdAt: string;
}

export interface NetWorthGoal {
  id: string;
  title: string;
  current: number;
  target: number;
}

interface NetWorthState {
  consolidatedValue: number;
  changePercent: number;
  liquidAssets: number;
  lockedRealEstate: number;
  goldReserves: number;
  assets: Asset[];
  goals: NetWorthGoal[];

  addAsset: (asset: Omit<Asset, "id" | "createdAt">) => void;
  updateAsset: (id: string, updates: Partial<Asset>) => void;
  removeAsset: (id: string) => void;

  addGoal: (goal: Omit<NetWorthGoal, "id">) => void;
  updateGoal: (id: string, updates: Partial<NetWorthGoal>) => void;
  removeGoal: (id: string) => void;

  recalculateFromAssets: () => void;
  getCategoryColor: (cat: AssetCategory) => string;
}

const defaultAssets: Asset[] = [
  {
    id: "1",
    name: "Hiranandani Flat",
    category: "REAL ESTATE",
    purchaseValue: 21000000,
    marketValue: 25000000,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Large Cap Tech Basket",
    category: "STOCKS",
    purchaseValue: 520000,
    marketValue: 835600,
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "SBI FD Ladder",
    category: "FD",
    purchaseValue: 400000,
    marketValue: 412000,
    createdAt: new Date().toISOString(),
  },
];

const defaultGoals: NetWorthGoal[] = [
  { id: "1", title: "Goa Villa (Dream)", current: 26000000, target: 40000000 },
  {
    id: "2",
    title: "Financial Freedom",
    current: 84210250,
    target: 200000000,
  },
];

export const useNetWorthStore = create<NetWorthState>()(
  persist(
    (set, get) => ({
      consolidatedValue: 84210250,
      changePercent: 12.4,
      liquidAssets: 12000000,
      lockedRealEstate: 65000000,
      goldReserves: 7210000,
      assets: defaultAssets,
      goals: defaultGoals,

      addAsset: (asset) =>
        set((s) => ({
          assets: [
            ...s.assets,
            {
              ...asset,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString(),
            },
          ],
        })),

      updateAsset: (id, updates) =>
        set((s) => ({
          assets: s.assets.map((x) =>
            x.id === id ? { ...x, ...updates } : x
          ),
        })),

      removeAsset: (id) =>
        set((s) => ({ assets: s.assets.filter((x) => x.id !== id) })),

      addGoal: (goal) =>
        set((s) => ({
          goals: [...s.goals, { ...goal, id: crypto.randomUUID() }],
        })),

      updateGoal: (id, updates) =>
        set((s) => ({
          goals: s.goals.map((x) => (x.id === id ? { ...x, ...updates } : x)),
        })),

      removeGoal: (id) =>
        set((s) => ({ goals: s.goals.filter((x) => x.id !== id) })),

      recalculateFromAssets: () => {
        const { assets } = get();
        const marketTotal = assets.reduce((a, b) => a + b.marketValue, 0);
        const byCategory = assets.reduce(
          (acc, a) => {
            acc[a.category] = (acc[a.category] || 0) + a.marketValue;
            return acc;
          },
          {} as Record<string, number>
        );
        set({
          consolidatedValue: marketTotal,
          liquidAssets: byCategory["STOCKS"] || byCategory["FD"] || 0,
          lockedRealEstate: byCategory["REAL ESTATE"] || 0,
          goldReserves: byCategory["GOLD"] || 0,
        });
      },

      getCategoryColor: (cat) => CATEGORY_COLORS[cat] || "bg-white/10",
    }),
    { name: "networth-storage" }
  )
);
