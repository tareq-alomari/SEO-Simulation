export interface WebsitePage {
  id: string;
  name: string;
  path: string;
  status: 'gray' | 'blue' | 'green';
  crawled: boolean;
  indexed: boolean;
}

export interface IndexData {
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

export interface CoreWebVitals {
  lcp: number;
  fid: number;
  cls: number;
}

export interface RankingFactors {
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

export interface SEOConfig {
  enabled: boolean;
  onPage: {
    title: string;
    metaDescription: string;
    h1: string;
    keywords: string;
    internalLinks: number;
    altText: boolean;
    contentQuality: number;
    schema: boolean;
  };
  offPage: {
    backlinks: number;
    socialSignals: boolean;
    mentions: number;
    authority: number;
  };
  technical: {
    https: boolean;
    speed: number;
    coreWebVitals: CoreWebVitals;
    responsive: boolean;
    sitemap: boolean;
    robotsTxt: boolean;
    canonical: boolean;
    structuredData: boolean;
  };
}

export interface Stats {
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

export type SimulationStage =
  | 'idle'
  | 'publish'
  | 'internet'
  | 'crawling'
  | 'graph'
  | 'indexing'
  | 'ranking'
  | 'search'
  | 'race'
  | 'serp';

export interface SimulationState {
  stage: SimulationStage;
  progress: number;
  pages: WebsitePage[];
  indexData: IndexData | null;
  rankingFactors: RankingFactors | null;
  finalScore: number;
  searchQuery: string;
  results: SearchResult[];
  stats: Stats;
}

export interface SearchResult {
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
  reviewCount?: number;
  date?: string;
  breadcrumb?: string[];
  siteLinks?: { title: string; url: string }[];
}

export interface NetworkNode {
  id: string;
  x: number;
  y: number;
  label: string;
  type: 'server' | 'node' | 'page';
  active: boolean;
}
