import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { Pricing } from "@/components/landing/Pricing";
import { Footer } from "@/components/landing/Footer";
import { getSiteConfig } from "@/lib/config-loader";

export default function Home() {
  const config = getSiteConfig();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar config={config} />
      <main className="flex-1">
        <Hero config={config} />
        <Features config={config} />
        <Pricing config={config} />
      </main>
      <Footer config={config} />
    </div>
  );
}