import Link from "next/link";
import Image from "next/image";
import { MobileMenu } from "./mobile-menu";

export const Header = () => {
  return (
    <div className="relative z-50 pt-8 md:pt-14 w-full">
      <header className="flex items-center justify-between container">
        <Link href="/">
          <Image
            src="/Gemini_Generated_Image_r6k33vr6k33vr6k3-removebg-preview.png"
            alt="ALA Logo"
            width={80}
            height={80}
            className="w-[60px] md:w-[80px] h-auto"
            priority
          />
        </Link>
        <nav className="flex max-lg:hidden absolute left-1/2 -translate-x-1/2 items-center justify-center gap-x-10">
          <Link
            className="uppercase inline-block font-mono text-foreground/60 hover:text-foreground/100 duration-150 transition-colors ease-out"
            href="/work-your-model"
          >
            Work your model
          </Link>
          <Link
            className="uppercase inline-block font-mono text-foreground/60 hover:text-foreground/100 duration-150 transition-colors ease-out"
            href="/provide-liquidity"
          >
            Provide liquidity
          </Link>
          <Link
            className="uppercase inline-block font-mono text-foreground/60 hover:text-foreground/100 duration-150 transition-colors ease-out"
            href="/leaderboard"
          >
            Leaderboard
          </Link>
          <Link
            className="uppercase inline-block font-mono text-foreground/60 hover:text-foreground/100 duration-150 transition-colors ease-out"
            href="/documentation"
          >
            Documentation
          </Link>
        </nav>
        <MobileMenu />
      </header>
    </div>
  );
};
