import { Zap, Settings, TrendingUp, Code, Star, Shield, LucideIcon } from "lucide-react";
import { SiteConfig } from "@/types/config";

interface FeaturesProps {
  config: SiteConfig;
}

const iconMap: { [key: string]: LucideIcon } = {
  Zap,
  Settings,
  TrendingUp,
  Code,
  Star,
  Shield,
};

export function Features({ config }: FeaturesProps) {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to build your SaaS
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Powerful features to help you launch faster and scale effortlessly
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
            {config.features.map((feature, index) => {
              const IconComponent = iconMap[feature.icon] || Code;
              return (
                <div
                  key={index}
                  className="relative rounded-2xl border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                  </div>
                  <p className="mt-4 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}