"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { MessageCircle, Mail } from "lucide-react";

export default function SupportPage() {
  return (
    <>
      <PageHeader
        title="Support"
        subtitle="We're here to help you win, son."
      />
      <div className="space-y-6 p-4 sm:p-6 lg:p-8">
        <GlassCard delay={0.1}>
          <div className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent)]/20">
                <MessageCircle className="h-6 w-6 text-[var(--accent)]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">FAQ</h3>
                <p className="text-sm text-[var(--muted)]">
                  Common questions about budgeting, SIPs, and net worth tracking.
                </p>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {[
                "How do I add a new income source?",
                "What counts as chaos spending?",
                "How is ROI calculated?",
              ].map((q) => (
                <div
                  key={q}
                  className="rounded-lg border border-[var(--border)] bg-white/5 p-4"
                >
                  <p className="font-medium text-white">{q}</p>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
        <GlassCard delay={0.15}>
          <div className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--purple)]/20">
                <Mail className="h-6 w-6 text-[var(--purple)]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Contact Us</h3>
                <p className="text-sm text-[var(--muted)]">
                  support@areyouwinningson.com
                </p>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </>
  );
}
