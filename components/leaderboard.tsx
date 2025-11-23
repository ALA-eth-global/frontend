"use client";

import { useState, useMemo } from "react";
import { Search, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface DataScientist {
  rank: number;
  name: string;
  mmc20: number;
  corr20: number;
  mmc60: number;
  corr60: number;
  stake: number;
  return3m: number | null;
  return1y: number | null;
  returnAll: number | null;
}

interface Model {
  rank: number;
  name: string;
  mmc20: number;
  corr20: number;
  mmc60: number;
  corr60: number;
  stake: number;
  return1d: number | null;
  return3m: number | null;
  return1y: number | null;
}

// Mock data for Data Scientists
const mockDataScientists: DataScientist[] = [
  { rank: 1, name: "FEARINDEX", mmc20: 0.0065, corr20: 0.0254, mmc60: 0.0050, corr60: 0.0316, stake: 691, return3m: 15.5, return1y: 109.2, returnAll: 3496.0 },
  { rank: 2, name: "BGUBERFAIN", mmc20: 0.0064, corr20: 0.0139, mmc60: 0.0046, corr60: 0.0146, stake: 248, return3m: 17.2, return1y: 1.3, returnAll: 378.7 },
  { rank: 3, name: "VIDEIGREN", mmc20: 0.0058, corr20: 0.0260, mmc60: 0.0092, corr60: 0.0354, stake: 526, return3m: 7.7, return1y: 112.1, returnAll: 2375.2 },
  { rank: 4, name: "EGG", mmc20: 0.0055, corr20: 0.0262, mmc60: 0.0079, corr60: 0.0370, stake: 8565, return3m: 5.6, return1y: 81.7, returnAll: 1188.1 },
  { rank: 5, name: "MELONADA", mmc20: 0.0054, corr20: 0.0098, mmc60: 0.0040, corr60: 0.0078, stake: 974, return3m: 14.3, return1y: null, returnAll: 53.2 },
  { rank: 6, name: "MROTSDMA", mmc20: 0.0051, corr20: 0.0193, mmc60: 0.0031, corr60: 0.0235, stake: 22114, return3m: 12.4, return1y: 58.5, returnAll: 227.3 },
  { rank: 7, name: "SHATTEREDX", mmc20: 0.0050, corr20: 0.0255, mmc60: 0.0086, corr60: 0.0358, stake: 99036, return3m: 9.5, return1y: 97.3, returnAll: 18287.5 },
  { rank: 8, name: "SSH SSH", mmc20: 0.0047, corr20: 0.0238, mmc60: 0.0070, corr60: 0.0320, stake: 16466, return3m: 5.1, return1y: 94.9, returnAll: 2378.2 },
];

// Mock data for Models
const mockModels: Model[] = [
  { rank: 1, name: "ARISAKA_29", mmc20: 0.0097, corr20: 0.0123, mmc60: 0.0077, corr60: 0.0156, stake: 0, return1d: null, return3m: null, return1y: null },
  { rank: 2, name: "JOS_XB_LAZY", mmc20: 0.0095, corr20: 0.0145, mmc60: 0.0093, corr60: 0.0189, stake: 100, return1d: -0.83, return3m: 17.8, return1y: 111.3 },
  { rank: 3, name: "JOS_LB_LAZY", mmc20: 0.0093, corr20: 0.0132, mmc60: 0.0091, corr60: 0.0178, stake: 101, return1d: -1.9, return3m: 21.0, return1y: 108.4 },
  { rank: 4, name: "JOS_ALL_LAZY", mmc20: 0.0093, corr20: 0.0141, mmc60: 0.0101, corr60: 0.0192, stake: 0.58, return1d: -1.3, return3m: 17.9, return1y: 106.0 },
  { rank: 5, name: "JOS_LAZY_STACK", mmc20: 0.0089, corr20: 0.0128, mmc60: 0.0084, corr60: 0.0167, stake: 100, return1d: -1.4, return3m: 18.5, return1y: 106.2 },
  { rank: 6, name: "JOS_ALL_LAZIER", mmc20: 0.0089, corr20: 0.0135, mmc60: 0.0116, corr60: 0.0201, stake: 90.64, return1d: -1.4, return3m: 20.7, return1y: 114.6 },
  { rank: 7, name: "GAMMARAT_053", mmc20: 0.0089, corr20: 0.0112, mmc60: 0.0138, corr60: 0.0165, stake: 0, return1d: null, return3m: null, return1y: null },
  { rank: 8, name: "MDEL0011", mmc20: 0.0089, corr20: 0.0109, mmc60: 0.0140, corr60: 0.0162, stake: 0, return1d: null, return3m: null, return1y: null },
];

export function Leaderboard() {
  const [activeTab, setActiveTab] = useState<"data-scientists" | "models">("data-scientists");
  const [searchQuery, setSearchQuery] = useState("");

  // Calculate KPIs for Data Scientists
  const dataScientistsKPIs = useMemo(() => {
    const totalStaked = mockDataScientists.length;
    const totalNMR = mockDataScientists.reduce((sum, ds) => sum + ds.stake, 0);
    const validReturns = mockDataScientists.filter(ds => ds.return1y !== null);
    const avgReturn = validReturns.length > 0
      ? validReturns.reduce((sum, ds) => sum + (ds.return1y || 0), 0) / validReturns.length
      : 0;
    return { totalStaked, totalNMR, avgReturn };
  }, []);

  // Calculate KPIs for Models
  const modelsKPIs = useMemo(() => {
    const totalStaked = mockModels.length;
    const totalNMR = mockModels.reduce((sum, m) => sum + m.stake, 0);
    const validReturns = mockModels.filter(m => m.return1y !== null);
    const avgReturn = validReturns.length > 0
      ? validReturns.reduce((sum, m) => sum + (m.return1y || 0), 0) / validReturns.length
      : 0;
    return { totalStaked, totalNMR, avgReturn };
  }, []);

  // Filter data based on search
  const filteredDataScientists = useMemo(() => {
    if (!searchQuery) return mockDataScientists;
    const query = searchQuery.toLowerCase();
    return mockDataScientists.filter(ds => ds.name.toLowerCase().includes(query));
  }, [searchQuery]);

  const filteredModels = useMemo(() => {
    if (!searchQuery) return mockModels;
    const query = searchQuery.toLowerCase();
    return mockModels.filter(m => m.name.toLowerCase().includes(query));
  }, [searchQuery]);

  const currentKPIs = activeTab === "data-scientists" ? dataScientistsKPIs : modelsKPIs;

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Header with Tabs */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div className="flex gap-2 border-b border-border/40">
              <button
                onClick={() => setActiveTab("data-scientists")}
                className={cn(
                  "font-mono text-sm uppercase px-6 py-3 transition-colors",
                  activeTab === "data-scientists"
                    ? "text-foreground border-b-2 border-primary bg-primary/5"
                    : "text-foreground/60 hover:text-foreground/80"
                )}
              >
                Data Scientists
              </button>
              <button
                onClick={() => setActiveTab("models")}
                className={cn(
                  "font-mono text-sm uppercase px-6 py-3 transition-colors",
                  activeTab === "models"
                    ? "text-foreground border-b-2 border-primary bg-primary/5"
                    : "text-foreground/60 hover:text-foreground/80"
                )}
              >
                Models
              </button>
            </div>
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="font-mono text-sm px-10 py-2 bg-background/50 border border-border/40 rounded-lg focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-colors w-full md:w-64"
              />
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-black/80 border border-border/40 rounded-xl p-6 backdrop-blur-sm">
            <p className="font-mono text-xs text-foreground/60 uppercase mb-2">
              {activeTab === "data-scientists" ? "Staked Data Scientists" : "Staked Models"}
            </p>
            <p className="font-mono text-3xl font-bold text-foreground">
              {currentKPIs.totalStaked.toLocaleString()}
            </p>
          </div>
          <div className="bg-black/80 border border-border/40 rounded-xl p-6 backdrop-blur-sm">
            <p className="font-mono text-xs text-foreground/60 uppercase mb-2">
              Staked Tokens At Risk
            </p>
            <p className="font-mono text-3xl font-bold text-primary">
              {currentKPIs.totalNMR.toLocaleString()} TOKENS
            </p>
          </div>
          <div className="bg-black/80 border border-border/40 rounded-xl p-6 backdrop-blur-sm">
            <p className="font-mono text-xs text-foreground/60 uppercase mb-2">
              Avg 1Y Return
            </p>
            <p className="font-mono text-3xl font-bold text-[#10B981]">
              {currentKPIs.avgReturn.toFixed(2)}%
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-black/80 border border-border/40 rounded-xl backdrop-blur-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-background/30 border-b border-border/40">
                <tr>
                  <th className="font-mono text-xs text-foreground/60 uppercase px-6 py-4 text-left">RANK</th>
                  <th className="font-mono text-xs text-foreground/60 uppercase px-6 py-4 text-left">NAME</th>
                  <th className="font-mono text-xs text-foreground/60 uppercase px-6 py-4 text-right">
                    {activeTab === "data-scientists" ? "▼ MMC20" : "MMC20"}
                  </th>
                  <th className="font-mono text-xs text-foreground/60 uppercase px-6 py-4 text-right">CORR20</th>
                  <th className="font-mono text-xs text-foreground/60 uppercase px-6 py-4 text-right">MMC60</th>
                  <th className="font-mono text-xs text-foreground/60 uppercase px-6 py-4 text-right">CORR60</th>
                  <th className="font-mono text-xs text-foreground/60 uppercase px-6 py-4 text-right">STAKE TOKENS</th>
                  {activeTab === "data-scientists" ? (
                    <>
                      <th className="font-mono text-xs text-foreground/60 uppercase px-6 py-4 text-right">3M</th>
                      <th className="font-mono text-xs text-foreground/60 uppercase px-6 py-4 text-right">1Y</th>
                      <th className="font-mono text-xs text-foreground/60 uppercase px-6 py-4 text-right">ALL</th>
                    </>
                  ) : (
                    <>
                      <th className="font-mono text-xs text-foreground/60 uppercase px-6 py-4 text-right">1D</th>
                      <th className="font-mono text-xs text-foreground/60 uppercase px-6 py-4 text-right">3M</th>
                      <th className="font-mono text-xs text-foreground/60 uppercase px-6 py-4 text-right">1Y</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {activeTab === "data-scientists" ? (
                  filteredDataScientists.map((ds) => (
                    <tr key={ds.rank} className="border-b border-border/20 hover:bg-background/20 transition-colors">
                      <td className="font-mono text-sm text-foreground/80 px-6 py-4">{ds.rank}</td>
                      <td className="font-mono text-sm text-foreground/90 px-6 py-4 font-semibold">{ds.name}</td>
                      <td className="font-mono text-sm text-[#F97316] px-6 py-4 text-right">{ds.mmc20.toFixed(4)}</td>
                      <td className="font-mono text-sm text-foreground/80 px-6 py-4 text-right">{ds.corr20.toFixed(4)}</td>
                      <td className="font-mono text-sm text-[#F97316] px-6 py-4 text-right">{ds.mmc60.toFixed(4)}</td>
                      <td className="font-mono text-sm text-foreground/80 px-6 py-4 text-right">{ds.corr60.toFixed(4)}</td>
                      <td className="font-mono text-sm text-primary px-6 py-4 text-right">{ds.stake.toLocaleString()} TOKENS</td>
                      <td className="font-mono text-sm text-[#10B981] px-6 py-4 text-right">
                        {ds.return3m !== null ? `${ds.return3m.toFixed(1)}%` : "-"}
                      </td>
                      <td className="font-mono text-sm text-[#10B981] px-6 py-4 text-right">
                        {ds.return1y !== null ? `${ds.return1y.toFixed(1)}%` : "-"}
                      </td>
                      <td className="font-mono text-sm text-[#10B981] px-6 py-4 text-right">
                        {ds.returnAll !== null ? `${ds.returnAll.toFixed(1)}%` : "-"}
                      </td>
                    </tr>
                  ))
                ) : (
                  filteredModels.map((model) => (
                    <tr key={model.rank} className="border-b border-border/20 hover:bg-background/20 transition-colors">
                      <td className="font-mono text-sm text-foreground/80 px-6 py-4">{model.rank}</td>
                      <td className="font-mono text-sm text-foreground/90 px-6 py-4 font-semibold">{model.name}</td>
                      <td className="font-mono text-sm text-[#EF4444] px-6 py-4 text-right">{model.mmc20.toFixed(4)}</td>
                      <td className="font-mono text-sm text-foreground/80 px-6 py-4 text-right">{model.corr20.toFixed(4)}</td>
                      <td className="font-mono text-sm text-[#EF4444] px-6 py-4 text-right">{model.mmc60.toFixed(4)}</td>
                      <td className="font-mono text-sm text-foreground/80 px-6 py-4 text-right">{model.corr60.toFixed(4)}</td>
                      <td className="font-mono text-sm text-primary px-6 py-4 text-right">
                        {model.stake > 0 ? `${model.stake.toLocaleString()} TOKENS` : "-"}
                      </td>
                      <td className="font-mono text-sm text-[#EF4444] px-6 py-4 text-right">
                        {model.return1d !== null ? `${model.return1d.toFixed(2)}%` : "-"}
                      </td>
                      <td className="font-mono text-sm text-[#10B981] px-6 py-4 text-right">
                        {model.return3m !== null ? `${model.return3m.toFixed(1)}%` : "-"}
                      </td>
                      <td className="font-mono text-sm text-[#10B981] px-6 py-4 text-right">
                        {model.return1y !== null ? `${model.return1y.toFixed(1)}%` : "-"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

