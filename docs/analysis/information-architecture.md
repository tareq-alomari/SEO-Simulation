# Information Architecture & Sitemap

## Site Structure

```
seo-simulation.example.com
├── /                          # Landing Page
│   ├── Hero Section           # Title, subtitle, CTA buttons
│   ├── Network Background     # Canvas particle animation
│   └── Stages Section         # 9 stage cards with icons
│
└── /simulation                # Simulation Page
    ├── Stage Indicator        # 9-step progress bar
    ├── Active Stage           # Dynamic stage content
    │   ├── Publish Website    # Stage 1
    │   ├── Internet Network   # Stage 2
    │   ├── Googlebot Crawling # Stage 3
    │   ├── Crawl Graph        # Stage 4
    │   ├── Google Index       # Stage 5
    │   ├── Ranking Algorithm  # Stage 6
    │   ├── Search Query       # Stage 7
    │   ├── Ranking Race       # Stage 8
    │   └── SERP               # Stage 9
    ├── Stats Cards            # 12 live statistics
    ├── SEO Panel              # On/Off + 3 sections
    └── Dashboard              # 12 controls + restart
```

## Navigation Flow

```
                    ┌──────────────────┐
                    │   Landing Page   │
                    │    (index.tsx)   │
                    └────────┬─────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
       ┌────────────┐ ┌────────────┐ ┌────────────┐
       │ Start      │ │ Explore    │ │ Theme/     │
       │ Simulation │ │ Stages     │ │ Lang Toggle │
       └──────┬─────┘ └────────────┘ └────────────┘
              │
              ▼
       ┌────────────────────┐
       │   Simulation Page  │
       │  (/simulation)     │
       └────────┬───────────┘
                │
        ┌───────┴───────┐
        │               │
        ▼               ▼
   ┌──────────┐  ┌──────────┐
   │ 9 Stages │  │ Controls │
   │ (auto)   │  │ (manual) │
   └──────────┘  └──────────┘
```

## User Flow Diagram

```
Start
  │
  ├─► [Landing Page]
  │     ├─► View network background animation
  │     ├─► Read title and description
  │     └─► Click "Start Simulation"
  │
  ├─► [Simulation Page]
  │     ├─► Stage 1: View website → Auto-publish
  │     ├─► Stage 2: Watch packet travel network
  │     ├─► Stage 3: Googlebot discovers pages
  │     ├─► Stage 4: Graph builds connections
  │     ├─► Stage 5: Index populates
  │     ├─► Stage 6: AI calculates ranking
  │     ├─► Stage 7: Auto-search executes
  │     ├─► Stage 8: Pages race for positions
  │     └─► Stage 9: SERP displays results
  │
  ├─► [Interact with Controls]
  │     ├─► Toggle SEO on/off
  │     ├─► Modify SEO parameters
  │     ├─► Adjust dashboard values
  │     └─► Restart simulation
  │
  └─► [End / Explore more]
        ├─► Toggle dark/light mode
        ├─► Switch Arabic/English
        └─► Start new simulation
```

## Sitemap.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://seo-simulation.example.com/</loc>
    <lastmod>2026-07-09</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://seo-simulation.example.com/simulation</loc>
    <lastmod>2026-07-09</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>
```

## Content Inventory

| Page | Elements | Purpose |
|------|----------|---------|
| Landing (`/`) | Hero, stages grid, network bg | Introduction and navigation |
| Simulation (`/simulation`) | 9 stages, stats, SEO panel, dashboard | Core interactive experience |
