import { SiteConfig } from "@/types/config";
import siteConfig from "@/config/site.config.json";

export function getSiteConfig(): SiteConfig {
  return siteConfig as SiteConfig;
}

export async function updateSiteConfig(newConfig: Partial<SiteConfig>): Promise<void> {
  // In a real application, this would save to a database or file system
  // For now, we'll just merge with the current config in memory
  Object.assign(siteConfig, newConfig);
}