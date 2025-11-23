"use client";

import { GL } from "./gl";
import { useState } from "react";
import Link from "next/link";

export function DocumentationDashboard() {
  const [hovering, setHovering] = useState(false);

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

        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-sentient font-light uppercase mb-4">
            Our Documentation
          </h1>
          <div className="border border-border/40 rounded-xl p-12 bg-background/30 backdrop-blur-sm text-center">
            <p className="font-mono text-sm text-foreground/60">
              Documentation coming soon...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

