"use client";

import { GL } from "./gl";
import { UserPools } from "./user-pools";
import { TopPools } from "./top-pools";
import { useState } from "react";
import Link from "next/link";
import { Button } from "./ui/button";

export function LiquidityDashboard() {
  const [hovering, setHovering] = useState(false);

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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Left Section - User Pools */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl md:text-4xl font-sentient font-light uppercase">
                Pool
              </h2>
            </div>
            <UserPools />
          </div>

          {/* Right Section - Top Pools & Learn */}
          <div className="space-y-6">
            <TopPools />
          </div>
        </div>
      </div>
    </div>
  );
}

