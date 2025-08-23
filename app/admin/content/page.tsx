"use client";

import { useState } from "react";
import { getSiteConfig } from "@/lib/config-loader";
import { SiteConfig, Feature, PricingPlan } from "@/types/config";
import { Plus, Trash2 } from "lucide-react";

export default function ContentPage() {
  const [config, setConfig] = useState<SiteConfig>(getSiteConfig());
  const [saveStatus, setSaveStatus] = useState<string>("");

  const handleFeatureChange = (index: number, field: keyof Feature, value: string) => {
    const newFeatures = [...config.features];
    newFeatures[index] = { ...newFeatures[index], [field]: value };
    setConfig({ ...config, features: newFeatures });
  };

  const addFeature = () => {
    const newFeature: Feature = {
      title: "New Feature",
      description: "Feature description",
      icon: "Star",
    };
    setConfig({ ...config, features: [...config.features, newFeature] });
  };

  const removeFeature = (index: number) => {
    const newFeatures = config.features.filter((_, i) => i !== index);
    setConfig({ ...config, features: newFeatures });
  };

  const handlePricingChange = (index: number, field: keyof PricingPlan, value: string | boolean) => {
    const newPricing = [...config.pricing];
    newPricing[index] = { ...newPricing[index], [field]: value };
    setConfig({ ...config, pricing: newPricing });
  };

  const handlePricingFeatureChange = (planIndex: number, featureIndex: number, value: string) => {
    const newPricing = [...config.pricing];
    newPricing[planIndex].features[featureIndex] = value;
    setConfig({ ...config, pricing: newPricing });
  };

  const addPricingFeature = (planIndex: number) => {
    const newPricing = [...config.pricing];
    newPricing[planIndex].features.push("New feature");
    setConfig({ ...config, pricing: newPricing });
  };

  const removePricingFeature = (planIndex: number, featureIndex: number) => {
    const newPricing = [...config.pricing];
    newPricing[planIndex].features = newPricing[planIndex].features.filter((_, i) => i !== featureIndex);
    setConfig({ ...config, pricing: newPricing });
  };

  const handleSave = () => {
    localStorage.setItem("siteConfig", JSON.stringify(config));
    setSaveStatus("Content saved successfully!");
    setTimeout(() => setSaveStatus(""), 3000);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Content Editor</h1>
        <p className="mt-2 text-muted-foreground">
          Manage features and pricing content
        </p>
      </div>

      <div className="max-w-4xl space-y-8">
        {/* Features Section */}
        <div className="rounded-lg border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Features</h2>
            <button
              onClick={addFeature}
              className="flex items-center gap-2 rounded-md bg-primary px-3 py-1 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              <Plus className="h-4 w-4" />
              Add Feature
            </button>
          </div>
          <div className="space-y-4">
            {config.features.map((feature, index) => (
              <div key={index} className="rounded-lg border bg-background p-4">
                <div className="mb-4 flex items-start justify-between">
                  <h3 className="font-medium">Feature {index + 1}</h3>
                  <button
                    onClick={() => removeFeature(index)}
                    className="text-destructive hover:text-destructive/80"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium">Title</label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                      value={feature.title}
                      onChange={(e) => handleFeatureChange(index, "title", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Description</label>
                    <textarea
                      className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                      rows={2}
                      value={feature.description}
                      onChange={(e) => handleFeatureChange(index, "description", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Icon Name</label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                      value={feature.icon}
                      onChange={(e) => handleFeatureChange(index, "icon", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Section */}
        <div className="rounded-lg border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Pricing Plans</h2>
          <div className="space-y-6">
            {config.pricing.map((plan, planIndex) => (
              <div key={planIndex} className="rounded-lg border bg-background p-4">
                <div className="mb-4">
                  <h3 className="font-medium">Plan {planIndex + 1}</h3>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium">Plan Name</label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                      value={plan.name}
                      onChange={(e) => handlePricingChange(planIndex, "name", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Price</label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                      value={plan.price}
                      onChange={(e) => handlePricingChange(planIndex, "price", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Period</label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                      value={plan.period}
                      onChange={(e) => handlePricingChange(planIndex, "period", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">CTA Text</label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                      value={plan.ctaText}
                      onChange={(e) => handlePricingChange(planIndex, "ctaText", e.target.value)}
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-sm font-medium">Description</label>
                  <textarea
                    className="mt-1 w-full rounded-md border bg-background px-3 py-2"
                    rows={2}
                    value={plan.description}
                    onChange={(e) => handlePricingChange(planIndex, "description", e.target.value)}
                  />
                </div>
                <div className="mt-4">
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-sm font-medium">Features</label>
                    <button
                      onClick={() => addPricingFeature(planIndex)}
                      className="flex items-center gap-1 text-sm text-primary hover:text-primary/80"
                    >
                      <Plus className="h-3 w-3" />
                      Add
                    </button>
                  </div>
                  <div className="space-y-2">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <input
                          type="text"
                          className="flex-1 rounded-md border bg-background px-3 py-1 text-sm"
                          value={feature}
                          onChange={(e) => handlePricingFeatureChange(planIndex, featureIndex, e.target.value)}
                        />
                        <button
                          onClick={() => removePricingFeature(planIndex, featureIndex)}
                          className="text-destructive hover:text-destructive/80"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={`highlighted-${planIndex}`}
                    checked={plan.highlighted}
                    onChange={(e) => handlePricingChange(planIndex, "highlighted", e.target.checked)}
                    className="h-4 w-4"
                  />
                  <label htmlFor={`highlighted-${planIndex}`} className="text-sm font-medium">
                    Highlight this plan
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleSave}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Save Content
          </button>
          {saveStatus && (
            <span className="text-sm text-green-600">{saveStatus}</span>
          )}
        </div>
      </div>
    </div>
  );
}