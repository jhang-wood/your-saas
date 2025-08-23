"use client";

import { useState } from "react";
import { getSiteConfig } from "@/lib/config-loader";

const colorPresets = [
  { name: "Indigo", primary: "#6366f1", secondary: "#4f46e5" },
  { name: "Blue", primary: "#3b82f6", secondary: "#2563eb" },
  { name: "Purple", primary: "#a855f7", secondary: "#9333ea" },
  { name: "Pink", primary: "#ec4899", secondary: "#db2777" },
  { name: "Green", primary: "#10b981", secondary: "#059669" },
  { name: "Orange", primary: "#f97316", secondary: "#ea580c" },
];

export default function ThemePage() {
  const config = getSiteConfig();
  const [primaryColor, setPrimaryColor] = useState(config.theme.primaryColor);
  const [saveStatus, setSaveStatus] = useState<string>("");

  const applyPreset = (preset: typeof colorPresets[0]) => {
    setPrimaryColor(preset.primary);
  };

  const handleSave = () => {
    const currentConfig = JSON.parse(localStorage.getItem("siteConfig") || JSON.stringify(config));
    currentConfig.theme.primaryColor = primaryColor;
    localStorage.setItem("siteConfig", JSON.stringify(currentConfig));
    setSaveStatus("Theme saved successfully!");
    setTimeout(() => setSaveStatus(""), 3000);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Theme Settings</h1>
        <p className="mt-2 text-muted-foreground">
          Customize the appearance of your site
        </p>
      </div>

      <div className="max-w-4xl space-y-8">
        {/* Color Presets */}
        <div className="rounded-lg border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Color Presets</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {colorPresets.map((preset) => (
              <button
                key={preset.name}
                onClick={() => applyPreset(preset)}
                className="group rounded-lg border bg-background p-4 transition-all hover:shadow-md"
              >
                <div className="mb-3 flex items-center justify-center gap-2">
                  <div
                    className="h-8 w-8 rounded"
                    style={{ backgroundColor: preset.primary }}
                  />
                  <div
                    className="h-8 w-8 rounded"
                    style={{ backgroundColor: preset.secondary }}
                  />
                </div>
                <p className="text-sm font-medium">{preset.name}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Colors */}
        <div className="rounded-lg border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Custom Colors</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Primary Color</label>
              <div className="mt-1 flex items-center gap-4">
                <input
                  type="color"
                  className="h-12 w-24 rounded border"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                />
                <input
                  type="text"
                  className="flex-1 rounded-md border bg-background px-3 py-2"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Typography */}
        <div className="rounded-lg border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Typography</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Font Family</label>
              <select className="mt-1 w-full rounded-md border bg-background px-3 py-2">
                <option>Inter (Default)</option>
                <option>Roboto</option>
                <option>Open Sans</option>
                <option>Poppins</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Font Size</label>
              <select className="mt-1 w-full rounded-md border bg-background px-3 py-2">
                <option>Small</option>
                <option>Medium (Default)</option>
                <option>Large</option>
              </select>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="rounded-lg border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Preview</h2>
          <div className="space-y-4">
            <div
              className="rounded-lg p-4 text-white"
              style={{ backgroundColor: primaryColor }}
            >
              <h3 className="text-lg font-semibold">Primary Color</h3>
              <p className="text-sm opacity-90">This is how your primary color looks</p>
            </div>
            <div className="rounded-lg border bg-background p-4">
              <h3 className="text-lg font-semibold">Sample Text</h3>
              <p className="text-muted-foreground">
                This is how your regular text appears on the site.
              </p>
              <button
                className="mt-2 rounded px-4 py-2 text-sm font-medium text-white"
                style={{ backgroundColor: primaryColor }}
              >
                Sample Button
              </button>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleSave}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Save Theme Settings
          </button>
          {saveStatus && (
            <span className="text-sm text-green-600">{saveStatus}</span>
          )}
        </div>
      </div>
    </div>
  );
}