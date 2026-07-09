'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Database, CheckCircle, Clock, Image, Link as LinkIcon, Hash, Globe, Shield, Gauge, FileJson, Activity } from 'lucide-react';
import { useTranslation } from '@/components/providers/LanguageProvider';
import type { IndexData, WebsitePage } from '@/lib/types';

const indexFields: { key: keyof IndexData; labelKey: string; icon: any }[] = [
  { key: 'title', labelKey: 'seo.titleTag', icon: Hash },
  { key: 'metaDescription', labelKey: 'seo.metaDesc', icon: FileJson },
  { key: 'keywords', labelKey: 'seo.keywords', icon: Hash },
  { key: 'content', labelKey: 'indexing.content', icon: FileJson },
  { key: 'language', labelKey: 'indexing.lang', icon: Globe },
  { key: 'structuredData', labelKey: 'seo.structuredData', icon: Shield },
  { key: 'canonical', labelKey: 'seo.canonical', icon: LinkIcon },
  { key: 'internalLinks', labelKey: 'seo.internalLinks', icon: LinkIcon },
  { key: 'externalLinks', labelKey: 'indexing.extLinks', icon: LinkIcon },
  { key: 'pageSpeed', labelKey: 'seo.speed', icon: Gauge },
  { key: 'images', labelKey: 'crawling.images', icon: Image },
  { key: 'coreWebVitals', labelKey: 'ranking.factor.coreWebVitals', icon: Activity },
];

const customLabels: Record<string, Record<string, string>> = {
  en: {
    'indexing.content': 'Content Preview',
    'indexing.lang': 'Language',
    'indexing.extLinks': 'External Links',
  },
  ar: {
    'indexing.content': 'معاينة المحتوى',
    'indexing.lang': 'اللغة',
    'indexing.extLinks': 'الروابط الخارجية',
  },
};

export function StageIndexing({ pages, indexData }: { pages: WebsitePage[]; indexData: IndexData | null }) {
  const { t, lang } = useTranslation();
  const indexed = pages.filter(p => p.indexed).length;

  const formatValue = (key: string, value: unknown): string => {
    if (typeof value === 'boolean') return value ? `✅ ${t('yes')}` : `❌ ${t('no')}`;
    if (Array.isArray(value)) return value.join(', ');
    if (typeof value === 'object' && value !== null) {
      const v = value as { lcp?: number; fid?: number; cls?: number };
      return `LCP: ${v.lcp ?? '?'}s · FID: ${v.fid ?? '?'}ms · CLS: ${v.cls ?? '?'}`;
    }
    return String(value ?? '');
  };

  const getLabel = (field: typeof indexFields[0]) => {
    const custom = customLabels[lang]?.[field.labelKey];
    return custom || t(field.labelKey);
  };

  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 text-orange-500 text-sm mb-6"
      >
        <Database className="w-4 h-4" />
        {t('indexing.badge')}
      </motion.div>

      <h3 className="text-2xl font-bold text-surface-900 dark:text-white mb-6">{t('indexing.title')}</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-6">
        <div className="glass rounded-2xl p-6 text-left">
          <h4 className="text-lg font-semibold text-surface-900 dark:text-white mb-4 flex items-center gap-2">
            <Database className="w-5 h-5 text-orange-500" />
            {t('indexing.db')}
          </h4>
          {indexData ? (
            <div className="space-y-1 max-h-80 overflow-y-auto pr-1 scrollbar-hide">
              {indexFields.map(f => (
                <div key={f.key} className="flex items-center justify-between py-1.5 border-b border-surface-100 dark:border-surface-800 last:border-0">
                  <span className="flex items-center gap-2 text-sm text-surface-500">
                    <f.icon className="w-3.5 h-3.5 flex-shrink-0" />
                    {getLabel(f)}
                  </span>
                  <span className="text-sm font-medium text-surface-700 dark:text-surface-200 truncate max-w-[200px] text-right">
                    {formatValue(f.key, indexData[f.key])}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center h-40 text-surface-400">
              <Clock className="w-8 h-8 animate-spin-slow" />
            </div>
          )}
        </div>

        <div className="glass rounded-2xl p-6 text-left">
          <h4 className="text-lg font-semibold text-surface-900 dark:text-white mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-500" />
            {t('indexing.progress')}
          </h4>
          <div className="flex justify-between text-sm mb-4">
            <span className="text-surface-500">{t('indexing.pages')}</span>
            <span className="font-bold text-green-500">{indexed} / {pages.length}</span>
          </div>
          <div className="space-y-2 max-h-80 overflow-y-auto scrollbar-hide">
            <AnimatePresence>
              {pages.map((page, i) => (
                <motion.div
                  key={page.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: page.indexed ? 1 : 0.4, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`flex items-center gap-3 p-2 rounded-lg transition-all ${page.indexed ? 'bg-green-500/10 border border-green-500/20' : 'bg-surface-100 dark:bg-surface-800'}`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${page.indexed ? 'bg-green-500' : 'bg-surface-300 dark:bg-surface-600'}`}>
                    {page.indexed && <CheckCircle className="w-4 h-4 text-white" />}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-surface-700 dark:text-surface-200 truncate">{page.name}</div>
                    <div className="text-xs text-surface-400 truncate">{page.path}</div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {indexed === pages.length && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-500/20 text-green-500 font-semibold"
        >
          <CheckCircle className="w-5 h-5" />
          {t('indexing.success', { n: pages.length })}
        </motion.div>
      )}
    </div>
  );
}
