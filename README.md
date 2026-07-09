# Search Engine Simulation

![SEO Simulation](public/screenshot.png)

An interactive, educational web application that visualizes how search engines like Google work — from publishing a website to appearing in search results. **9 auto-advancing stages** with real-time canvas animations, bilingual support (EN/AR), and full SEO controls.

## Features

- **9-Stage Auto-Advancing Simulation**: Publish → Internet → Crawling → Graph → Indexing → Ranking → Search → Race → SERP
- **Realistic Googlebot Crawling**: robots.txt check, sitemap discovery, HTTP status codes (200/301/404/500), crawl log with timestamps, crawl budget metrics
- **PageRank Visualization**: Link graph with animated "link juice" particles flowing between connected pages
- **Weighted Ranking Algorithm**: 12 factors with real weights shown, live `Score = Σ(factor × weight)` formula display
- **Google-Style SERP**: 10 results, Knowledge Panel (right sidebar), People Also Ask accordion, featured snippet, site links, star ratings with review counts
- **StagePublish Deployment Steps**: DNS Propagation → Web Server Config → SSL Certificate → CDN Distribution
- **Google-Style Search Bar**: Autocomplete dropdown, suggestions, mic icon
- **SEO Control Panel**: Toggle On-Page, Off-Page, and Technical SEO with live parameter updates
- **Dashboard Controls**: 12 configurable parameters (pages, speed, content quality, backlinks, HTTPS, sitemap, etc.)
- **Live Statistics**: 12 metric cards (crawled, indexed, errors, warnings, SEO score, ranking score, health score, traffic, CTR, impressions)
- **Dark/Light Mode**: Theme toggle persisted in localStorage
- **Arabic/English (RTL/LTR)**: Full bilingual support with right-to-left layout
- **Canvas Animations**: Network background on landing page, crawl graph, internet packet visualization
- **Responsive Design**: Desktop, tablet, mobile

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# → http://localhost:3000
```

## Build & Deploy

```bash
# Production build
npm run build

# Start production server
npm start

# Deploy to Vercel
npx vercel --prod
```

## Project Structure

```
src/
├── app/                    # Pages (/, /simulation) + layout
├── components/
│   ├── landing/            # Hero, stages cards, canvas network
│   ├── simulation/         # 9 stage components + container
│   │   ├── StagePublish    # Website deployment steps
│   │   ├── StageInternet   # Network packet animation
│   │   ├── StageCrawling   # Googlebot crawl with log & HTTP codes
│   │   ├── StageGraph      # Link graph + PageRank particles
│   │   ├── StageIndexing   # Index database + page progress
│   │   ├── StageRanking    # Weighted factors + formula + score ring
│   │   ├── StageSearchQuery# Google-style search bar
│   │   ├── StageRace       # Animated ranking race
│   │   └── StageSERP       # Realistic Google results page
│   ├── seo/                # SEO control panel
│   ├── dashboard/          # Dashboard + stats charts
│   └── providers/          # Theme + Language context
├── hooks/                  # useSimulation (core engine)
└── lib/                    # Types, simulation data, constants
```

## Technology Stack

| Technology        | Purpose                    |
|-------------------|----------------------------|
| Next.js 15        | React framework, App Router|
| React 18          | UI components              |
| TypeScript        | Type safety                |
| Tailwind CSS 4    | Styling + dark mode        |
| Framer Motion 11  | Animations, transitions    |
| Lucide React      | Icons                      |
| Canvas API        | Network + graph rendering  |

## License

MIT
