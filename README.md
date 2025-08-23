# SaaS Template MVP

A customizable SaaS template built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui.

## Features

- ✅ **Professional SaaS Landing Page**
  - Hero section with CTA buttons
  - Features showcase
  - 3-tier pricing table
  - Responsive navigation with mobile menu
  - Footer with links

- ✅ **JSON-based Configuration**
  - All content configurable via `config/site.config.json`
  - No code changes needed for basic customization

- ✅ **Admin Dashboard**
  - `/admin` - Dashboard overview
  - `/admin/config` - Site configuration editor
  - `/admin/content` - Features and pricing content editor
  - `/admin/theme` - Theme customization
  - `/admin/preview` - Live preview with device simulation

- ✅ **Dark Mode Support**
  - System preference detection
  - Manual toggle button
  - Persistent theme selection

- ✅ **Responsive Design**
  - Mobile-first approach
  - Tablet and desktop optimized
  - Hamburger menu for mobile

## Getting Started

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Admin Panel

Access the admin panel at [http://localhost:3000/admin](http://localhost:3000/admin)

## Project Structure

```
/app              # Next.js App Router pages
  /admin          # Admin dashboard pages
/components       # React components
  /landing        # Landing page components
  /admin          # Admin panel components
  /ui             # Reusable UI components
/config           # Site configuration
/lib              # Utility functions
/types            # TypeScript type definitions
```

## Configuration

Edit `config/site.config.json` to customize:
- Site name and description
- Hero section content
- Features list
- Pricing plans
- Footer links

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Theme**: next-themes

## Build

```bash
npm run build
```

## Future Enhancements (Not in MVP)

- Database integration (Supabase)
- User authentication
- Payment processing (Stripe)
- Email notifications
- Analytics dashboard
- Multi-language support