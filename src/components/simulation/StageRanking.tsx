'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Brain, Star, Sigma, Weight } from 'lucide-react';
import { useTranslation } from '@/components/providers/LanguageProvider';
import type { RankingFactors } from '@/lib/types';

const factorWeights: Record<keyof RankingFactors, number> = {
  contentQuality: 0.15,
  keywordRelevance: 0.12,
  backlinks: 0.10,
  pageSpeed: 0.10,
  userExperience: 0.10,
  freshness: 0.08,
  domainAuthority: 0.10,
  https: 0.05,
  coreWebVitals: 0.08,
  spamScore: 0.04,
  structuredData: 0.04,
  searchIntentMatching: 0.04,
};

const factorKeys: { key: keyof RankingFactors; labelKey: string }[] = [
  { key: 'contentQuality', labelKey: 'ranking.factor.contentQuality' },
  { key: 'keywordRelevance', labelKey: 'ranking.factor.keywordRelevance' },
  { key: 'backlinks', labelKey: 'ranking.factor.backlinks' },
  { key: 'pageSpeed', labelKey: 'ranking.factor.pageSpeed' },
  { key: 'userExperience', labelKey: 'ranking.factor.userExperience' },
  { key: 'freshness', labelKey: 'ranking.factor.freshness' },
  { key: 'domainAuthority', labelKey: 'ranking.factor.domainAuthority' },
  { key: 'https', labelKey: 'ranking.factor.https' },
  { key: 'coreWebVitals', labelKey: 'ranking.factor.coreWebVitals' },
  { key: 'spamScore', labelKey: 'ranking.factor.spamScore' },
  { key: 'structuredData', labelKey: 'ranking.factor.structuredData' },
  { key: 'searchIntentMatching', labelKey: 'ranking.factor.searchIntentMatching' },
];

export function StageRanking({ factors, finalScore, progress }: {
  factors: RankingFactors | null;
  finalScore: number;
  progress: number;
}) {
  const { t } = useTranslation();

  const weightedScore = useMemo(() => {
    if (!factors) return 0;
    let total = 0;
    for (const { key } of factorKeys) {
      const value = key === 'spamScore' ? 100 - factors[key] : factors[key];
      total += value * factorWeights[key];
    }
    return Math.round(total);
  }, [factors]);

  const getStatus = (score: number) => {
    if (score >= 80) return t('ranking.excellent');
    if (score >= 60) return t('ranking.good');
    return t('ranking.needs');
  };

  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-500 text-sm mb-6"
      >
        <Brain className="w-4 h-4" />
        {t('ranking.badge')}
      </motion.div>

      <h3 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">{t('ranking.title')}</h3>
      <p className="text-sm text-surface-500 mb-4">
        {finalScore > 0 ? getStatus(finalScore) : t('ranking.analyzing')}
      </p>

      {/* Formula display */}
      {factors && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg mx-auto mb-5 glass rounded-xl px-4 py-3 flex items-center gap-3"
        >
          <Sigma className="w-5 h-5 text-primary-500 flex-shrink-0" />
          <div className="text-xs text-left">
            <span className="text-surface-500">Score = </span>
            <span className="text-surface-700 dark:text-surface-200 font-mono">
              Σ(factor × weight) = <strong className="text-primary-500">{weightedScore}</strong>
            </span>
            <span className="text-surface-400 ml-2">
              (max 100)
            </span>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-3xl mx-auto mb-6">
        <div className="glass rounded-2xl p-6">
          <h4 className="flex items-center gap-2 text-lg font-semibold text-surface-900 dark:text-white mb-4">
            <BarChart3 className="w-5 h-5 text-red-500" />
            {t('ranking.factors')}
          </h4>
          <div className="space-y-3 max-h-96 overflow-y-auto pr-1 scrollbar-hide">
            {factors ? factorKeys.map(({ key, labelKey }) => {
              const value = key === 'spamScore' ? 100 - factors[key] : factors[key];
              const weight = factorWeights[key];
              const weighted = Math.round(value * weight);
              const barColor = value > 80 ? 'bg-green-500' : value > 50 ? 'bg-yellow-500' : 'bg-red-500';
              return (
                <div key={key}>
                  <div className="flex justify-between text-sm mb-0.5">
                    <span className="text-surface-500 text-xs">{t(labelKey)}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-surface-400 font-mono">×{weight}</span>
                      <motion.span key={Math.round(value)} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="font-mono font-bold text-surface-700 dark:text-surface-200 text-xs">
                        {Math.round(value)}
                      </motion.span>
                    </div>
                  </div>
                  <div className="w-full bg-surface-100 dark:bg-surface-800 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${barColor}`}
                      initial={{ width: '0%' }}
                      animate={{ width: `${value}%` }}
                      transition={{ duration: 1, delay: 0.1 }}
                    />
                  </div>
                  <div className="text-[10px] text-surface-400 text-right">
                    +{weighted} pts
                  </div>
                </div>
              );
            }) : (
              <div className="flex items-center justify-center h-60">
                <div className="w-10 h-10 border-3 border-red-500 border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </div>
        </div>

        <div className="glass rounded-2xl p-6 flex flex-col items-center justify-center">
          <h4 className="flex items-center gap-2 text-lg font-semibold text-surface-900 dark:text-white mb-4">
            <Star className="w-5 h-5 text-yellow-500" />
            {t('ranking.final')}
          </h4>

          <div className="relative w-44 h-44 mb-4">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8"
                className="text-surface-100 dark:text-surface-800" />
              <motion.circle cx="50" cy="50" r="42" fill="none" stroke="url(#scoreGradient)" strokeWidth="8"
                strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 42}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - finalScore / 100) }}
                transition={{ duration: 2, ease: 'easeOut' }} />
              <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="50%" stopColor="#eab308" />
                  <stop offset="100%" stopColor="#22c55e" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.span key={finalScore} initial={{ scale: 1.5 }} animate={{ scale: 1 }}
                className="text-5xl font-bold text-surface-900 dark:text-white">
                {Math.round(finalScore)}
              </motion.span>
            </div>
          </div>

          <div className="text-sm text-surface-400">{t('ranking.outof')}</div>

          {/* Weighted breakdown */}
          {factors && (
            <div className="w-full mt-4 pt-3 border-t border-surface-200 dark:border-surface-700">
              <div className="flex items-center justify-between text-xs">
                <span className="text-surface-400 flex items-center gap-1">
                  <Weight className="w-3 h-3" /> Weighted
                </span>
                <span className="font-bold text-primary-500">{weightedScore}</span>
              </div>
              <div className="flex items-center justify-between text-xs mt-1">
                <span className="text-surface-400">Final</span>
                <span className="font-bold text-surface-700 dark:text-surface-200">{Math.round(finalScore)}</span>
              </div>
            </div>
          )}

          <div className="mt-3 flex gap-4 text-xs text-surface-500">
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500" /> {t('ranking.poor')}</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-yellow-500" /> {t('ranking.average')}</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500" /> {t('ranking.exc')}</span>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto bg-surface-100 dark:bg-surface-800 rounded-full h-2 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  );
}
