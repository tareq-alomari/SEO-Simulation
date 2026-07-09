'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Trophy, Medal } from 'lucide-react';
import { useTranslation } from '@/components/providers/LanguageProvider';
import type { SearchResult } from '@/lib/types';

const rankIcons = [Trophy, Medal, Medal];

export function StageRace({ results, progress }: { results: SearchResult[]; progress: number }) {
  const { t } = useTranslation();
  const maxScore = Math.max(...results.map(r => r.score));

  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 text-indigo-500 text-sm mb-6"
      >
        <TrendingUp className="w-4 h-4" />
        {t('race.badge')}
      </motion.div>

      <h3 className="text-2xl font-bold text-surface-900 dark:text-white mb-6">{t('race.title')}</h3>

      <div className="max-w-xl mx-auto glass rounded-2xl p-6 mb-6">
        <div className="space-y-4">
          {results.map((result, i) => {
            const Icon = rankIcons[i] || Trophy;
            const barWidth = (result.score / maxScore) * 100;
            return (
              <motion.div
                key={result.id}
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.25, type: 'spring', stiffness: 40, damping: 15 }}
                className="relative"
              >
                <div className="flex items-center gap-3 mb-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    i === 0 ? 'bg-yellow-500' : i === 1 ? 'bg-gray-400' : i === 2 ? 'bg-orange-600' : 'bg-surface-200 dark:bg-surface-700'
                  }`}>
                    {i < 3 ? <Icon className="w-4 h-4 text-white" /> : <span className="text-xs font-bold text-surface-500">{i + 1}</span>}
                  </div>
                  <span className="text-sm font-medium text-surface-700 dark:text-surface-200 flex-1 truncate text-left">{result.title}</span>
                  <span className="text-sm font-bold text-surface-900 dark:text-white">{result.score}</span>
                </div>
                <div className="w-full bg-surface-100 dark:bg-surface-800 rounded-full h-4 overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${i === 0 ? 'bg-yellow-500' : i === 1 ? 'bg-gray-400' : i === 2 ? 'bg-orange-600' : 'bg-primary-500'}`}
                    initial={{ width: '0%' }}
                    animate={{ width: `${barWidth}%` }}
                    transition={{ duration: 1.5, delay: i * 0.25, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="max-w-md mx-auto bg-surface-100 dark:bg-surface-800 rounded-full h-2 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-indigo-500 to-yellow-500 rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  );
}
