"use client";

import { GL } from "./gl";
import { useState } from "react";
import Link from "next/link";
import { Database, FileText, TestTube } from "lucide-react";

export function WorkModelDashboard() {
  const [hovering, setHovering] = useState(false);

  const cards = [
    {
      id: "get-data",
      title: "Get your data",
      description: "Search pools and download transaction history, mint/burn data, and APY/TVL metrics",
      icon: Database,
      href: "/get-your-data",
    },
    {
      id: "documentation",
      title: "Our documentation",
      description: "Learn how to use our platform and integrate with our APIs",
      icon: FileText,
      href: "/documentation",
    },
    {
      id: "test-model",
      title: "Test your model",
      description: "Upload and test your machine learning model with our evaluation system",
      icon: TestTube,
      href: "/test-your-model",
    },
  ];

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

        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-sentient font-light uppercase mb-4 text-center">
            Work your model
          </h1>
          <p className="font-mono text-sm text-foreground/60 text-center mb-12 max-w-2xl mx-auto">
            Choose an option to get started with your model
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.id}
                  href={card.href}
                  className="border border-border/40 rounded-xl p-8 hover:border-border/60 transition-colors bg-background/30 backdrop-blur-sm flex flex-col items-center text-center space-y-4 group"
                  onMouseEnter={() => setHovering(true)}
                  onMouseLeave={() => setHovering(false)}
                >
                  <div className="p-4 rounded-lg bg-background/50 border border-border/40 group-hover:border-primary/50 transition-colors">
                    <Icon className="w-8 h-8 text-foreground/60 group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-mono text-lg font-semibold text-foreground/90 uppercase">
                    {card.title}
                  </h3>
                  <p className="font-mono text-xs text-foreground/60">
                    {card.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

