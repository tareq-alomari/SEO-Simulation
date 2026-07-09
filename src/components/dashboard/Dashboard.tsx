'use client';

import { motion } from 'framer-motion';
import { RefreshCw, Sliders, Gauge, FileText, Link as LinkIcon, Shield, Image, Video, MessageSquare, FileJson, Globe, GitBranch } from 'lucide-react';
import { useTranslation } from '@/components/providers/LanguageProvider';

interface DashboardConfig {
  pageCount: number;
  siteSpeed: number;
  contentQuality: number;
  internalLinks: number;
  backlinks: number;
  hasSitemap: boolean;
  hasRobots: boolean;
  hasHTTPS: boolean;
  hasStructuredData: boolean;
  hasImages: boolean;
  hasVideos: boolean;
  hasFAQ: boolean;
}

interface DashboardProps {
  config: DashboardConfig;
  onChange: (config: DashboardConfig) => void;
  onRestart: () => void;
}

const controls: { key: keyof DashboardConfig; labelKey: string; icon: any; type: 'range' | 'number' | 'boolean'; min?: number; max?: number }[] = [
  { key: 'pageCount', labelKey: 'dash.pageCount', icon: FileText, type: 'number', min: 1, max: 100 },
  { key: 'siteSpeed', labelKey: 'dash.siteSpeed', icon: Gauge, type: 'range', min: 0, max: 100 },
  { key: 'contentQuality', labelKey: 'dash.contentQuality', icon: FileText, type: 'range', min: 0, max: 100 },
  { key: 'internalLinks', labelKey: 'dash.internalLinks', icon: LinkIcon, type: 'number', min: 0, max: 500 },
  { key: 'backlinks', labelKey: 'dash.backlinks', icon: LinkIcon, type: 'number', min: 0, max: 10000 },
  { key: 'hasSitemap', labelKey: 'dash.sitemap', icon: GitBranch, type: 'boolean' },
  { key: 'hasRobots', labelKey: 'dash.robots', icon: Shield, type: 'boolean' },
  { key: 'hasHTTPS', labelKey: 'dash.https', icon: Globe, type: 'boolean' },
  { key: 'hasStructuredData', labelKey: 'dash.structuredData', icon: FileJson, type: 'boolean' },
  { key: 'hasImages', labelKey: 'dash.images', icon: Image, type: 'boolean' },
  { key: 'hasVideos', labelKey: 'dash.videos', icon: Video, type: 'boolean' },
  { key: 'hasFAQ', labelKey: 'dash.faq', icon: MessageSquare, type: 'boolean' },
];

export function Dashboard({ config, onChange, onRestart }: DashboardProps) {
  const { t } = useTranslation();

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-surface-900 dark:text-white flex items-center gap-2">
          <Sliders className="w-5 h-5 text-primary-500" />
          {t('dashboard.title')}
        </h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRestart}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          {t('dashboard.restart')}
        </motion.button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {controls.map(({ key, labelKey, icon: Icon, type, min, max }) => (
          <div key={key} className="glass rounded-xl p-3">
            <div className="flex items-center gap-2 mb-2">
              <Icon className="w-3.5 h-3.5 text-primary-500" />
              <label className="text-xs text-surface-500 truncate">{t(labelKey)}</label>
            </div>
            {type === 'boolean' ? (
              <button onClick={() => onChange({ ...config, [key]: !config[key] })}
                className={`w-9 h-4.5 rounded-full transition-colors relative ${config[key] ? 'bg-green-500' : 'bg-surface-300 dark:bg-surface-600'}`}>
                <div className={`w-3.5 h-3.5 bg-white rounded-full absolute top-0.5 transition-all ${config[key] ? 'left-[18px]' : 'left-0.5'}`} />
              </button>
            ) : type === 'range' ? (
              <div className="flex items-center gap-2">
                <input type="range" min={min ?? 0} max={max ?? 100} value={config[key] as number}
                  onChange={e => onChange({ ...config, [key]: parseInt(e.target.value) })}
                  className="flex-1 h-1.5 bg-surface-200 dark:bg-surface-700 rounded-full appearance-none cursor-pointer
                    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3
                    [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary-500" />
                <span className="text-xs font-medium text-surface-600 dark:text-surface-300 w-6 text-right">{config[key]}</span>
              </div>
            ) : (
              <input type="number" min={min} max={max} value={config[key] as number}
                onChange={e => onChange({ ...config, [key]: parseInt(e.target.value) || 0 })}
                className="w-full px-2 py-1 text-xs rounded-lg bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-200 border border-surface-200 dark:border-surface-700" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
