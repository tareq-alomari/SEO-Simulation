# API Documentation

This project runs entirely client-side with no backend API. Below is the documentation for the internal module APIs.

## useSimulation Hook API

The main simulation engine is a React custom hook: `src/hooks/useSimulation.ts`

### State Properties

| Property | Type | Description |
|----------|------|-------------|
| `stage` | `SimulationStage` | Current stage: idle, publish, internet, crawling, graph, indexing, ranking, search, race, serp |
| `progress` | `number` | Progress percentage (0-100) for current stage |
| `pages` | `WebsitePage[]` | Array of 12 website pages with crawl/index status |
| `indexData` | `IndexData \| null` | Index metadata for the site |
| `rankingFactors` | `RankingFactors \| null` | 12 ranking factor scores |
| `finalScore` | `number` | Final ranking score (0-100) |
| `searchQuery` | `string` | Current search query text |
| `results` | `SearchResult[]` | 5 search results with rank, score, snippets |
| `stats` | `Stats` | 12 live statistics values |
| `seoConfig` | `SEOConfig` | Current SEO configuration |
| `isRunning` | `boolean` | Whether simulation is currently running |

### Methods

| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `runSimulation()` | none | `Promise<void>` | Starts full 9-stage simulation sequence |
| `restart()` | none | `void` | Resets all state back to idle |
| `quickSearch(query)` | `string` | `void` | Filters results by query and advances to race stage |

### Type Definitions

```typescript
// Simulation stage enum
type SimulationStage =
  | 'idle' | 'publish' | 'internet' | 'crawling'
  | 'graph' | 'indexing' | 'ranking' | 'search'
  | 'race' | 'serp';

// Website page node
interface WebsitePage {
  id: string;
  name: string;
  path: string;
  status: 'gray' | 'blue' | 'green';
  crawled: boolean;
  indexed: boolean;
}

// Index data for a page
interface IndexData {
  title: string;
  metaDescription: string;
  keywords: string[];
  content: string;
  images: number;
  language: string;
  structuredData: boolean;
  canonical: string;
  internalLinks: number;
  externalLinks: number;
  pageSpeed: number;
  coreWebVitals: CoreWebVitals;
}

// Core Web Vitals
interface CoreWebVitals {
  lcp: number; // Largest Contentful Paint (seconds)
  fid: number; // First Input Delay (ms)
  cls: number; // Cumulative Layout Shift
}

// Ranking factors
interface RankingFactors {
  contentQuality: number;
  keywordRelevance: number;
  backlinks: number;
  pageSpeed: number;
  userExperience: number;
  freshness: number;
  domainAuthority: number;
  https: number;
  coreWebVitals: number;
  spamScore: number;
  structuredData: number;
  searchIntentMatching: number;
}

// Search result
interface SearchResult {
  id: string;
  title: string;
  url: string;
  description: string;
  rank: number;
  score: number;
  richSnippet?: boolean;
  featuredSnippet?: boolean;
  images?: boolean;
  videos?: boolean;
  faq?: boolean;
  ratings?: number;
  breadcrumb?: string[];
}

// Statistics
interface Stats {
  pagesCrawled: number;
  pagesIndexed: number;
  errors: number;
  warnings: number;
  brokenLinks: number;
  averageSpeed: number;
  seoScore: number;
  rankingScore: number;
  healthScore: number;
  organicTraffic: number;
  ctr: number;
  impressions: number;
}
```

## ThemeProvider API

```typescript
// Context value
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

// Hook
const { theme, toggleTheme } = useTheme();
```

## LanguageProvider API

```typescript
// Context value
interface LanguageContextType {
  lang: 'ar' | 'en';
  setLang: (lang: 'ar' | 'en') => void;
  dir: 'ltr' | 'rtl';
}

// Hooks
const { lang, setLang, dir } = useLanguage();
const { t, lang } = useTranslation();
// t('key') returns translated string
```

## localStorage Keys

| Key | Value | Purpose |
|-----|-------|---------|
| `theme` | `"dark"` \| `"light"` | Theme preference |
