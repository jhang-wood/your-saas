export interface SiteConfig {
  site: {
    name: string;
    logo: string;
    description: string;
  };
  theme: {
    primaryColor: string;
    darkMode: boolean;
  };
  hero: {
    title: string;
    subtitle: string;
    ctaText: string;
    ctaLink: string;
    secondaryCtaText?: string;
    secondaryCtaLink?: string;
  };
  features: Feature[];
  pricing: PricingPlan[];
  footer: {
    copyright: string;
    links: FooterSection[];
  };
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  ctaText: string;
}

export interface FooterSection {
  title: string;
  items: FooterLink[];
}

export interface FooterLink {
  label: string;
  href: string;
}