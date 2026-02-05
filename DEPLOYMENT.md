# Deployment Guide - SevenSidedCube

## Quick Deploy to Vercel

### Option 1: GitHub Integration (Recommended)

1. **Push to GitHub:**
   ```bash
   cd /Users/cob/Orbit/saas-landing-page
   git init
   git add .
   git commit -m "Initial commit: Dark Glassmorphism SaaS Landing Page"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/sevensidedcube.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

## Build Settings

Vercel will automatically detect:
- **Framework:** Next.js
- **Build Command:** `npm run build`
- **Output Directory:** `out`
- **Install Command:** `npm install`

## Environment Variables

No environment variables required for this static landing page.

## Custom Domain

After deployment:
1. Go to your project settings on Vercel
2. Navigate to "Domains"
3. Add your custom domain (e.g., `sevensidedcube.com`)
4. Follow DNS configuration instructions

## Performance Optimizations

The landing page is optimized with:
- ✅ Static export for CDN deployment
- ✅ Tailwind CSS purging unused styles
- ✅ Font optimization with Google Fonts
- ✅ CSS animations (no JavaScript animations)
- ✅ Lazy loading for images (when added)

## Post-Deployment Checklist

- [ ] Test on mobile devices
- [ ] Verify all links work
- [ ] Check console for any errors
- [ ] Test accessibility with Lighthouse
- [ ] Verify glassmorphism effects on different browsers
- [ ] Test glow-pulse animation performance
- [ ] Check social proof marquee animation
- [ ] Verify responsive breakpoints (375px, 768px, 1024px)

## Alternative Deployment Options

### Netlify

```bash
npm run build
# Drag and drop the 'out' folder to Netlify
```

### GitHub Pages

```bash
npm run build
# Push 'out' folder to gh-pages branch
```

### Static Hosting (AWS S3, Cloudflare Pages, etc.)

```bash
npm run build
# Upload contents of 'out' folder
```

## Monitoring

Recommended tools:
- **Vercel Analytics** - Built-in performance monitoring
- **Google Analytics** - User behavior tracking
- **Hotjar** - Heatmaps and session recordings
- **Sentry** - Error tracking (if adding dynamic features)

## SEO Optimization

Add to `app/layout.tsx`:

```tsx
export const metadata: Metadata = {
  title: "SevenSidedCube - Dimension-Shifting Productivity",
  description: "Transform your workflow across seven dimensions. AI-powered tools that adapt to your reality.",
  keywords: ["SaaS", "productivity", "AI", "collaboration", "analytics"],
  openGraph: {
    title: "SevenSidedCube - Dimension-Shifting Productivity",
    description: "Transform your workflow across seven dimensions",
    url: "https://sevensidedcube.com",
    siteName: "SevenSidedCube",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SevenSidedCube",
    description: "Dimension-Shifting Productivity",
    images: ["/og-image.jpg"],
  },
};
```

## Support

For deployment issues:
- Next.js Docs: https://nextjs.org/docs/deployment
- Vercel Docs: https://vercel.com/docs
- Tailwind CSS Docs: https://tailwindcss.com/docs

---

Built with Next.js 15.5.12, TypeScript, Tailwind CSS, and Lucide Icons.
