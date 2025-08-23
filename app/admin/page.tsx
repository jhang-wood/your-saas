import Link from "next/link";
import { Settings, FileText, Eye, Palette } from "lucide-react";

const cards = [
  {
    title: "Site Configuration",
    description: "Edit site name, logo, and basic settings",
    icon: Settings,
    href: "/admin/config",
  },
  {
    title: "Content Editor",
    description: "Manage hero, features, and pricing content",
    icon: FileText,
    href: "/admin/content",
  },
  {
    title: "Theme Settings",
    description: "Customize colors and appearance",
    icon: Palette,
    href: "/admin/theme",
  },
  {
    title: "Live Preview",
    description: "See changes in real-time",
    icon: Eye,
    href: "/admin/preview",
  },
];

export default function AdminDashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          Manage your SaaS template settings and content
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="group relative rounded-lg border bg-card p-6 shadow-sm transition-all hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold group-hover:text-primary">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {card.description}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}