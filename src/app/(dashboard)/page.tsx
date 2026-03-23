"use client";

import { StatCard } from "@/components/dashboard/StatCard";
import { ChartSection } from "@/components/dashboard/ChartSection";
import { GSAPScrollReveal } from "@/components/ui/GSAPScrollReveal";

export default function DashboardPage() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231",
      change: "+20.1% from last month",
      changeType: "positive" as const,
      icon: "₿",
    },
    {
      title: "Active Users",
      value: "2,350",
      change: "+180 from last week",
      changeType: "positive" as const,
      icon: "◇",
    },
    {
      title: "Conversions",
      value: "12,234",
      change: "-4.3% from last month",
      changeType: "negative" as const,
      icon: "▣",
    },
    {
      title: "Avg. Session",
      value: "4m 32s",
      change: "+12% from last month",
      changeType: "positive" as const,
      icon: "◉",
    },
  ];

  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.title} {...stat} index={i} />
        ))}
      </section>

      <ChartSection />

      <GSAPScrollReveal>
        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
            <h3 className="text-lg font-semibold">Recent Activity</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Latest updates from your team
            </p>
            <ul className="mt-6 space-y-4">
            {[
              "New sign-up from user@example.com",
              "Report generated successfully",
              "Payment received - $1,250",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-3 border-b border-[var(--border)] pb-4 last:border-0 last:pb-0"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
            <h3 className="text-lg font-semibold">Quick Actions</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Shortcuts to common tasks
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
            {["Export Report", "Add User", "Create Campaign"].map((action) => (
              <button
                key={action}
                className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]/10"
              >
                {action}
              </button>
            ))}
            </div>
          </div>
        </section>
      </GSAPScrollReveal>
    </div>
  );
}
