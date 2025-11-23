"use client";

import { GL } from "./gl";
import { useState } from "react";
import Link from "next/link";
import { Search, Download, Sparkles, Loader2, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { API_BASE_URL } from "@/lib/api-config";

export function GetDataDashboard() {
  const [hovering, setHovering] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<any>(null);
  const [naturalLanguageQuery, setNaturalLanguageQuery] = useState("");
  const [tokenAddressForProcess, setTokenAddressForProcess] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isProcessModalOpen, setIsProcessModalOpen] = useState(false);
  const [processedData, setProcessedData] = useState<any>(null);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    try {
      // First, verify the token exists by checking recent swaps
      const response = await fetch(`${API_BASE_URL}/api/recent-swaps?tokenAddress=${encodeURIComponent(searchQuery.trim())}`);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to fetch data' }));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      setIsSearching(false);
      setSearchResults({
        poolAddress: data.pool_address,
        poolName: `${data.pool_info.pair} - ${data.pool_info.fee_tier}`,
        tokenSymbol: data.token_symbol,
        tokenAddress: data.token_address,
        poolInfo: data.pool_info,
        hasData: true,
      });
    } catch (error: any) {
      setIsSearching(false);
      alert(`Error searching for token: ${error.message}`);
      console.error('Search error:', error);
    }
  };

  const handleDownload = async (type: string) => {
    if (!searchQuery.trim() || !searchResults) return;
    
    try {
      const days = 1; // Default to 1 day, can be made configurable later
      
      // Map type to endpoint
      const endpointMap: Record<string, string> = {
        'swaps': '/api/csv/swaps',
        'lp-actions': '/api/csv/lp-actions',
        'pool-stats': '/api/csv/pool-stats',
        'positions': '/api/csv/positions',
        'collects': '/api/csv/collects',
        'ticks': '/api/csv/ticks'
      };
      
      const endpoint = endpointMap[type];
      if (!endpoint) {
        throw new Error(`Unknown download type: ${type}`);
      }
      
      const response = await fetch(
        `${API_BASE_URL}${endpoint}?tokenAddress=${encodeURIComponent(searchQuery.trim())}&days=${days}`
      );
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to download data' }));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }
      
      // Get the filename from Content-Disposition header or create a default one
      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = `${type}_${searchQuery.substring(0, 8)}_${days}days.csv`;
      
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="(.+)"/);
        if (filenameMatch) {
          filename = filenameMatch[1];
        }
      }
      
      // Create blob and download
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error: any) {
      alert(`Error downloading ${type} data: ${error.message}`);
      console.error('Download error:', error);
    }
  };

  const handleReset = () => {
    setSearchQuery("");
    setSearchResults(null);
    setNaturalLanguageQuery("");
  };

  const handleProcessData = async () => {
    if (!naturalLanguageQuery.trim() || !tokenAddressForProcess.trim()) return;
    
    setIsProcessing(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/processed-data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tokenAddress: tokenAddressForProcess.trim(),
          query: naturalLanguageQuery.trim(),
        }),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to process data' }));
        throw new Error(errorData.error || errorData.details || `HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      setIsProcessing(false);
      setProcessedData({
        query: data.user_query,
        tokenAddress: data.token_address,
        poolAddress: data.pool_address,
        sql: data.generated_sql,
        rowCount: data.row_count,
        data: data.data,
        metadata: data.metadata,
        timestamp: Date.now(),
      });
      setIsProcessModalOpen(false);
      setNaturalLanguageQuery("");
      setTokenAddressForProcess("");
    } catch (error: any) {
      setIsProcessing(false);
      alert(`Error processing data: ${error.message}`);
      console.error('Process data error:', error);
    }
  };

  const handleDownloadProcessedData = (type: string) => {
    if (!processedData) return;
    
    // Create JSON file with the processed data
    const content = JSON.stringify({
      query: processedData.query,
      tokenAddress: processedData.tokenAddress,
      poolAddress: processedData.poolAddress,
      generatedSQL: processedData.sql,
      rowCount: processedData.rowCount,
      data: processedData.data,
      metadata: processedData.metadata,
      timestamp: new Date(processedData.timestamp).toISOString(),
    }, null, 2);
    
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `processed-data-${processedData.tokenAddress.substring(0, 8)}-${processedData.timestamp}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <GL hovering={hovering} />
      
      <div className="container mx-auto px-4 pt-8 md:pt-12 pb-20 md:pb-24 relative z-10">
        <div className="mb-8">
          <Link 
            href="/work-your-model"
            className="inline-block"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            <button
              className="font-mono text-sm text-foreground/60 hover:text-foreground/100 transition-colors duration-150 ease-out uppercase px-3 py-2 cursor-pointer relative z-10"
            >
              ← Back
            </button>
          </Link>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-sentient font-light uppercase mb-4">
              Get your data
            </h1>
            <p className="font-mono text-sm text-foreground/60">
              Search for a token by address to download historical data
            </p>
          </div>

          {/* Search and Processed Data Sections */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4">
            {/* Search Section */}
            <div className="border border-border/40 rounded-xl p-6 bg-background/30 backdrop-blur-sm space-y-4">
              <div>
                <label className="font-mono text-xs text-foreground/60 uppercase mb-2 block">
                  Token Address
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !searchResults && handleSearch()}
                    placeholder="Enter token address"
                    disabled={!!searchResults}
                    className="flex-1 font-mono text-sm px-4 py-3 border border-border/40 rounded-lg bg-background/50 focus:outline-none focus:border-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                  {searchResults ? (
                    <button
                      onClick={handleReset}
                      className="font-mono text-sm px-6 py-3 border border-border/40 rounded-lg hover:border-border/60 transition-colors bg-background/50 hover:bg-background/70 text-foreground/90 font-semibold uppercase flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Reset
                    </button>
                  ) : (
                    <button
                      onClick={handleSearch}
                      disabled={isSearching || !searchQuery.trim()}
                      className="font-mono text-sm px-6 py-3 border border-primary rounded-lg hover:border-primary/80 transition-colors bg-primary/10 hover:bg-primary/20 text-primary font-semibold uppercase disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {isSearching ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Searching...
                        </>
                      ) : (
                        <>
                          <Search className="w-4 h-4" />
                          Search
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Processed Data Section */}
            <div className="border border-border/40 rounded-xl p-6 bg-background/30 backdrop-blur-sm">
              <div className="space-y-4">
                <div>
                  <label className="font-mono text-xs text-foreground/60 uppercase mb-2 block invisible">
                    Processed Data
                  </label>
                  <button
                    onClick={() => setIsProcessModalOpen(true)}
                    className="font-mono text-sm px-6 py-3 border-2 border-primary rounded-lg hover:border-primary/80 transition-colors bg-primary/20 hover:bg-primary/30 text-primary font-bold uppercase flex items-center gap-2 whitespace-nowrap w-full justify-center"
                  >
                    <Sparkles className="w-4 h-4" />
                    Processed Data
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Download Files Section */}
          {searchResults && (
            <div className="border border-border/40 rounded-xl p-6 bg-background/30 backdrop-blur-sm space-y-4">
              <h2 className="font-mono text-lg font-semibold text-foreground/90 uppercase">
                Available Downloads
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <button
                  onClick={() => handleDownload("swaps")}
                  className="flex items-center justify-between p-4 border border-border/40 rounded-lg hover:border-border/60 transition-colors bg-background/50"
                >
                  <div className="flex items-center gap-3">
                    <Download className="w-5 h-5 text-primary" />
                    <div className="text-left">
                      <p className="font-mono text-sm font-semibold text-foreground/90">
                        Swaps
                      </p>
                      <p className="font-mono text-xs text-foreground/60">
                        swaps.csv
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => handleDownload("lp-actions")}
                  className="flex items-center justify-between p-4 border border-border/40 rounded-lg hover:border-border/60 transition-colors bg-background/50"
                >
                  <div className="flex items-center gap-3">
                    <Download className="w-5 h-5 text-primary" />
                    <div className="text-left">
                      <p className="font-mono text-sm font-semibold text-foreground/90">
                        LP Actions
                      </p>
                      <p className="font-mono text-xs text-foreground/60">
                        lp_actions.csv
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => handleDownload("pool-stats")}
                  className="flex items-center justify-between p-4 border border-border/40 rounded-lg hover:border-border/60 transition-colors bg-background/50"
                >
                  <div className="flex items-center gap-3">
                    <Download className="w-5 h-5 text-primary" />
                    <div className="text-left">
                      <p className="font-mono text-sm font-semibold text-foreground/90">
                        Pool Stats
                      </p>
                      <p className="font-mono text-xs text-foreground/60">
                        pool_stats.csv
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => handleDownload("positions")}
                  className="flex items-center justify-between p-4 border border-border/40 rounded-lg hover:border-border/60 transition-colors bg-background/50"
                >
                  <div className="flex items-center gap-3">
                    <Download className="w-5 h-5 text-primary" />
                    <div className="text-left">
                      <p className="font-mono text-sm font-semibold text-foreground/90">
                        Positions
                      </p>
                      <p className="font-mono text-xs text-foreground/60">
                        positions.csv
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => handleDownload("collects")}
                  className="flex items-center justify-between p-4 border border-border/40 rounded-lg hover:border-border/60 transition-colors bg-background/50"
                >
                  <div className="flex items-center gap-3">
                    <Download className="w-5 h-5 text-primary" />
                    <div className="text-left">
                      <p className="font-mono text-sm font-semibold text-foreground/90">
                        Collects
                      </p>
                      <p className="font-mono text-xs text-foreground/60">
                        collects.csv
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => handleDownload("ticks")}
                  className="flex items-center justify-between p-4 border border-border/40 rounded-lg hover:border-border/60 transition-colors bg-background/50"
                >
                  <div className="flex items-center gap-3">
                    <Download className="w-5 h-5 text-primary" />
                    <div className="text-left">
                      <p className="font-mono text-sm font-semibold text-foreground/90">
                        Ticks
                      </p>
                      <p className="font-mono text-xs text-foreground/60">
                        ticks.csv
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Processed Data Download Section */}
          {processedData && (
            <div className="border border-border/40 rounded-xl p-6 bg-background/30 backdrop-blur-sm space-y-4">
              <h2 className="font-mono text-lg font-semibold text-foreground/90 uppercase">
                Processed Data Ready
              </h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="font-mono text-xs text-foreground/60 uppercase">Token Address/Name:</p>
                  <p className="font-mono text-sm text-foreground/90 bg-background/50 border border-border/40 rounded-lg p-3">
                    {processedData.tokenAddress}
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="font-mono text-xs text-foreground/60 uppercase">User Query:</p>
                  <p className="font-mono text-sm text-foreground/90 bg-background/50 border border-border/40 rounded-lg p-3">
                    "{processedData.query}"
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="font-mono text-xs text-foreground/60 uppercase">Generated SQL:</p>
                  <pre className="font-mono text-xs text-foreground/80 bg-background/50 border border-border/40 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap">
                    {processedData.sql}
                  </pre>
                </div>
                {processedData.rowCount !== undefined && (
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-foreground/60 uppercase">Results:</p>
                    <p className="font-mono text-sm text-foreground/90 bg-background/50 border border-border/40 rounded-lg p-3">
                      {processedData.rowCount} row{processedData.rowCount !== 1 ? 's' : ''} returned
                    </p>
                  </div>
                )}
                <div>
                  <h3 className="font-mono text-sm font-semibold text-foreground/90 uppercase mb-4">
                    Available Downloads
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                    <button
                      onClick={() => handleDownloadProcessedData("data")}
                      className="flex items-center justify-between p-4 border border-border/40 rounded-lg hover:border-border/60 transition-colors bg-background/50"
                    >
                      <div className="flex items-center gap-3">
                        <Download className="w-5 h-5 text-primary" />
                        <div className="text-left">
                          <p className="font-mono text-sm font-semibold text-foreground/90">
                            Download Processed Data
                          </p>
                          <p className="font-mono text-xs text-foreground/60">
                            JSON file with query results ({processedData.rowCount || 0} rows)
                          </p>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Processed Data Modal */}
      {isProcessModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => !isProcessing && setIsProcessModalOpen(false)}
          />
          <div className="relative bg-black/90 border border-border/40 rounded-xl p-8 max-w-2xl w-full space-y-6 z-10">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-xl font-semibold text-foreground/90 uppercase flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Processed Data
              </h2>
              <button
                onClick={() => !isProcessing && setIsProcessModalOpen(false)}
                disabled={isProcessing}
                className="p-2 hover:bg-background/50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="font-mono text-xs text-foreground/60 uppercase mb-2 block">
                  Token Address
                </label>
                <input
                  type="text"
                  value={tokenAddressForProcess}
                  onChange={(e) => setTokenAddressForProcess(e.target.value)}
                  placeholder="Enter token address"
                  disabled={isProcessing}
                  className="w-full font-mono text-sm px-4 py-3 border border-border/40 rounded-lg bg-background/50 focus:outline-none focus:border-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
              <div>
                <label className="font-mono text-xs text-foreground/60 uppercase mb-2 block">
                  Natural Language Query
                </label>
                <textarea
                  value={naturalLanguageQuery}
                  onChange={(e) => setNaturalLanguageQuery(e.target.value)}
                  placeholder="Example: Show me all pools with TVL above $1M in the last 30 days"
                  onKeyDown={(e) => e.key === 'Enter' && e.ctrlKey && handleProcessData()}
                  disabled={isProcessing}
                  className="w-full font-mono text-sm px-4 py-3 border border-border/40 rounded-lg bg-background/50 focus:outline-none focus:border-primary transition-colors min-h-[150px] resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <p className="font-mono text-xs text-foreground/40 mt-2">
                  Press Ctrl+Enter to process
                </p>
              </div>

              <div className="flex justify-end gap-4">
                <button
                  onClick={() => {
                    setIsProcessModalOpen(false);
                    setNaturalLanguageQuery("");
                    setTokenAddressForProcess("");
                  }}
                  disabled={isProcessing}
                  className="font-mono text-sm px-6 py-3 border border-border/40 rounded-lg hover:border-border/60 transition-colors bg-background/50 hover:bg-background/70 text-foreground/90 font-semibold uppercase disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  onClick={handleProcessData}
                  disabled={isProcessing || !naturalLanguageQuery.trim() || !tokenAddressForProcess.trim()}
                  className="font-mono text-sm px-6 py-3 border-2 border-primary rounded-lg hover:border-primary/80 transition-colors bg-primary/20 hover:bg-primary/30 text-primary font-bold uppercase disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Processed Data
                    </>
                  )}
                </button>
              </div>

              {isProcessing && (
                <div className="space-y-2 pt-4 border-t border-border/40">
                  <p className="font-mono text-xs text-foreground/60">
                    Generating SQL query with OpenAI...
                  </p>
                  <p className="font-mono text-xs text-foreground/60">
                    Executing query on AMP...
                  </p>
                  <p className="font-mono text-xs text-foreground/60">
                    Processing results...
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

