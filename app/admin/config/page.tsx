"use client";

import { useState } from "react";
import { getSiteConfig } from "@/lib/config-loader";
import { SiteConfig } from "@/types/config";

export default function ConfigPage() {
  const [config, setConfig] = useState<SiteConfig>(getSiteConfig());
  const [saveStatus, setSaveStatus] = useState<string>("");

  const handleInputChange = (path: string, value: string | boolean) => {
    const keys = path.split(".");
    const newConfig = { ...config };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let current: Record<string, any> = newConfig as Record<string, any>;
    
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    
    current[keys[keys.length - 1]] = value;
    setConfig(newConfig);
  };

  const handleSave = () => {
    // In a real app, this would save to a database or file
    localStorage.setItem("siteConfig", JSON.stringify(config));
    setSaveStatus("Configuration saved successfully!");
    setTimeout(() => setSaveStatus(""), 3000);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Site Configuration</h1>
        <p className="mt-2 text-muted-foreground">
          Edit your site&apos;s basic settings
        </p>
      </div>

      <div className="max-w-2xl space-y-8">
        {/* Site Settings */}
        <div className="rounded-lg border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Site Information</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Site Name</label>
              <input
                type="text"
                className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                value={config.site.name}
                onChange={(e) => handleInputChange("site.name", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Site Description</label>
              <textarea
                className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                rows={3}
                value={config.site.description}
                onChange={(e) => handleInputChange("site.description", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Logo URL</label>
              <input
                type="text"
                className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                value={config.site.logo}
                onChange={(e) => handleInputChange("site.logo", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Hero Settings */}
        <div className="rounded-lg border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Hero Section</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Hero Title</label>
              <input
                type="text"
                className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                value={config.hero.title}
                onChange={(e) => handleInputChange("hero.title", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Hero Subtitle</label>
              <textarea
                className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                rows={2}
                value={config.hero.subtitle}
                onChange={(e) => handleInputChange("hero.subtitle", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">CTA Button Text</label>
              <input
                type="text"
                className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                value={config.hero.ctaText}
                onChange={(e) => handleInputChange("hero.ctaText", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">CTA Button Link</label>
              <input
                type="text"
                className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                value={config.hero.ctaLink}
                onChange={(e) => handleInputChange("hero.ctaLink", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Theme Settings */}
        <div className="rounded-lg border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Theme Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Primary Color</label>
              <div className="mt-1 flex items-center gap-2">
                <input
                  type="color"
                  className="h-10 w-20 rounded border"
                  value={config.theme.primaryColor}
                  onChange={(e) => handleInputChange("theme.primaryColor", e.target.value)}
                />
                <input
                  type="text"
                  className="flex-1 rounded-md border bg-background px-3 py-2"
                  value={config.theme.primaryColor}
                  onChange={(e) => handleInputChange("theme.primaryColor", e.target.value)}
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="darkMode"
                checked={config.theme.darkMode}
                onChange={(e) => handleInputChange("theme.darkMode", e.target.checked)}
                className="h-4 w-4"
              />
              <label htmlFor="darkMode" className="text-sm font-medium">
                Enable Dark Mode
              </label>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleSave}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Save Configuration
          </button>
          {saveStatus && (
            <span className="text-sm text-green-600">{saveStatus}</span>
          )}
        </div>
      </div>
    </div>
  );
}