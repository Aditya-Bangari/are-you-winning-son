import { create } from "zustand";
import { persist } from "zustand/middleware";

export type GoalIcon =
  | "Emergencies"
  | "Big Expenses"
  | "Family"
  | "Wealth"
  | "Retirement"
  | string;

export interface GoalRow {
  id: string;
  name: string;
  amount: number;
  tag: string;
  done: boolean;
}

export interface InvestmentGoal {
  id: string;
  title: GoalIcon;
  sub: string;
  rows: GoalRow[];
  remarks: string;
}

interface InvestmentsState {
  plannedExecution: number;
  actualRealized: number;
  portfolioDelta: number;
  goals: InvestmentGoal[];

  addGoal: (goal: Omit<InvestmentGoal, "id">) => void;
  updateGoal: (id: string, updates: Partial<InvestmentGoal>) => void;
  removeGoal: (id: string) => void;

  addRowToGoal: (goalId: string, row: Omit<GoalRow, "id">) => void;
  toggleRowDone: (goalId: string, rowId: string) => void;
  removeRow: (goalId: string, rowId: string) => void;
  updateGoalRemarks: (goalId: string, remarks: string) => void;

  setPlannedExecution: (v: number) => void;
  setActualRealized: (v: number) => void;
  setPortfolioDelta: (v: number) => void;
}

const defaultGoals: InvestmentGoal[] = [
  {
    id: "1",
    title: "Emergencies",
    sub: "Liquid Buffer Funds",
    rows: [
      {
        id: "1-1",
        name: "HDFC LIQUID FUND",
        amount: 250000,
        tag: "Mutual Fund",
        done: true,
      },
    ],
    remarks: "",
  },
  {
    id: "2",
    title: "Big Expenses",
    sub: "Gadgets, Travel, Weddings",
    rows: [
      {
        id: "2-1",
        name: "AXIS BLUECHIP",
        amount: 180000,
        tag: "Mutual Fund",
        done: false,
      },
    ],
    remarks: "",
  },
  {
    id: "3",
    title: "Family",
    sub: "Kids education, Parents",
    rows: [
      { id: "3-1", name: "PPF ACCOUNT", amount: 500000, tag: "FD", done: true },
    ],
    remarks: "",
  },
  {
    id: "4",
    title: "Wealth",
    sub: "Long-term compounding",
    rows: [
      {
        id: "4-1",
        name: "NIFTY 50 INDEX",
        amount: 320000,
        tag: "ETF",
        done: false,
      },
    ],
    remarks: "",
  },
  {
    id: "5",
    title: "Retirement",
    sub: "FIRE journey",
    rows: [
      {
        id: "5-1",
        name: "NPS TIER 1",
        amount: 450000,
        tag: "Pension",
        done: true,
      },
    ],
    remarks: "",
  },
];

export const useInvestmentsStore = create<InvestmentsState>()(
  persist(
    (set) => ({
      plannedExecution: 150000,
      actualRealized: 103500,
      portfolioDelta: 28402.1,
      goals: defaultGoals,

      addGoal: (goal) =>
        set((s) => ({
          goals: [
            ...s.goals,
            {
              id: crypto.randomUUID(),
              title: goal.title,
              sub: goal.sub,
              rows: goal.rows ?? [],
              remarks: goal.remarks ?? "",
            },
          ],
        })),

      updateGoal: (id, updates) =>
        set((s) => ({
          goals: s.goals.map((x) => (x.id === id ? { ...x, ...updates } : x)),
        })),

      removeGoal: (id) =>
        set((s) => ({ goals: s.goals.filter((x) => x.id !== id) })),

      addRowToGoal: (goalId, row) =>
        set((s) => ({
          goals: s.goals.map((g) =>
            g.id === goalId
              ? {
                  ...g,
                  rows: [
                    ...g.rows,
                    {
                      ...row,
                      id: crypto.randomUUID(),
                      done: "done" in row ? row.done : false,
                    },
                  ],
                }
              : g
          ),
        })),

      toggleRowDone: (goalId, rowId) =>
        set((s) => ({
          goals: s.goals.map((g) =>
            g.id === goalId
              ? {
                  ...g,
                  rows: g.rows.map((r) =>
                    r.id === rowId ? { ...r, done: !r.done } : r
                  ),
                }
              : g
          ),
        })),

      removeRow: (goalId, rowId) =>
        set((s) => ({
          goals: s.goals.map((g) =>
            g.id === goalId
              ? {
                  ...g,
                  rows: g.rows.filter((r) => r.id !== rowId),
                }
              : g
          ),
        })),

      updateGoalRemarks: (goalId, remarks) =>
        set((s) => ({
          goals: s.goals.map((g) =>
            g.id === goalId ? { ...g, remarks } : g
          ),
        })),

      setPlannedExecution: (plannedExecution) => set({ plannedExecution }),
      setActualRealized: (actualRealized) => set({ actualRealized }),
      setPortfolioDelta: (portfolioDelta) => set({ portfolioDelta }),
    }),
    { name: "investments-storage" }
  )
);
