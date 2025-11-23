'use client'

import { LiquidityDashboard } from "@/components/liquidity-dashboard";
import { Leva } from "leva";

export default function ProvideLiquidityPage() {
  return (
    <>
      <LiquidityDashboard />
      <Leva hidden />
    </>
  );
}

