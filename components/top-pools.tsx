"use client";

import { ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface TopPool {
  id: string;
  tokenName: string;
  tokenSymbol: string;
  protocol: string;
  feeTier: string;
  apr: string;
  tvl: string;
  tvlChange: string;
}

const topPools: TopPool[] = [
  {
    id: "1",
    tokenName: "Ethereum",
    tokenSymbol: "ETH",
    protocol: "v4",
    feeTier: "0.05%",
    apr: "53.93%",
    tvl: "$1.2B",
    tvlChange: "+12.5%",
  },
  {
    id: "2",
    tokenName: "Pepe",
    tokenSymbol: "PEPE",
    protocol: "v4",
    feeTier: "0.3%",
    apr: "18.81%",
    tvl: "$450M",
    tvlChange: "+8.3%",
  },
  {
    id: "3",
    tokenName: "Solana",
    tokenSymbol: "SOL",
    protocol: "v4",
    feeTier: "1%",
    apr: "41.59%",
    tvl: "$320M",
    tvlChange: "+15.2%",
  },
  {
    id: "4",
    tokenName: "Bitcoin",
    tokenSymbol: "BTC",
    protocol: "v4",
    feeTier: "0.05%",
    apr: "59.69%",
    tvl: "$280M",
    tvlChange: "+9.7%",
  },
  {
    id: "5",
    tokenName: "Cardano",
    tokenSymbol: "ADA",
    protocol: "v4",
    feeTier: "0.05%",
    apr: "37.51%",
    tvl: "$195M",
    tvlChange: "+6.4%",
  },
  {
    id: "6",
    tokenName: "Polygon",
    tokenSymbol: "MATIC",
    protocol: "v4",
    feeTier: "0.05%",
    apr: "20.19%",
    tvl: "$150M",
    tvlChange: "+4.1%",
  },
];

export function TopPools() {
  return (
    <div className="space-y-6">
      {/* Top Pools Section */}
      <div className="border border-border/40 rounded-xl p-6 bg-background/30 backdrop-blur-sm">
        <h3 className="font-mono text-lg font-semibold text-foreground/90 mb-4 uppercase">
          Top pools by TVL
        </h3>
        
        <div className="space-y-3">
          {topPools.map((pool) => (
            <div
              key={pool.id}
              className="flex items-center justify-between p-3 rounded-lg border border-border/40 hover:border-border/60 transition-colors cursor-pointer bg-background/50"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-sm font-semibold text-foreground/90">
                    {pool.tokenName}
                  </span>
                  <span className="font-mono text-xs text-foreground/60">
                    ({pool.tokenSymbol})
                  </span>
                  <span className="font-mono text-xs text-foreground/60">
                    {pool.protocol} {pool.feeTier}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-3 h-3 text-primary" />
                  <span className="font-mono text-xs font-semibold text-primary">
                    {pool.tvlChange} TVL
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Link href="/#explore-pools" className="block mt-4">
          <Button size="sm" variant="default" className="w-full gap-2">
            Explore more pools
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      {/* Learn Section */}
      <div className="border border-border/40 rounded-xl p-6 bg-background/30 backdrop-blur-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-background/50 border border-border/40">
              <ArrowRight className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-mono text-base font-semibold text-foreground/90 mb-2">
                Learn about liquidity provision
              </h3>
              <p className="font-mono text-xs text-foreground/60">
                Providing liquidity on different protocols
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

