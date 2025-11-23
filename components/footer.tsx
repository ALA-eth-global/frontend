import Link from "next/link";
import Image from "next/image";

export const Footer = () => {
  const mainSections = [
    { name: "Work your model", href: "/work-your-model" },
    { name: "Provide liquidity", href: "/provide-liquidity" },
    { name: "Documentation", href: "/documentation" },
  ];

  return (
    <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <Image
              src="/Gemini_Generated_Image_uqqmuouqqmuouqqm.png"
              alt="ALA Logo"
              width={120}
              height={40}
              className="w-[100px] md:w-[120px] h-auto"
            />
            <div className="space-y-2">
              <p className="font-mono text-sm text-foreground/60 max-w-xs">
                Autonomus Liquidity Agents
              </p>
              <p className="font-mono text-xs text-foreground/40 max-w-xs">
                AMM built by a network of data scientists
              </p>
            </div>
          </div>

          {/* Navigation Sections */}
          <div>
            <h3 className="font-mono uppercase text-sm text-foreground/80 mb-6">
              Navigation
            </h3>
            <nav className="flex flex-col space-y-4">
              {mainSections.map((section) => (
                <Link
                  key={section.name}
                  href={section.href}
                  className="font-mono text-sm text-foreground/60 hover:text-foreground/100 duration-150 transition-colors ease-out uppercase"
                >
                  {section.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Quick Actions */}
          <div>
            <h3 className="font-mono uppercase text-sm text-foreground/80 mb-6">
              Quick Actions
            </h3>
            <nav className="flex flex-col space-y-4">
              <Link
                href="/get-your-data"
                className="font-mono text-sm text-primary hover:text-primary/80 duration-150 transition-colors ease-out uppercase"
              >
                Get your data
              </Link>
              <Link
                href="/test-your-model"
                className="font-mono text-sm text-primary hover:text-primary/80 duration-150 transition-colors ease-out uppercase"
              >
                Test your model
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/40">
          <p className="font-mono text-xs text-foreground/40 text-center">
            © {new Date().getFullYear()} ALA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

