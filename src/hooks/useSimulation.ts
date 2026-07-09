'use client';

import { useState, useCallback, useRef } from 'react';
import type { SimulationStage, WebsitePage, SearchResult, Stats, RankingFactors, IndexData, SEOConfig } from '@/lib/types';
import { defaultPages, defaultIndexData, defaultRankingFactors, defaultSEOConfig, defaultStats, sampleResults } from '@/lib/simulationData';

export function useSimulation() {
  const [stage, setStage] = useState<SimulationStage>('idle');
  const [progress, setProgress] = useState(0);
  const [pages, setPages] = useState<WebsitePage[]>(defaultPages);
  const [indexData, setIndexData] = useState<IndexData | null>(null);
  const [rankingFactors, setRankingFactors] = useState<RankingFactors | null>(null);
  const [finalScore, setFinalScore] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [stats, setStats] = useState<Stats>(defaultStats);
  const [seoConfig, setSeoConfig] = useState<SEOConfig>(defaultSEOConfig);
  const [isRunning, setIsRunning] = useState(false);

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const delay = (ms: number) => new Promise<void>(r => {
    const t = setTimeout(r, ms);
    timersRef.current.push(t);
  });

  const updateStats = useCallback((partial: Partial<Stats>) => {
    setStats(prev => ({ ...prev, ...partial }));
  }, []);

  const runSimulation = useCallback(async () => {
    if (isRunning) return;
    setIsRunning(true);
    clearTimers();

    setStage('publish');
    setProgress(0);
    setPages(defaultPages.map(p => ({ ...p, status: 'gray', crawled: false, indexed: false })));
    setIndexData(null);
    setRankingFactors(null);
    setFinalScore(0);
    setSearchQuery('');
    setResults([]);
    setStats(defaultStats);

    // Stage 1: Publish
    await delay(1500);
    setProgress(30);
    await delay(1000);
    setProgress(70);
    await delay(1200);
    setProgress(100);

    // Stage 2: Internet Network
    setStage('internet');
    await delay(800);
    setProgress(25);
    await delay(1400);
    setProgress(60);
    await delay(1200);
    setProgress(100);

    // Stage 3: Googlebot Crawling
    setStage('crawling');
    const newPages = [...defaultPages];
    for (let i = 0; i < newPages.length; i++) {
      await delay(500 + Math.random() * 200);
      newPages[i] = { ...newPages[i], status: 'blue', crawled: true };
      setPages([...newPages]);
      setProgress(Math.round(((i + 1) / newPages.length) * 100));
      updateStats({ pagesCrawled: i + 1, errors: Math.floor(Math.random() * 2) });
    }
    await delay(600);
    setPages(newPages.map(p => ({ ...p, status: 'green' })));

    // Stage 4: Crawl Graph
    setStage('graph');
    for (let i = 0; i < newPages.length; i++) {
      await delay(250);
      setProgress(Math.round(((i + 1) / newPages.length) * 100));
    }

    // Stage 5: Indexing
    setStage('indexing');
    setIndexData(defaultIndexData);
    for (let i = 0; i < newPages.length; i++) {
      await delay(200 + Math.random() * 100);
      newPages[i] = { ...newPages[i], indexed: true };
      setPages([...newPages]);
      updateStats({ pagesIndexed: i + 1 });
    }

    // Stage 6: Ranking Algorithm
    setStage('ranking');
    setRankingFactors(defaultRankingFactors);
    for (let i = 0; i <= 100; i += 2) {
      await delay(35);
      setFinalScore(i);
      setProgress(i);
    }
    const finalRank = seoConfig.enabled
      ? 82 + Math.random() * 15
      : 25 + Math.random() * 25;
    setFinalScore(Math.round(finalRank));
    updateStats({ seoScore: Math.round(finalRank), rankingScore: Math.round(finalRank) });
    await delay(1000);

    // Stage 7: Search Query (pause here, component handles rest)
    setStage('search');
    setProgress(0);
    setSearchQuery('Best Python Course');
    setIsRunning(false);
  }, [seoConfig.enabled, clearTimers, updateStats, isRunning]);

  const restart = useCallback(() => {
    clearTimers();
    setIsRunning(false);
    setStage('idle');
    setProgress(0);
    setPages(defaultPages.map(p => ({ ...p, status: 'gray', crawled: false, indexed: false })));
    setIndexData(null);
    setRankingFactors(null);
    setFinalScore(0);
    setSearchQuery('');
    setResults([]);
    setStats(defaultStats);
  }, [clearTimers]);

  const quickSearch = useCallback((query: string) => {
    setSearchQuery(query);
    const filtered = sampleResults.filter(r =>
      r.title.toLowerCase().includes(query.toLowerCase()) ||
      r.description.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered.length > 0 ? filtered : sampleResults);
  }, []);

  const advanceSearch = useCallback(async (query: string) => {
    quickSearch(query);
    setStage('race');
    setProgress(0);

    const rankedResults = [...sampleResults].sort((a, b) => b.score - a.score);
    for (let i = 0; i < rankedResults.length; i++) {
      await delay(450);
      setProgress(Math.round(((i + 1) / rankedResults.length) * 100));
    }
    await delay(1000);

    setStage('serp');
    updateStats({
      organicTraffic: 15000 + Math.floor(Math.random() * 5000),
      ctr: 3.5 + Math.random() * 2,
      impressions: 300000 + Math.floor(Math.random() * 100000),
    });
    await delay(500);
    setIsRunning(false);
  }, [quickSearch, updateStats]);

  return {
    stage, setStage, progress, setProgress,
    pages, indexData, rankingFactors, finalScore,
    searchQuery, setSearchQuery, results, stats, seoConfig, setSeoConfig,
    isRunning, runSimulation, restart, quickSearch, advanceSearch,
  };
}
