"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { PortfolioHero } from "@/components/dashboard/PortfolioHero";
import { FeatureCards } from "@/components/dashboard/FeatureCards";
import { FinancialSins } from "@/components/dashboard/FinancialSins";
import { InvestmentSprints } from "@/components/dashboard/InvestmentSprints";

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Are You Winning, Son?" />
      <div className="space-y-6 p-4 sm:space-y-8 sm:p-6 lg:p-8">
        <PortfolioHero />
        <FeatureCards />
        <div className="grid gap-6 md:grid-cols-2">
          <FinancialSins />
          <InvestmentSprints />
        </div>
      </div>
    </>
  );
}
