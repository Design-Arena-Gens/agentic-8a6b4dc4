# VoltSense - Smart Home Energy Monitor

A responsive, accessible marketing website for VoltSense, a fictional smart home energy monitoring product.

## Overview

This is a 3-page Next.js marketing site with a comprehensive design system, built with TypeScript and Tailwind CSS. The site features a modern design with custom color palettes, typography, and reusable components.

## Features

- **3 Pages**: Home, Features, and Contact
- **Design System**: Complete with color tokens, typography scale, spacing system, and component library
- **Responsive Design**: Mobile-first approach with breakpoints for all screen sizes
- **Accessibility**: WCAG 2.1 AA compliant with semantic HTML, ARIA labels, and keyboard navigation
- **Contact Form**: Client-side validation with API endpoint for form submission
- **Custom Assets**: SVG logo, icons, and favicon

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Deployment**: Vercel

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Design-Arena-Gens/agentic-8a6b4dc4.git
cd agentic-8a6b4dc4
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Design System

### Color Palette

The design system uses a comprehensive color palette with semantic naming:

#### Primary (Blue)
- Used for primary actions, links, and brand elements
- Base: `#0284c7`
- Range: 50-950 (from `#f0f9ff` to `#082f49`)

#### Secondary (Purple)
- Used for secondary actions and accents
- Base: `#9333ea`
- Range: 50-950

#### Accent (Green)
- Used for success states and highlights
- Base: `#22c55e`
- Range: 50-950

#### Neutral (Gray)
- Used for text, borders, and backgrounds
- Base: `#737373`
- Range: 50-950

### Typography

The site uses two Google Fonts:

- **Inter**: Body text, UI elements (weights: 300-800)
- **Poppins**: Headings, display text (weights: 600-800)

#### Type Scale
- `text-xs`: 0.75rem / 12px
- `text-sm`: 0.875rem / 14px
- `text-base`: 1rem / 16px
- `text-lg`: 1.125rem / 18px
- `text-xl`: 1.25rem / 20px
- `text-2xl`: 1.5rem / 24px
- `text-3xl`: 1.875rem / 30px
- `text-4xl`: 2.25rem / 36px
- `text-5xl`: 3rem / 48px
- `text-6xl`: 3.75rem / 60px
- `text-7xl`: 4.5rem / 72px

### Spacing System

Uses Tailwind's default spacing scale with additional custom values:
- Standard: 4px increments (0.25rem)
- Custom: 18, 88, 100, 104, 112, 120, 128

### Components

#### Buttons
- **Primary Button**: `.btn-primary` - Solid blue background, white text
- **Secondary Button**: `.btn-secondary` - White background, blue border, blue text

#### Cards
- **Card**: `.card` - White background, rounded corners, shadow on hover

#### Containers
- **Container**: `.container-custom` - Max-width 80rem, responsive padding

### Design-to-Code Mapping

| Design Element | CSS Implementation |
|----------------|-------------------|
| Primary Color | `bg-primary-600`, `text-primary-600`, `border-primary-600` |
| Headings | `font-display` (Poppins) + `font-bold` |
| Body Text | `font-sans` (Inter) |
| Cards | `.card` class with shadow and hover effects |
| Buttons | `.btn-primary` and `.btn-secondary` classes |
| Layout | `.container-custom` for consistent page width |
| Spacing | Tailwind spacing scale (px-4, py-6, gap-8, etc.) |

## Pages

### Home (/)
- Hero section with headline and CTA
- Social proof strip with 3 company logos
- "How it works" 3-step section
- Feature highlight with bullets
- Footer with navigation links

### Features (/features)
- Grid of 6 feature cards with icons
- Comparison table (VoltSense vs Generic Monitor X)
- Technical section with MQTT payload example

### Contact (/contact)
- Contact form with validation
- Success/error states
- Contact information (email, phone, hours)

## API Endpoints

### POST /api/contact

Handles contact form submissions with validation.

**Request Body:**
```json
{
  "name": "string (required, max 100 chars)",
  "email": "string (required, valid email)",
  "company": "string (optional, max 100 chars)",
  "message": "string (required, 10-1000 chars)"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Thank you for your message. We will get back to you soon!"
}
```

**Response (Error):**
```json
{
  "error": "Error message"
}
```

## Assets

All custom assets are located in the `/public` directory:

- `logo.svg`: VoltSense logo (200x60px)
- `favicon.svg`: Browser favicon (32x32px)
- `hero-image.svg`: Hero section illustration
- `icons/*.svg`: Feature icons (energy, battery, home, chart, cloud, wifi)

## Accessibility Features

- Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`)
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus states for all interactive elements
- Alt text for all images
- Color contrast ratios meeting WCAG AA standards
- Responsive text sizing

## Performance Optimizations

- Next.js Image component for optimized images
- Font preloading with Google Fonts
- Lazy loading for off-screen content
- Minimal JavaScript bundle size
- CSS optimization with Tailwind CSS

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## License

This project is created for demonstration purposes.

## Credits

- Design & Development: Devin AI
- Fonts: Inter, Poppins (Google Fonts)
- Framework: Next.js
