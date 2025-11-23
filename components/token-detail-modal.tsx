"use client";

import { X } from "lucide-react";
import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";

interface TokenDetail {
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
}

interface TokenDetailModalProps {
  token: TokenDetail;
  onClose: () => void;
}

export function TokenDetailModal({ token, onClose }: TokenDetailModalProps) {
  const isInRange = token.status === "in-range";

  // Generate mock dynamic range history data - memoized to avoid regeneration on every render
  // Dynamic fee should be very close to default and not vary much
  const rangeHistory = useMemo(() => {
    const baseMin = parseFloat(token.dynamicRange.min.replace(/[^0-9.]/g, ""));
    const baseMax = parseFloat(token.dynamicRange.max.replace(/[^0-9.]/g, ""));
    const baseCurrent = parseFloat(token.dynamicRange.current.replace(/[^0-9.]/g, ""));

    return Array.from({ length: 30 }, (_, i) => {
      // Very small variation to keep dynamic fee close to default
      const variation = (Math.random() - 0.5) * 0.01; // Reduced from 0.05 to 0.01
      return {
        day: i + 1,
        min: baseMin * (1 + variation),
        current: baseCurrent * (1 + variation * 0.5), // Reduced variation for current
        max: baseMax * (1 + variation),
      };
    });
  }, [token.dynamicRange.min, token.dynamicRange.max, token.dynamicRange.current]);

  // Generate mock delta history data (as percentages) - memoized
  // Delta should not vary much in pools (more stable)
  const deltaHistory = useMemo(() => {
    const baseDeltaTokenPercent = parseFloat(token.delta.token.replace(/[^0-9.]/g, ""));
    const baseDeltaUSDPercent = parseFloat(token.delta.usd.replace(/[^0-9.]/g, ""));

    return Array.from({ length: 30 }, (_, i) => {
      // Much smaller variation to keep delta stable
      const tokenVariation = (Math.random() - 0.5) * 0.05; // Reduced from 0.5 to 0.05
      const usdVariation = (Math.random() - 0.5) * 0.05; // Reduced from 0.5 to 0.05
      return {
        day: i + 1,
        token: baseDeltaTokenPercent + tokenVariation,
        usd: baseDeltaUSDPercent + usdVariation,
      };
    });
  }, [token.delta.token, token.delta.usd]);

  // Generate yield comparison data - ALA Pool vs Default Pool (Cumulative gains in USD)
  // More marginal gains: Starting with 100k USD, ALA Pool reaches +1.5k USD, Default Pool reaches +1k USD
  const yieldComparisonHistory = useMemo(() => {
    const days = 30;
    const alaPoolFinalYield = 1500; // +1.5k USD (more marginal)
    const defaultPoolFinalYield = 1000; // +1k USD (more marginal)
    
    // Deterministic seed for consistent data
    let seed = 42;
    const random = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    
    return Array.from({ length: days }, (_, i) => {
      const progress = i / (days - 1); // 0 to 1
      
      // ALA Pool: exponential-like growth with steeper curve (more pronounced)
      // Using power function for steeper growth - more pronounced
      const alaTrend = Math.pow(progress, 0.8); // More pronounced curve (lower exponent = steeper)
      const alaBase = alaPoolFinalYield * alaTrend;
      // Reduced volatility for more marginal gains
      const alaVolatility = (random() - 0.5) * 100; // Reduced from 400
      // Reduced wave patterns for more marginal gains
      const alaWave1 = Math.sin(i * 0.4) * 75; // Reduced from 300
      const alaWave2 = Math.cos(i * 0.6) * 50; // Reduced from 200
      const alaYield = alaBase + alaVolatility + alaWave1 + alaWave2;
      
      // Default Pool: also more pronounced but less than ALA
      // Using power function for steeper growth but less pronounced than ALA
      const defaultTrend = Math.pow(progress, 0.9); // More pronounced than before but less than ALA
      const defaultBase = defaultPoolFinalYield * defaultTrend;
      // Reduced volatility for more marginal gains
      const defaultVolatility = (random() - 0.5) * 150; // Reduced from 600
      // Reduced wave patterns for more marginal gains
      const wave1 = Math.sin(i * 0.3) * 75; // Reduced from 300
      const wave2 = Math.cos(i * 0.5) * 60; // Reduced from 250
      const defaultYield = defaultBase + defaultVolatility + wave1 + wave2;
      
      // Ensure ALA Pool is always above Default Pool (minimum gap of 100 USD for marginal difference)
      const finalALAYield = Math.max(alaYield, defaultYield + 100);
      const finalDefaultYield = Math.max(0, defaultYield);
      
      return {
        day: i + 1,
        alaPool: Math.round(finalALAYield * 100) / 100,
        defaultPool: Math.round(finalDefaultYield * 100) / 100,
      };
    });
  }, []);

  const rangeChartConfig = {
    min: {
      label: "Min Range",
      color: "#424242",
    },
    current: {
      label: "Current",
      color: "#FFC700",
    },
    max: {
      label: "Max Range",
      color: "#424242",
    },
  };

  const deltaChartConfig = {
    token: {
      label: "Token Delta",
      color: "#FFC700",
    },
    usd: {
      label: "USD Delta",
      color: "#FFC700",
    },
  };

  const yieldComparisonChartConfig = {
    alaPool: {
      label: "ALA Pool",
      color: "#FFC700", // Primary color for ALA
    },
    defaultPool: {
      label: "Default Pool",
      color: "#6B7280", // Gray for default
    },
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 pt-24 md:pt-32">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-6xl bg-background border border-border/40 rounded-xl p-8 shadow-lg max-h-[80vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-background/50 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-sentient font-light uppercase mb-2">
            {token.tokenName}
          </h2>
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm text-foreground/60">
              {token.protocol} {token.feeTier}
            </span>
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  "w-2 h-2 rounded-full",
                  isInRange ? "bg-primary" : "bg-foreground/40"
                )}
              />
              <span className="font-mono text-xs text-foreground/60 capitalize">
                {token.status.replace("-", " ")}
              </span>
            </div>
          </div>
        </div>

        {/* Content Grid - Horizontal Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Left Column - Stats */}
          <div className="lg:col-span-1 space-y-4">
            {/* Price */}
            <div className="border border-border/40 rounded-lg p-4">
              <p className="font-mono text-xs text-foreground/60 mb-2 uppercase">
                Token Price
              </p>
              <p className="font-mono text-lg font-semibold text-foreground/90">
                {token.price}
              </p>
            </div>

            {/* Position Size */}
            <div className="border border-border/40 rounded-lg p-4">
              <p className="font-mono text-xs text-foreground/60 mb-2 uppercase">
                Position Size
              </p>
              <p className="font-mono text-lg font-semibold text-foreground/90">
                {token.positionSize}
              </p>
            </div>

            {/* Fees Earned */}
            <div className="border border-border/40 rounded-lg p-4">
              <p className="font-mono text-xs text-foreground/60 mb-2 uppercase">
                Fees Earned
              </p>
              <p className="font-mono text-lg font-semibold text-primary">
                {token.feesEarned}
              </p>
            </div>

            {/* Position Value */}
            <div className="border border-border/40 rounded-lg p-4">
              <p className="font-mono text-xs text-foreground/60 mb-2 uppercase">
                Position Value
              </p>
              <p className="font-mono text-lg font-semibold text-foreground/90">
                {token.positionValue}
              </p>
            </div>

            {/* Current Dynamic Fees */}
            <div className="border border-border/40 rounded-lg p-4">
              <p className="font-mono text-xs text-foreground/60 mb-3 uppercase">
                Dynamic Fees
              </p>
              <div className="space-y-2">
                <div>
                  <p className="font-mono text-xs text-foreground/60 mb-1">Min</p>
                  <p className="font-mono text-sm font-semibold text-foreground/90">
                    {token.dynamicRange.min}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-foreground/60 mb-1">Current</p>
                  <p className="font-mono text-sm font-semibold text-primary">
                    {token.dynamicRange.current}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-foreground/60 mb-1">Max</p>
                  <p className="font-mono text-sm font-semibold text-foreground/90">
                    {token.dynamicRange.max}
                  </p>
                </div>
              </div>
            </div>

            {/* Current Delta */}
            <div className="border border-border/40 rounded-lg p-4">
              <p className="font-mono text-xs text-foreground/60 mb-3 uppercase">
                Current Delta
              </p>
              <div className="space-y-2">
                <div>
                  <p className="font-mono text-xs text-foreground/60 mb-1">Token</p>
                  <p className="font-mono text-sm font-semibold text-primary">
                    {token.delta.token}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-foreground/60 mb-1">USD</p>
                  <p className="font-mono text-sm font-semibold text-primary">
                    {token.delta.usd}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Charts */}
          <div className="lg:col-span-3 space-y-4">
            {/* Yield Comparison Chart - MOST IMPORTANT */}
            <div className="border-2 border-primary/40 rounded-lg p-5 bg-primary/5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-mono text-sm font-bold text-foreground/90 mb-1 uppercase">
                    Strategy Results Comparison
                  </p>
                  <p className="font-mono text-xs text-foreground/60">
                    Cumulative yield over 30 days (Starting capital: $100,000 USD)
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#FFC700]" />
                    <span className="font-mono text-xs text-foreground/80">ALA Pool</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#6B7280]" />
                    <span className="font-mono text-xs text-foreground/80">Default Pool</span>
                  </div>
                </div>
              </div>
              <ChartContainer config={yieldComparisonChartConfig} className="h-[400px] w-full">
                <LineChart data={yieldComparisonHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="stroke-border/50" />
                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    className="text-xs"
                    label={{ value: 'Days', position: 'insideBottom', offset: -5, className: 'text-xs fill-foreground/60' }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    className="text-xs"
                    tickFormatter={(value) => `$${(value / 1000).toFixed(1)}k`}
                    label={{ value: 'Yield (USD)', angle: -90, position: 'insideLeft', className: 'text-xs fill-foreground/60' }}
                  />
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        formatter={(value, name) => {
                          const label = name === "alaPool" ? "ALA Pool" : "Default Pool";
                          return `${label}: $${Number(value).toFixed(2)}`;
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
                    strokeDasharray="5 5"
                    dot={false}
                    name="defaultPool"
                  />
                  <Line
                    type="monotone"
                    dataKey="alaPool"
                    stroke="var(--color-alaPool)"
                    strokeWidth={3}
                    dot={false}
                    name="alaPool"
                  />
                </LineChart>
              </ChartContainer>
              <div className="mt-4 pt-3 border-t border-border/40 grid grid-cols-2 gap-3">
                <div>
                  <p className="font-mono text-xs text-foreground/60 mb-1">Total Yield (30 days)</p>
                  <div className="flex items-baseline gap-2">
                    <p className="font-mono text-base font-bold text-[#FFC700]">
                      ${yieldComparisonHistory.length > 0 ? yieldComparisonHistory[yieldComparisonHistory.length - 1].alaPool.toFixed(2) : '0.00'}
                    </p>
                    <span className="font-mono text-xs text-foreground/60">ALA Pool</span>
                  </div>
                </div>
                <div>
                  <p className="font-mono text-xs text-foreground/60 mb-1">Total Yield (30 days)</p>
                  <div className="flex items-baseline gap-2">
                    <p className="font-mono text-base font-bold text-[#6B7280]">
                      ${yieldComparisonHistory.length > 0 ? yieldComparisonHistory[yieldComparisonHistory.length - 1].defaultPool.toFixed(2) : '0.00'}
                    </p>
                    <span className="font-mono text-xs text-foreground/60">Default Pool</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Fees History Chart */}
            <div className="border border-border/40 rounded-lg p-4">
              <p className="font-mono text-xs text-foreground/60 mb-4 uppercase">
                Dynamic Fees History (30 Days)
              </p>
              <ChartContainer config={rangeChartConfig} className="h-[250px] w-full">
                <LineChart data={rangeHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="stroke-border/50" />
                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    className="text-xs"
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    className="text-xs"
                    tickFormatter={(value) => `${value.toFixed(2)}%`}
                  />
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        formatter={(value) => `${Number(value).toFixed(2)}%`}
                      />
                    }
                  />
                  <Line
                    type="monotone"
                    dataKey="min"
                    stroke="var(--color-min)"
                    strokeWidth={1.5}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="current"
                    stroke="var(--color-current)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="max"
                    stroke="var(--color-max)"
                    strokeWidth={1.5}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </LineChart>
              </ChartContainer>
            </div>

            {/* Delta History Chart */}
            <div className="border border-border/40 rounded-lg p-4">
              <p className="font-mono text-xs text-foreground/60 mb-4 uppercase">
                Delta History (30 Days)
              </p>
              <ChartContainer config={deltaChartConfig} className="h-[250px] w-full">
                <LineChart data={deltaHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="stroke-border/50" />
                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    className="text-xs"
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    className="text-xs"
                    tickFormatter={(value) => {
                      const sign = value >= 0 ? "+" : "";
                      return `${sign}${value.toFixed(2)}%`;
                    }}
                  />
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        formatter={(value, name) => {
                          const sign = Number(value) >= 0 ? "+" : "";
                          const label = name === "token" ? "Token" : "USD";
                          return `${label}: ${sign}${Number(value).toFixed(2)}%`;
                        }}
                      />
                    }
                  />
                  <Line
                    type="monotone"
                    dataKey="token"
                    stroke="var(--color-token)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="usd"
                    stroke="var(--color-usd)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </LineChart>
              </ChartContainer>
            </div>
          </div>
        </div>

        {/* Add Liquidity Button */}
        <div className="pt-4 border-t border-border/40">
          <button
            onClick={() => {
              // Handle add liquidity action
            }}
            className="font-mono text-sm px-6 py-3 border border-primary rounded-lg hover:border-primary/80 transition-colors bg-primary/10 hover:bg-primary/20 text-primary font-semibold uppercase w-full"
          >
            Add Liquidity
          </button>
        </div>
      </div>
    </div>
  );
}

