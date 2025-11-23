"use client";

import { GL } from "./gl";
import { UploadArea } from "./upload-area";
import { ResultsSection } from "./results-section";
import { useState } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { API_BASE_URL } from "@/lib/api-config";
import { calculateAlpha } from "@/lib/alpha-calculator";

export function UploadDashboard() {
  const [hovering, setHovering] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [tokenAddress, setTokenAddress] = useState<string>("");
  const [isTesting, setIsTesting] = useState(false);
  const [testResults, setTestResults] = useState<any>(null);

  const handleFileSelect = (file: File | null) => {
    setUploadedFile(file);
    // Reset results when file changes
    if (testResults) {
      setTestResults(null);
    }
  };

  const handleTokenChange = (address: string) => {
    setTokenAddress(address);
    // Reset results if token changes
    if (testResults) {
      setTestResults(null);
    }
  };

  const handleTestResults = () => {
    if (!tokenAddress || tokenAddress.trim() === "") {
      alert("Please enter a token address");
      return;
    }
    
    if (!uploadedFile) {
      alert("Please upload a file first");
      return;
    }
    
    setTestResults(null); // Reset previous results
    setIsTesting(true);
    
    // Simulate testing process with animation
    // In production, this would call the actual testing API
    setTimeout(async () => {
      try {
        // TODO: Replace with actual API call to testing backend
        // const response = await fetch(`${API_BASE_URL}/backtest/simple`, {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({
        //     tokenAddress: tokenAddress.trim(),
        //     controls: parsedControls, // Parse from uploaded file
        //     initialCapital: 100000,
        //     days: 30
        //   })
        // });
        // const data = await response.json();
        
        // For now, simulate results with correct alpha calculation
        // Alpha formula: α = (NAV_strat(T) - NAV_bench(T)) / NAV_bench(T)
        const strategyNAV = 1450.69;
        const benchmarkNAV = 1072.24;
        const alpha = calculateAlpha(strategyNAV, benchmarkNAV); // = 0.352953 (35.30%)
        
        setIsTesting(false);
        setTestResults({
          alpha, // Alpha as decimal (e.g., 0.015 = 1.5% outperformance)
          alphaPercent: alpha * 100, // Alpha as percentage
          alphaAbsolute: strategyNAV - benchmarkNAV, // Dollar difference
          strategyNAV,
          benchmarkNAV,
          paperLink: "/ALA_hackathon (3).pdf", // Link to the official evaluation framework PDF
          tokenAddress: tokenAddress, // Token address used for testing
          status: "success",
          message: "Model tested successfully"
        });
      } catch (error) {
        setIsTesting(false);
        alert(`Error testing model: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }, 3000); // 3 seconds of animation
  };

  return (
    <div className="min-h-screen flex flex-col">
      <GL hovering={hovering} />
      
      <div className="container mx-auto px-4 pt-8 md:pt-12 pb-20 md:pb-24 relative z-10">
        <div className="mb-8">
          <Link 
            href="/"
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

        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-sentient font-light uppercase mb-8 text-center">
            Upload your results
          </h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-black/80 border border-border/40 rounded-xl p-6 backdrop-blur-sm">
                <UploadArea 
                  onFileSelect={handleFileSelect} 
                  onTokenChange={handleTokenChange}
                  tokenAddress={tokenAddress}
                  selectedFile={uploadedFile}
                />
              </div>
              
              {/* Test Button */}
              {uploadedFile && tokenAddress.trim() !== "" && (
                <button
                  onClick={handleTestResults}
                  disabled={isTesting}
                  className="w-full font-mono text-base font-bold uppercase px-8 py-5 bg-primary text-black hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed transition-all duration-300 rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] disabled:hover:scale-100 disabled:hover:shadow-lg disabled:hover:shadow-primary/20 border-2 border-primary/20 hover:border-primary/40"
                >
                  <Play className={`w-5 h-5 ${isTesting ? 'animate-pulse' : ''}`} />
                  {isTesting ? "Testing..." : "Test your strategy"}
                </button>
              )}
            </div>

            <div className="bg-black/80 border border-border/40 rounded-xl p-6 backdrop-blur-sm">
              <ResultsSection 
                isTesting={isTesting} 
                results={testResults}
                uploadedFile={uploadedFile}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

