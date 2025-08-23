"use client";

import { useState, useEffect } from "react";
import { Monitor, Tablet, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

type DeviceType = "desktop" | "tablet" | "mobile";

const devices = {
  desktop: { width: "100%", height: "100%", icon: Monitor },
  tablet: { width: "768px", height: "1024px", icon: Tablet },
  mobile: { width: "375px", height: "667px", icon: Smartphone },
};

export default function PreviewPage() {
  const [device, setDevice] = useState<DeviceType>("desktop");
  const [previewUrl, setPreviewUrl] = useState("/");

  useEffect(() => {
    // Load any saved config from localStorage
    const savedConfig = localStorage.getItem("siteConfig");
    if (savedConfig) {
      // In a real app, we would apply this config to the preview
      console.log("Loaded saved config:", JSON.parse(savedConfig));
    }
  }, []);

  return (
    <div className="flex h-screen flex-col">
      <div className="border-b bg-card p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Live Preview</h1>
          <div className="flex items-center gap-4">
            <div className="flex rounded-lg border bg-background p-1">
              {Object.entries(devices).map(([key, value]) => {
                const Icon = value.icon;
                return (
                  <button
                    key={key}
                    onClick={() => setDevice(key as DeviceType)}
                    className={cn(
                      "rounded px-3 py-1.5 text-sm font-medium transition-colors",
                      device === key
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                );
              })}
            </div>
            <select
              value={previewUrl}
              onChange={(e) => setPreviewUrl(e.target.value)}
              className="rounded-md border bg-background px-3 py-1.5 text-sm"
            >
              <option value="/">Home Page</option>
              <option value="/admin">Admin Dashboard</option>
            </select>
          </div>
        </div>
      </div>
      <div className="flex-1 bg-muted/30 p-4">
        <div className="flex h-full items-center justify-center">
          <div
            className={cn(
              "overflow-hidden rounded-lg border bg-background shadow-xl transition-all",
              device === "desktop" ? "h-full w-full" : "mx-auto"
            )}
            style={{
              width: device === "desktop" ? "100%" : devices[device].width,
              height: device === "desktop" ? "100%" : devices[device].height,
            }}
          >
            <iframe
              src={previewUrl}
              className="h-full w-full"
              title="Site Preview"
            />
          </div>
        </div>
      </div>
    </div>
  );
}