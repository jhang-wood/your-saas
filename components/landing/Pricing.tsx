import Link from "next/link";
import { Check } from "lucide-react";
import { SiteConfig } from "@/types/config";
import { cn } from "@/lib/utils";

interface PricingProps {
  config: SiteConfig;
}

export function Pricing({ config }: PricingProps) {
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Choose the perfect plan for your needs. Always flexible to scale
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-3">
          {config.pricing.map((plan, index) => (
            <div
              key={index}
              className={cn(
                "relative rounded-2xl border bg-card p-8 shadow-sm",
                plan.highlighted && "border-primary shadow-lg"
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-0 right-0 mx-auto w-32 rounded-full bg-primary px-3 py-1 text-center text-sm font-medium text-primary-foreground">
                  Most Popular
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold leading-8">
                  {plan.name}
                </h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {plan.description}
                </p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-sm font-semibold leading-6 text-muted-foreground">
                    {plan.period}
                  </span>
                </p>
                <Link
                  href="/signup"
                  className={cn(
                    "mt-6 block w-full rounded-md px-3 py-2 text-center text-sm font-semibold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                    plan.highlighted
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {plan.ctaText}
                </Link>
                <ul className="mt-8 space-y-3 text-sm leading-6 text-muted-foreground">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex gap-x-3">
                      <Check
                        className="h-5 w-5 flex-none text-primary"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}