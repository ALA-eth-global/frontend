"use client";

import Link from "next/link";
import Image from "next/image";
import { GL } from "./gl";
import { Pill } from "./pill";
import { Button } from "./ui/button";
import { useState } from "react";

export function Hero() {
  const [hovering, setHovering] = useState(false);
  return (
    <div className="flex flex-col h-svh justify-center">
      <GL hovering={hovering} />

      <div className="pb-8 pt-8 md:pt-12 text-center relative">
        <Pill className="mb-6">BETA RELEASE</Pill>
        <div className="flex justify-center mb-6">
          <Image
            src="/Gemini_Generated_Image_qe3q9yqe3q9yqe3q-removebg-preview.png"
            alt="+ALA"
            width={400}
            height={133}
            className="w-[250px] sm:w-[320px] md:w-[400px] h-auto"
            priority
          />
        </div>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-sentient">
          <i className="font-light">Autonomus Liquidity Agents</i>
        </h1>
        <p className="font-mono text-sm sm:text-base text-foreground/60 text-balance mt-8 max-w-[440px] mx-auto">
          AMM built by a network of data scientists
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 max-sm:hidden">
          <Link className="contents" href="/work-your-model">
            <Button
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
            >
              [Work your model]
            </Button>
          </Link>
          <Link className="contents" href="/provide-liquidity">
            <Button
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
            >
              [Provide liquidity]
            </Button>
          </Link>
        </div>
        <div className="flex flex-col items-center justify-center gap-4 mt-10 sm:hidden">
          <Link className="contents" href="/work-your-model">
            <Button
              size="sm"
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
            >
              [Work your model]
            </Button>
          </Link>
          <Link className="contents" href="/provide-liquidity">
            <Button
              size="sm"
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
            >
              [Provide liquidity]
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
