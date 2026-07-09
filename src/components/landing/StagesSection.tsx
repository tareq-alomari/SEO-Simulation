'use client';

import { motion } from 'framer-motion';
import {
  Globe, Search, FileText, Database, BarChart3, TrendingUp,
  Network, GitBranch, Layers
} from 'lucide-react';
import { useTranslation } from '@/components/providers/LanguageProvider';

const stageKeys = [
  { icon: Globe, key: 'publish', color: 'from-blue-500 to-blue-600' },
  { icon: Network, key: 'internet', color: 'from-purple-500 to-purple-600' },
  { icon: Search, key: 'crawling', color: 'from-green-500 to-green-600' },
  { icon: GitBranch, key: 'graph', color: 'from-teal-500 to-teal-600' },
  { icon: Database, key: 'indexing', color: 'from-orange-500 to-orange-600' },
  { icon: BarChart3, key: 'ranking', color: 'from-red-500 to-red-600' },
  { icon: FileText, key: 'search', color: 'from-pink-500 to-pink-600' },
  { icon: TrendingUp, key: 'race', color: 'from-indigo-500 to-indigo-600' },
  { icon: Layers, key: 'serp', color: 'from-cyan-500 to-cyan-600' },
];

export function StagesSection() {
  const { t } = useTranslation();

  return (
    <section id="stages" className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-surface-900 dark:text-white mb-4">
            {t('stages.title')}
          </h2>
          <p className="text-lg text-surface-500 dark:text-surface-400 max-w-2xl mx-auto">
            {t('stages.desc')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stageKeys.map((stage, i) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={stage.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group relative p-6 rounded-2xl glass hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stage.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-2">
                  {t(`stages.${stage.key}`)}
                </h3>
                <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">
                  {t(`stages.${stage.key}.desc`)}
                </p>
                <div className="mt-4 flex items-center gap-1 text-xs text-primary-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>{i + 1}</span>
                  <div className="h-px flex-1 bg-gradient-to-r from-primary-500/50 to-transparent" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
