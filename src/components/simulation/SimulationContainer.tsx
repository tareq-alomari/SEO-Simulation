'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useSimulation } from '@/hooks/useSimulation';
import { useTranslation } from '@/components/providers/LanguageProvider';
import { StagePublish } from './StagePublish';
import { StageInternet } from './StageInternet';
import { StageCrawling } from './StageCrawling';
import { StageGraph } from './StageGraph';
import { StageIndexing } from './StageIndexing';
import { StageRanking } from './StageRanking';
import { StageSearchQuery } from './StageSearchQuery';
import { StageRace } from './StageRace';
import { StageSERP } from './StageSERP';
import { SEOPanel } from '@/components/seo/SEOPanel';
import { StatsCharts } from '@/components/dashboard/StatsCharts';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { Play, Sparkles, ChevronRight, RotateCcw } from 'lucide-react';

const stages = [
  'publish', 'internet', 'crawling', 'graph',
  'indexing', 'ranking', 'search', 'race', 'serp',
] as const;

export function SimulationContainer() {
  const sim = useSimulation();
  const { t } = useTranslation();

  const dashboardConfig = {
    pageCount: sim.pages.length,
    siteSpeed: sim.seoConfig.technical.speed,
    contentQuality: sim.seoConfig.onPage.contentQuality,
    internalLinks: sim.seoConfig.onPage.internalLinks,
    backlinks: sim.seoConfig.offPage.backlinks,
    hasSitemap: sim.seoConfig.technical.sitemap,
    hasRobots: sim.seoConfig.technical.robotsTxt,
    hasHTTPS: sim.seoConfig.technical.https,
    hasStructuredData: sim.seoConfig.technical.structuredData,
    hasImages: sim.indexData?.images ? sim.indexData.images > 0 : false,
    hasVideos: false,
    hasFAQ: false,
  };

  const updateDashboardConfig = (config: typeof dashboardConfig) => {
    sim.setSeoConfig({
      ...sim.seoConfig,
      technical: {
        ...sim.seoConfig.technical,
        speed: config.siteSpeed,
        sitemap: config.hasSitemap,
        robotsTxt: config.hasRobots,
        https: config.hasHTTPS,
        structuredData: config.hasStructuredData,
      },
      onPage: {
        ...sim.seoConfig.onPage,
        contentQuality: config.contentQuality,
        internalLinks: config.internalLinks,
      },
      offPage: {
        ...sim.seoConfig.offPage,
        backlinks: config.backlinks,
      },
    });
  };

  const currentIndex = stages.indexOf(sim.stage as typeof stages[number]);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {sim.stage === 'idle' ? (
          <div className="flex flex-col items-center justify-center min-h-[70vh]">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
            >
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-primary-500/30">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-surface-900 dark:text-white mb-4">
                {t('sim.title')} <span className="gradient-text">{t('sim.title2')}</span>
              </h1>
              <p className="text-lg text-surface-500 dark:text-surface-400 mb-8 max-w-lg mx-auto leading-relaxed">
                {t('sim.desc')}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={sim.runSimulation}
                disabled={sim.isRunning}
                className="px-10 py-5 rounded-2xl bg-gradient-to-r from-primary-500 to-accent-500 text-white font-bold text-xl shadow-xl shadow-primary-500/30 hover:shadow-primary-500/50 transition-all disabled:opacity-50"
              >
                <span className="flex items-center gap-3">
                  <Play className="w-6 h-6" />
                  {t('sim.start')}
                </span>
              </motion.button>
              <p className="text-sm text-surface-400 mt-4">{t('sim.auto')}</p>
            </motion.div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3 space-y-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide flex-1">
                  {stages.map((s, i) => (
                    <div
                      key={s}
                      className={`step-indicator flex-shrink-0 ${
                        i < currentIndex ? 'step-completed' : i === currentIndex ? 'step-active' : 'step-pending'
                      }`}
                    >
                      <span>{i + 1}</span>
                      <span className="hidden sm:inline">{t(`step.${s}`)}</span>
                      {i < stages.length - 1 && <ChevronRight className="w-3 h-3 opacity-50 rtl-flip" />}
                    </div>
                  ))}
                </div>
                <button
                  onClick={sim.restart}
                  className="flex-shrink-0 p-2 rounded-xl bg-surface-100 dark:bg-surface-800 text-surface-500 hover:text-primary-500 transition-colors"
                  title="Restart"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <div className="simulation-card min-h-[420px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={sim.stage}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                  >
                    {sim.stage === 'publish' && <StagePublish progress={sim.progress} />}
                    {sim.stage === 'internet' && <StageInternet progress={sim.progress} />}
                    {sim.stage === 'crawling' && <StageCrawling pages={sim.pages} progress={sim.progress} />}
                    {sim.stage === 'graph' && <StageGraph pages={sim.pages} />}
                    {sim.stage === 'indexing' && <StageIndexing pages={sim.pages} indexData={sim.indexData} />}
                    {sim.stage === 'ranking' && <StageRanking factors={sim.rankingFactors} finalScore={sim.finalScore} progress={sim.progress} />}
                    {sim.stage === 'search' && (
                      <StageSearchQuery
                        autoQuery={sim.searchQuery || 'Best Python Course'}
                        onSearch={sim.advanceSearch}
                      />
                    )}
                    {sim.stage === 'race' && <StageRace results={sim.results} progress={sim.progress} />}
                    {sim.stage === 'serp' && <StageSERP results={sim.results} query={sim.searchQuery} />}
                  </motion.div>
                </AnimatePresence>
              </div>

              <StatsCharts stats={sim.stats} />
            </div>

            <div className="space-y-6">
              <div className="lg:sticky lg:top-24 space-y-6">
                <SEOPanel config={sim.seoConfig} onChange={sim.setSeoConfig} />
                <Dashboard config={dashboardConfig} onChange={updateDashboardConfig} onRestart={sim.restart} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
