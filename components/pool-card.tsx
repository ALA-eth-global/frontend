"use client";

import React, { useMemo } from "react";
import { cn } from "@/lib/utils";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./ui/chart";
import { LineChart, Line, XAxis, YAxis } from "recharts";

interface TokenPosition {
  id: string;
  tokenName: string;
  tokenSymbol: string;
  protocol: string;
  feeTier: string;
  status: "in-range" | "out-of-range";
  positionValue: string;
  feesEarned: string;
  price: string;
  positionSize: string;
  dynamicRange: {
    min: string;
    max: string;
    current: string;
  };
  delta: {
    token: string;
    usd: string;
  };
  chartData?: number[];
}

interface PoolCardProps {
  position: TokenPosition;
  onClick?: () => void;
}

export const PoolCard = React.memo(function PoolCard({ position, onClick }: PoolCardProps) {
  const isInRange = position.status === "in-range";

  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) {
      e.stopPropagation();
      return;
    }
    onClick?.();
  };

  // Generate yield comparison preview data - Cumulative gains in USD (7 days preview)
  // More marginal gains: ALA Pool reaches ~350 USD, Default Pool reaches ~233 USD in 7 days
  const yieldPreviewData = useMemo(() => {
    const days = 7;
    const alaPoolFinalYield = 1500; // Final yield for 30 days
    const defaultPoolFinalYield = 1000; // Final yield for 30 days
    // Scale down for 7 days preview (approximately 7/30 of total)
    const alaPool7Days = (alaPoolFinalYield * 7) / 30; // ~350 USD
    const defaultPool7Days = (defaultPoolFinalYield * 7) / 30; // ~233 USD
    
    // Deterministic seed based on position ID for consistent data across SSR and client
    // Convert position ID to a number for seed
    const positionIdSeed = position.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    let seed = 42 + positionIdSeed;
    const random = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    
    return Array.from({ length: days }, (_, i) => {
      const progress = i / (days - 1); // 0 to 1
      
      // ALA Pool: exponential-like growth
      const alaTrend = Math.pow(progress, 0.8);
      const alaBase = alaPool7Days * alaTrend;
      const alaVolatility = (random() - 0.5) * 25; // Reduced for preview
      const alaWave1 = Math.sin(i * 0.4) * 18; // Reduced for preview
      const alaWave2 = Math.cos(i * 0.6) * 12; // Reduced for preview
      const alaYield = alaBase + alaVolatility + alaWave1 + alaWave2;
      
      // Default Pool: also more pronounced but less than ALA
      const defaultTrend = Math.pow(progress, 0.9);
      const defaultBase = defaultPool7Days * defaultTrend;
      const defaultVolatility = (random() - 0.5) * 38; // Reduced for preview
      const wave1 = Math.sin(i * 0.3) * 18; // Reduced for preview
      const wave2 = Math.cos(i * 0.5) * 14; // Reduced for preview
      const defaultYield = defaultBase + defaultVolatility + wave1 + wave2;
      
      // Ensure ALA Pool is always above Default Pool (minimum gap for preview)
      const finalALAYield = Math.max(alaYield, defaultYield + 25);
      const finalDefaultYield = Math.max(0, defaultYield);
      
      return {
        day: i + 1,
        alaPool: Math.round(finalALAYield * 100) / 100,
        defaultPool: Math.round(finalDefaultYield * 100) / 100,
      };
    });
  }, [position.id]);

  const yieldChartConfig = {
    alaPool: { label: "ALA Pool", color: "#FFC700" },
    defaultPool: { label: "Default Pool", color: "#6B7280" },
  };

  return (
    <div 
      className="border border-border/40 rounded-xl p-6 hover:border-border/60 transition-colors bg-background/30 backdrop-blur-sm"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" onClick={handleCardClick}>
        {/* Left Column - Token Name & Protocol */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h3 className="font-mono text-base font-semibold text-foreground/90">
              {position.tokenName}
            </h3>
            <span className="font-mono text-xs text-foreground/60">
              ({position.tokenSymbol})
            </span>
          </div>
          <p className="font-mono text-xs text-foreground/60">
            {position.protocol} {position.feeTier}
          </p>
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "w-2 h-2 rounded-full",
                isInRange ? "bg-primary" : "bg-foreground/40"
              )}
            />
            <span className="font-mono text-xs text-foreground/60 capitalize">
              {position.status.replace("-", " ")}
            </span>
          </div>
        </div>

        {/* Middle Column - Values */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-mono text-xs text-foreground/60 mb-1">Position Value</p>
              <p className="font-mono text-sm font-semibold text-foreground/90">
                {position.positionValue}
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-foreground/60 mb-1">Fees Earned</p>
              <p className="font-mono text-sm font-semibold text-foreground/90">
                {position.feesEarned}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Yield Comparison Preview Chart */}
        <div className="flex items-center justify-end">
          <div className="w-full max-w-[240px] bg-background/50 border border-border/40 rounded-lg p-3">
            <div className="mb-2">
              <p className="font-mono text-[10px] font-semibold text-foreground/80 uppercase mb-2">Cumulative Gains</p>
              <div className="flex items-center gap-4 mb-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FFC700] shadow-sm" />
                  <span className="font-mono text-[10px] text-foreground/80 font-medium">ALA Pool</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#6B7280]" />
                  <span className="font-mono text-[10px] text-foreground/80 font-medium">Default Pool</span>
                </div>
              </div>
            </div>
            <ChartContainer config={yieldChartConfig} className="h-[70px] w-full">
              <LineChart data={yieldPreviewData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                <XAxis 
                  dataKey="day" 
                  hide 
                />
                <YAxis 
                  hide
                  domain={['dataMin - 10', 'dataMax + 10']}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value, name) => {
                        const label = name === "alaPool" ? "ALA Pool" : "Default Pool";
                        return [`${label}: $${Number(value).toFixed(2)}`, ''];
                      }}
                      labelFormatter={(value) => `Day ${value}`}
                    />
                  }
                />
                <Line
                  type="monotone"
                  dataKey="defaultPool"
                  stroke="var(--color-defaultPool)"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={false}
                  name="defaultPool"
                />
                <Line
                  type="monotone"
                  dataKey="alaPool"
                  stroke="var(--color-alaPool)"
                  strokeWidth={2.5}
                  dot={false}
                  name="alaPool"
                />
              </LineChart>
            </ChartContainer>
            <div className="mt-2 pt-2 border-t border-border/30 flex items-center justify-between">
              <span className="font-mono text-[9px] text-foreground/50">7 days</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[9px] text-foreground/60">Total:</span>
                <span className="font-mono text-[10px] font-bold text-[#FFC700]">
                  ${yieldPreviewData.length > 0 ? yieldPreviewData[yieldPreviewData.length - 1].alaPool.toFixed(0) : '0'}
                </span>
                <span className="font-mono text-[9px] text-foreground/50">vs</span>
                <span className="font-mono text-[10px] font-semibold text-[#6B7280]">
                  ${yieldPreviewData.length > 0 ? yieldPreviewData[yieldPreviewData.length - 1].defaultPool.toFixed(0) : '0'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Add Liquidity Button */}
      <div className="mt-4 pt-4 border-t border-border/40">
        <button
          onClick={(e) => {
            e.stopPropagation();
            // Handle add liquidity action
          }}
          className="font-mono text-sm px-6 py-3 border border-primary rounded-lg hover:border-primary/80 transition-colors bg-primary/10 hover:bg-primary/20 text-primary font-semibold uppercase w-full"
        >
          Add Liquidity
        </button>
      </div>
    </div>
  );
});

