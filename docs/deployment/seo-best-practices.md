# SEO Best Practices (for the Project Website)

## Technical SEO

### Meta Tags (in layout.tsx)
```tsx
export const metadata = {
  title: 'SEO Simulation - How Search Engines Work',
  description: 'Interactive Search Engine Simulation - Learn how Google crawls, indexes, and ranks websites',
  keywords: 'seo, search engine, simulation, crawling, indexing, ranking, googlebot',
  openGraph: {
    title: 'SEO Simulation',
    description: 'Interactive Search Engine Simulation',
    type: 'website',
  },
};
```

### Structured Data (JSON-LD)
```tsx
<script type="application/ld+json">
{JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "SEO Simulation",
  "description": "Interactive Search Engine Simulation",
  "applicationCategory": "EducationalApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires JavaScript"
})}
</script>
```

### Performance (Core Web Vitals)
- **LCP**: Optimize font loading via preconnect
- **FID**: Minimize JavaScript execution
- **CLS**: Set explicit dimensions for all elements

## On-Page SEO

### Heading Structure
- Single `h1` per page
- Hierarchical `h2` → `h3` → `h4`
- Descriptive headings with target keywords

### Content
- Unique, descriptive page titles
- Meta descriptions under 160 characters
- Semantic HTML (`<nav>`, `<main>`, `<section>`, `<article>`)

### Accessibility (WCAG 2.2)
- All interactive elements have visible focus states
- Images have alt text (decorative images use alt="")
- Color contrast meets AA standards
- Proper ARIA labels on interactive controls
- `prefers-reduced-motion` media query respected

## Technical Requirements

### Responsive Design
- Mobile-first approach
- Breakpoints: 640px, 768px, 1024px, 1280px
- Touch targets at least 44x44px
- No horizontal scroll

### SEO-Friendly URLs
- `/` - Landing page
- `/simulation` - Simulation page
- Clean, descriptive paths

### Internationalization
- `lang` attribute on `<html>` element
- `dir` attribute for RTL support
- `hreflang` tags for multi-language versions

## Performance Optimization (for the Simulation Code)

### Bundle Optimization
- Dynamic imports for heavy components
- Tree shaking (supported by Next.js)
- Code splitting per route (automatic in Next.js)

### Animation Performance
- Use `transform` and `opacity` properties
- Avoid animating `width`, `height`, `top`, `left`
- Use `will-change` on animated elements
- Canvas API for particle effects

### State Management
- Avoid unnecessary re-renders
- Use `useRef` for timer IDs
- Memoize callbacks with `useCallback`
- Clear timers on unmount

### Loading Performance
- System font stack (Inter) hosted on Google Fonts
- Preconnect to Google Fonts origin
- No blocking resources
- Static generation for landing page

## Testing Tools
- Google Lighthouse
- PageSpeed Insights
- Web Vitals library
- Chrome DevTools Performance tab
