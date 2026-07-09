# Wireframes & User Interface Design

## Page 1: Landing Page (/) 

```
┌────────────────────────────────────────────────────────────┐
│  [S] SEO Sim          Home  Simulation  [EN/AR] [🌙]      │
├────────────────────────────────────────────────────────────┤
│                        ─ ─ ─ ─ ─ ─                         │
│                   ◉ Network Background ◉                    │
│                        ╱ ╲ ╱ ╲                            │
│                                                             │
│               How Search Engines                            │
│              Actually Work                                  │
│                                                             │
│   Watch every step of search engine crawling,               │
│   indexing, and ranking come to life.                       │
│                                                             │
│        ┌──────────────────┐  ┌────────────────┐            │
│        │  ▶ Start         │  │  ↓ Explore      │            │
│        │    Simulation    │  │    Stages       │            │
│        └──────────────────┘  └────────────────┘            │
│                                                             │
│   [Crawling] [Indexing] [Ranking] [SERP] [SEO] [Analytics]  │
│                                                             │
├────────────────────────────────────────────────────────────┤
│                    "The Journey of a Search"                 │
│                                                             │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐   │
│  │📡      │ │🌐    │ │🔍    │ │🔀    │ │💾    │ │📊    │   │
│  │Publish│ │Internet│ │Crawl │ │Graph │ │Index │ │Rank  │   │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘   │
│  ┌──────┐ ┌──────┐ ┌──────┐                                 │
│  │📝    │ │🏆    │ │📋    │                                 │
│  │Search│ │Race  │ │SERP  │                                 │
│  └──────┘ └──────┘ └──────┘                                 │
└────────────────────────────────────────────────────────────┘
```

## Page 2: Simulation Page (/simulation)

```
┌────────────────────────────────────────────────────────────┐
│  [S] SEO Sim          Home  Simulation  [EN/AR] [🌙]      │
├────────────────────────────────────────────────────────────┤
│  [1:Publish] → [2:Internet] → [3:Crawl] → [4:Graph] → ...│
├────────────────────┬───────────────────────────────────────┤
│                    │                                       │
│  ┌──────────────┐ │  ┌─────────────────────────────────┐  │
│  │ Stage Content │ │  │     SEO Control Panel           │  │
│  │               │ │  │  [Enable SEO] ●                 │  │
│  │  [Animation]  │ │  │                                 │  │
│  │               │ │  │  On-Page SEO                    │  │
│  │  [Progress]   │ │  │  Title: [..............]       │  │
│  │               │ │  │  Quality: ═══●═══ 85%         │  │
│  │               │ │  │                                 │  │
│  │               │ │  │  Off-Page SEO                   │  │
│  │               │ │  │  Backlinks: [150]              │  │
│  │               │ │  │                                 │  │
│  │               │ │  │  Technical SEO                  │  │
│  │               │ │  │  HTTPS: [✓] Sitemap: [✓]       │  │
│  └──────────────┘ │  └─────────────────────────────────┘  │
│                    │                                       │
│  ┌──────────────┐ │  ┌─────────────────────────────────┐  │
│  │ Live Stats   │ │  │     Dashboard                   │  │
│  │ [12 cards]   │ │  │  Speed: ═══●═══ 92%            │  │
│  │              │ │  │  Pages: [12]                    │  │
│  └──────────────┘ │  │  [🔄 Restart Simulation]        │  │
│                    │  └─────────────────────────────────┘  │
└────────────────────┴───────────────────────────────────────┘
```

## Stage Component Layouts

### StagePublish
```
┌────────────────────────────────────────────┐
│          Stage 1: Publish Website           │
│               Your Website                  │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐      │
│  │ Home │ │About │ │ Blog │ │Products│ ... │
│  └──────┘ └──────┘ └──────┘ └──────┘      │
│         [🌐 Publish Website]               │
│         ████████████░░░░ 50%               │
└────────────────────────────────────────────┘
```

### StageCrawling
```
┌────────────────────────────────────────────┐
│         Stage 3: Googlebot Crawling         │
│              🔍 (spinning)                  │
│  [HTML] [CSS] [JS] [Images] [Links] [Schema]│
│         Pages Discovered: 7/12              │
│  ■ ■ ■ ■ ■ ■ ■ □ □ □ □ □                   │
│  ████████████████░░░░ 60%                   │
└────────────────────────────────────────────┘
```

### StageRanking
```
┌────────────────────────────────────────────┐
│        Stage 6: Ranking Algorithm           │
│  ┌────────────────┐  ┌────────────────┐    │
│  │ Ranking Factors│  │  Final Score   │    │
│  │ Content 85% ██ │  │     ╭─────╮   │    │
│  │ Keywords 78% ██│  │     │ 88  │   │    │
│  │ Backlinks 72%  │  │     ╰─────╯   │    │
│  │ ...            │  │   out of 100  │    │
│  └────────────────┘  └────────────────┘    │
└────────────────────────────────────────────┘
```

### StageSERP
```
┌────────────────────────────────────────────┐
│      Stage 9: Search Results                │
│  ┌─ Google Chrome Frame ─────────────────┐  │
│  │ ● ● ●    🔍 search results           │  │
│  ├───────────────────────────────────────┤  │
│  │ ╔══════════════════════════════════╗  │  │
│  │ ║ ★ Featured Snippet               ║  │  │
│  │ ║ Best Python Course...            ║  │  │
│  │ ╚══════════════════════════════════╝  │  │
│  │                                     │  │
│  │ 1. Best Python Course              │  │
│  │    https://example.com ★★★★☆      │  │
│  │    Master Python and Django...      │  │
│  │                                     │  │
│  │ 2. Python for Beginners            │  │
│  │    https://python-beginners.org    │  │
│  └─────────────────────────────────────┘  │
└────────────────────────────────────────────┘
```
