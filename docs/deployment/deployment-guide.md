# Deployment Guide

## Local Development

### Prerequisites
- Node.js 20+
- npm 10+

### Setup

```bash
# Clone the repository
git clone <repo-url>
cd seo-simulation

# Install dependencies
npm install

# Start development server
npm run dev

# Open browser
open http://localhost:3000
```

### Environment Variables

No environment variables are required. The application runs entirely client-side.

## Production Build

```bash
# Create production build
npm run build

# Preview production build locally
npm start

# Or use serve for static export
npx serve out -l 3000
```

## Deployment to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Vercel Configuration
- Framework: Next.js
- Build Command: `npm run build`
- Output Directory: `.next`
- Node Version: 20.x

## Deployment to Netlify

```bash
# Build
npm run build

# Deploy via Netlify CLI
npx netlify deploy --prod --dir=.next
```

### Netlify Configuration
- Base directory: `.`
- Build command: `npm run build`
- Publish directory: `.next`
- Node version: 20

## Deployment to Docker

```dockerfile
FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=base /app/.next ./.next
COPY --from=base /app/public ./public
COPY --from=base /app/package*.json ./
COPY --from=base /app/node_modules ./node_modules
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t seo-simulation .
docker run -p 3000:3000 seo-simulation
```

## Deployment to Static Hosting (GitHub Pages, S3, etc.)

```bash
# Export static HTML
npx next build && npx next export

# Deploy the 'out' directory to any static host
```

## Performance Optimization Checklist

- [ ] Enable gzip/brotli compression on server
- [ ] Set proper cache headers for static assets
- [ ] Use CDN for global distribution
- [ ] Enable HTTP/2 or HTTP/3
- [ ] Optimize images (not applicable - no images used)
- [ ] Minify CSS/JS (done by Next.js)

## Monitoring

- Vercel Analytics (built-in)
- Google Lighthouse CI
- Web Vitals reporting
