"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { PoolCard } from "./pool-card";
import { TokenDetailModal } from "./token-detail-modal";
import { ChevronDown, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface TokenPosition {
  id: string;
  tokenName: string;
  tokenSymbol: string;
  protocol: string;
  feeTier: string;
  status: "in-range" | "out-of-range";
  positionValue: string;
  feesEarned: string;
  // Detailed info for popup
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

const mockPositions: TokenPosition[] = [
  {
    id: "1",
    tokenName: "Ethena",
    tokenSymbol: "ENA",
    protocol: "v4",
    feeTier: "0.05%",
    status: "in-range",
    positionValue: "$100,000",
    feesEarned: "$350.00",
    price: "$0.2357",
    positionSize: "424,268 ENA",
    dynamicRange: {
      min: "0.05%",
      max: "0.15%",
      current: "0.10%",
    },
    delta: {
      token: "+0.5%",
      usd: "+0.3%",
    },
  },
  {
    id: "2",
    tokenName: "Pepe",
    tokenSymbol: "PEPE",
    protocol: "v4",
    feeTier: "0.05%",
    status: "in-range",
    positionValue: "$2.84",
    feesEarned: "$0.00",
    price: "$0.00001234",
    positionSize: "230,000 PEPE",
    dynamicRange: {
      min: "0.03%",
      max: "0.08%",
      current: "0.05%",
    },
    delta: {
      token: "+1,200 PEPE",
      usd: "+$0.01",
    },
  },
  {
    id: "3",
    tokenName: "Solana",
    tokenSymbol: "SOL",
    protocol: "v4",
    feeTier: "1%",
    status: "in-range",
    positionValue: "$0.71",
    feesEarned: "$0.00",
    price: "$142.30",
    positionSize: "0.005 SOL",
    dynamicRange: {
      min: "0.50%",
      max: "1.50%",
      current: "1.00%",
    },
    delta: {
      token: "+0.0001 SOL",
      usd: "+$0.01",
    },
  },
  {
    id: "4",
    tokenName: "Bitcoin",
    tokenSymbol: "BTC",
    protocol: "v4",
    feeTier: "0.05%",
    status: "in-range",
    positionValue: "$3.45",
    feesEarned: "$0.00",
    price: "$67,450.00",
    positionSize: "0.000051 BTC",
    dynamicRange: {
      min: "0.05%",
      max: "0.12%",
      current: "0.08%",
    },
    delta: {
      token: "+0.000001 BTC",
      usd: "+$0.07",
    },
  },
];

export function UserPools() {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [protocolFilter, setProtocolFilter] = useState<string>("all");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showProtocolDropdown, setShowProtocolDropdown] = useState(false);
  const [selectedToken, setSelectedToken] = useState<TokenPosition | null>(null);
  const statusDropdownRef = useRef<HTMLDivElement>(null);
  const protocolDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        statusDropdownRef.current &&
        !statusDropdownRef.current.contains(event.target as Node)
      ) {
        setShowStatusDropdown(false);
      }
      if (
        protocolDropdownRef.current &&
        !protocolDropdownRef.current.contains(event.target as Node)
      ) {
        setShowProtocolDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filteredPositions = useMemo(() => {
    return mockPositions.filter((position) => {
      if (statusFilter !== "all" && position.status !== statusFilter) return false;
      if (protocolFilter !== "all" && position.protocol !== protocolFilter) return false;
      return true;
    });
  }, [statusFilter, protocolFilter]);

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <button className="font-mono text-sm px-4 py-2 border border-border/40 rounded-lg hover:border-border/60 transition-colors bg-background/50 uppercase">
          <Plus className="w-4 h-4 inline-block mr-2" />
          New Position
        </button>
        
        <div className="relative" ref={statusDropdownRef}>
          <button
            onClick={() => setShowStatusDropdown(!showStatusDropdown)}
            className="font-mono text-sm px-4 py-2 border border-border/40 rounded-lg hover:border-border/60 transition-colors bg-background/50 uppercase flex items-center gap-2"
          >
            Status
            <ChevronDown className="w-4 h-4" />
          </button>
          {showStatusDropdown && (
            <div className="absolute top-full left-0 mt-2 bg-background border border-border rounded-lg shadow-lg z-10 min-w-[150px]">
              <button
                onClick={() => {
                  setStatusFilter("all");
                  setShowStatusDropdown(false);
                }}
                className={cn(
                  "w-full text-left px-4 py-2 text-sm font-mono hover:bg-background/50 transition-colors",
                  statusFilter === "all" && "text-primary"
                )}
              >
                All
              </button>
              <button
                onClick={() => {
                  setStatusFilter("in-range");
                  setShowStatusDropdown(false);
                }}
                className={cn(
                  "w-full text-left px-4 py-2 text-sm font-mono hover:bg-background/50 transition-colors",
                  statusFilter === "in-range" && "text-primary"
                )}
              >
                In Range
              </button>
              <button
                onClick={() => {
                  setStatusFilter("out-of-range");
                  setShowStatusDropdown(false);
                }}
                className={cn(
                  "w-full text-left px-4 py-2 text-sm font-mono hover:bg-background/50 transition-colors",
                  statusFilter === "out-of-range" && "text-primary"
                )}
              >
                Out of Range
              </button>
            </div>
          )}
        </div>

        <div className="relative" ref={protocolDropdownRef}>
          <button
            onClick={() => setShowProtocolDropdown(!showProtocolDropdown)}
            className="font-mono text-sm px-4 py-2 border border-border/40 rounded-lg hover:border-border/60 transition-colors bg-background/50 uppercase flex items-center gap-2"
          >
            Protocol
            <ChevronDown className="w-4 h-4" />
          </button>
          {showProtocolDropdown && (
            <div className="absolute top-full left-0 mt-2 bg-background border border-border rounded-lg shadow-lg z-10 min-w-[150px]">
              <button
                onClick={() => {
                  setProtocolFilter("all");
                  setShowProtocolDropdown(false);
                }}
                className={cn(
                  "w-full text-left px-4 py-2 text-sm font-mono hover:bg-background/50 transition-colors",
                  protocolFilter === "all" && "text-primary"
                )}
              >
                All
              </button>
              <button
                onClick={() => {
                  setProtocolFilter("v3");
                  setShowProtocolDropdown(false);
                }}
                className={cn(
                  "w-full text-left px-4 py-2 text-sm font-mono hover:bg-background/50 transition-colors",
                  protocolFilter === "v3" && "text-primary"
                )}
              >
                v3
              </button>
              <button
                onClick={() => {
                  setProtocolFilter("v4");
                  setShowProtocolDropdown(false);
                }}
                className={cn(
                  "w-full text-left px-4 py-2 text-sm font-mono hover:bg-background/50 transition-colors",
                  protocolFilter === "v4" && "text-primary"
                )}
              >
                v4
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Pool Positions */}
      <div className="space-y-4">
        {filteredPositions.length === 0 ? (
          <div className="border border-border/40 rounded-xl p-12 text-center">
            <p className="font-mono text-sm text-foreground/40">
              No positions found
            </p>
          </div>
        ) : (
          filteredPositions.map((position) => (
            <PoolCard 
              key={position.id} 
              position={position}
              onClick={() => setSelectedToken(position)}
            />
          ))
        )}
      </div>

      {/* Token Detail Modal */}
      {selectedToken && (
        <TokenDetailModal 
          token={selectedToken} 
          onClose={() => setSelectedToken(null)} 
        />
      )}
    </div>
  );
}

