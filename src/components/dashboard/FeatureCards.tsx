"use client";

import Link from "next/link";
import { Wallet, TrendingUp, Landmark } from "lucide-react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const cards = [
  {
    icon: Wallet,
    title: "The Monthly Ledger",
    description: "Budgeting flow for your daily hustle and Zomato taxes",
    action: "MANAGE SPENDS",
    href: "/budgeting",
  },
  {
    icon: TrendingUp,
    title: "Strategic Goal Buckets",
    description: "SIP performance, FD ladders, and equity deep-dives",
    action: "TRACK GROWTH",
    href: "/investments",
  },
  {
    icon: Landmark,
    title: "The Master Plan",
    description: "The high-altitude view of your consolidated assets",
    action: "VIEW NET WORTH",
    href: "/net-worth",
  },
];

export function FeatureCards() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 * i, duration: 0.4 }}
          whileHover={{ y: -2 }}
          className="group rounded-2xl glass p-4 transition-all hover:border-[var(--accent)]/30 sm:p-6"
        >
          <card.icon className="h-10 w-10 text-[var(--accent)]" />
          <h3 className="mt-4 text-lg font-semibold text-white">
            {card.title}
          </h3>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {card.description}
          </p>
          <Link
            href={card.href}
            className="mt-6 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
          >
            {card.action}
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      ))}
    </section>
  );
}
