# SevenSidedCube - Dark Glassmorphism SaaS Landing Page

A high-conversion Next.js landing page with dark theme, glassmorphism effects, and a 3x3 Bento Grid showcasing 7 dimensions of productivity.

## Design System

- **Pattern:** Bento Grid Showcase with Horizontal Scroll Journey elements
- **Style:** Dark Glassmorphism with Vibrant Block-based accents
- **Colors:**
  - Primary: #6366F1 (Indigo)
  - Secondary: #818CF8 (Light Indigo)
  - CTA/Accent: #10B981 (Emerald)
  - Background: #0a0a0a (Deep Black)
  - Glass: rgba(255,255,255,0.05) with backdrop-blur
- **Typography:** Plus Jakarta Sans (300-800 weights)
- **Effects:** 150ms transitions, glow-pulse animation, floating elements

## Tech Stack

- **Framework:** Next.js 15.1.4 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3.4
- **Icons:** Lucide React
- **Deployment:** Static export ready

## Features

### ✨ UI/UX Excellence

- **Floating Glass Navbar** - Fixed glassmorphic navigation with backdrop-blur
- **3D Hero Section** - Geometric background with animated floating elements
- **Bento Grid Layout** - 3x3 responsive grid showcasing 7 key features
- **Social Proof Marquee** - Infinite scroll animation with tech company logos
- **Glow-Pulse CTA** - High-contrast accent button with animated glow effect
- **Fully Responsive** - Optimized for mobile (375px), tablet (768px), desktop (1024px+)

### ♿ Accessibility

- ✅ No emojis as icons (Lucide SVG icons only)
- ✅ 4.5:1 contrast ratios for all text
- ✅ ARIA labels for interactive elements
- ✅ Keyboard navigation support
- ✅ Screen reader compatible
- ✅ `prefers-reduced-motion` support
- ✅ Focus-visible states

### ⚡ Performance

- 150ms hover transitions (optimized for smoothness)
- CSS-only animations where possible
- Static export for CDN deployment
- Optimized font loading

## Page Structure

1. **Floating Glass Navbar** - Sticky navigation with mobile menu
2. **Hero Section** - "Dimension-Shifting Productivity" with 3D geometric background
3. **Bento Grid Features** - 7 feature cards in responsive grid
   - Lightning Speed (large card)
   - AI Brain
   - Quantum Security
   - Team Synergy (large card)
   - Analytics++
   - Magic Workflows
   - Infinite Scale
4. **Social Proof Marquee** - Tech company logos with infinite scroll
5. **CTA Section** - Call-to-action with glow-pulse button
6. **Footer** - Links and company info

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm start
```

## Development

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

This project is configured for static export and can be deployed to:

- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**
- Any static hosting service

```bash
npm run build
# Output will be in the 'out' directory
```

## Customization

### Colors

Edit `tailwind.config.ts` to change the color scheme:

```ts
colors: {
  primary: "#6366F1",
  secondary: "#818CF8",
  accent: "#10B981",
}
```

### Typography

Change font in `app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font:wght@300;400;500;600;700;800&display=swap');
```

### Features

Edit feature cards in `app/page.tsx` - each card in the Bento Grid can be customized with:
- Icon (from Lucide React)
- Title
- Description
- Background gradient
- Size (using Tailwind grid classes)

### Animations

Customize animations in `tailwind.config.ts`:

```ts
animation: {
  "glow-pulse": "glow-pulse 2s ease-in-out infinite",
  "float": "float 6s ease-in-out infinite",
}
```

## UX Rules Applied

- ✅ 150ms transitions on all hover states
- ✅ No emojis as icons - Lucide SVG only
- ✅ 4.5:1 contrast ratio maintained
- ✅ Cursor pointer on all interactive elements
- ✅ Glass hover effects with smooth transitions
- ✅ Reduced motion media query support
- ✅ Touch-friendly 44x44px minimum touch targets

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Design System Reference

Generated using UI/UX Pro Max with query:
```bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "SaaS Bento Grid Dark Glassmorphism" --design-system -p "SevenSidedCube"
```

Design files saved in:
- `.claude/skills/ui-ux-pro-max/design-system/sevensidedcube/MASTER.md`

---

Built with Next.js, TypeScript, Tailwind CSS, and Lucide Icons for maximum conversion.
