'use client';

import { motion } from 'framer-motion';
import { useTranslation } from '@/components/providers/LanguageProvider';
import type { Stats } from '@/lib/types';

const statCards: { key: keyof Stats; labelKey: string; color: string; format?: (v: number) => string }[] = [
  { key: 'pagesCrawled', labelKey: 'stat.pagesCrawled', color: 'from-blue-500 to-blue-600' },
  { key: 'pagesIndexed', labelKey: 'stat.pagesIndexed', color: 'from-green-500 to-green-600' },
  { key: 'errors', labelKey: 'stat.errors', color: 'from-red-500 to-red-600' },
  { key: 'warnings', labelKey: 'stat.warnings', color: 'from-yellow-500 to-yellow-600' },
  { key: 'brokenLinks', labelKey: 'stat.brokenLinks', color: 'from-orange-500 to-orange-600' },
  { key: 'averageSpeed', labelKey: 'stat.avgSpeed', color: 'from-purple-500 to-purple-600', format: v => `${v}%` },
  { key: 'seoScore', labelKey: 'stat.seoScore', color: 'from-teal-500 to-teal-600', format: v => `${v}%` },
  { key: 'rankingScore', labelKey: 'stat.rankingScore', color: 'from-indigo-500 to-indigo-600', format: v => `${v}%` },
  { key: 'healthScore', labelKey: 'stat.healthScore', color: 'from-cyan-500 to-cyan-600', format: v => `${v}%` },
  { key: 'organicTraffic', labelKey: 'stat.traffic', color: 'from-pink-500 to-pink-600', format: v => v >= 1000 ? `${(v / 1000).toFixed(1)}K` : `${v}` },
  { key: 'ctr', labelKey: 'stat.ctr', color: 'from-rose-500 to-rose-600', format: v => `${v.toFixed(1)}%` },
  { key: 'impressions', labelKey: 'stat.impressions', color: 'from-amber-500 to-amber-600', format: v => v >= 1000000 ? `${(v / 1000000).toFixed(1)}M` : v >= 1000 ? `${(v / 1000).toFixed(1)}K` : `${v}` },
];

export function StatsCharts({ stats }: { stats: Stats }) {
  const { t } = useTranslation();

  return (
    <div>
      <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-4 text-center">{t('stats.title')}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {statCards.map(({ key, labelKey, color, format }) => {
          const value = stats[key];
          return (
            <motion.div key={key} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="glass rounded-xl p-3 text-center hover:shadow-lg transition-shadow">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-2`}>
                <span className="text-white text-xs font-bold">{t(labelKey).charAt(0)}</span>
              </div>
              <motion.div key={String(value)} initial={{ scale: 1.3 }} animate={{ scale: 1 }}
                className="text-lg font-bold text-surface-900 dark:text-white">
                {format ? format(value as number) : value}
              </motion.div>
              <div className="text-xs text-surface-400 mt-0.5">{t(labelKey)}</div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
