import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteConfig } from "@/types/config";

interface HeroProps {
  config: SiteConfig;
}

export function Hero({ config }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            {config.hero.title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {config.hero.subtitle}
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href={config.hero.ctaLink}
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              {config.hero.ctaText}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            {config.hero.secondaryCtaText && config.hero.secondaryCtaLink && (
              <Link
                href={config.hero.secondaryCtaLink}
                className="text-sm font-semibold leading-6 text-foreground hover:text-primary"
              >
                {config.hero.secondaryCtaText} <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary to-secondary opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
      </div>
      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" aria-hidden="true">
        <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-primary to-secondary opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]" />
      </div>
    </section>
  );
}