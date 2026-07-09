'use client';

import { Search, Link2, Settings, ToggleLeft, ToggleRight } from 'lucide-react';
import { useTranslation } from '@/components/providers/LanguageProvider';
import type { SEOConfig } from '@/lib/types';

const onPageFields: { key: keyof SEOConfig['onPage']; type: 'text' | 'number' | 'boolean' | 'range'; labelKey: string }[] = [
  { key: 'title', type: 'text', labelKey: 'seo.titleTag' },
  { key: 'metaDescription', type: 'text', labelKey: 'seo.metaDesc' },
  { key: 'h1', type: 'text', labelKey: 'seo.h1' },
  { key: 'keywords', type: 'text', labelKey: 'seo.keywords' },
  { key: 'internalLinks', type: 'number', labelKey: 'seo.internalLinks' },
  { key: 'altText', type: 'boolean', labelKey: 'seo.altText' },
  { key: 'contentQuality', type: 'range', labelKey: 'seo.contentQuality' },
  { key: 'schema', type: 'boolean', labelKey: 'seo.schema' },
];

const offPageFields: { key: keyof SEOConfig['offPage']; type: 'number' | 'boolean'; labelKey: string }[] = [
  { key: 'backlinks', type: 'number', labelKey: 'seo.backlinks' },
  { key: 'socialSignals', type: 'boolean', labelKey: 'seo.social' },
  { key: 'mentions', type: 'number', labelKey: 'seo.mentions' },
  { key: 'authority', type: 'number', labelKey: 'seo.authority' },
];

const techFields: { key: keyof SEOConfig['technical']; type: 'boolean' | 'number'; labelKey: string }[] = [
  { key: 'https', type: 'boolean', labelKey: 'seo.https' },
  { key: 'speed', type: 'number', labelKey: 'seo.speed' },
  { key: 'responsive', type: 'boolean', labelKey: 'seo.responsive' },
  { key: 'sitemap', type: 'boolean', labelKey: 'seo.sitemap' },
  { key: 'robotsTxt', type: 'boolean', labelKey: 'seo.robots' },
  { key: 'canonical', type: 'boolean', labelKey: 'seo.canonical' },
  { key: 'structuredData', type: 'boolean', labelKey: 'seo.structuredData' },
];

interface SEOPanelProps {
  config: SEOConfig;
  onChange: (config: SEOConfig) => void;
}

export function SEOPanel({ config, onChange }: SEOPanelProps) {
  const { t } = useTranslation();

  const updateField = (section: 'onPage' | 'offPage' | 'technical', key: string, value: string | number | boolean) => {
    onChange({ ...config, [section]: { ...config[section], [key]: value } });
  };

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-surface-900 dark:text-white flex items-center gap-2">
          <Settings className="w-5 h-5 text-primary-500" />
          {t('seo.title')}
        </h3>
        <button
          onClick={() => onChange({ ...config, enabled: !config.enabled })}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            config.enabled ? 'bg-green-500/20 text-green-500' : 'bg-red-500/10 text-red-500'
          }`}
        >
          {config.enabled ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
          {config.enabled ? t('seo.on') : t('seo.off')}
        </button>
      </div>

      <div className={`space-y-6 transition-opacity ${!config.enabled ? 'opacity-40 pointer-events-none' : ''}`}>
        <Section title={t('seo.onpage')} icon={Search} fields={onPageFields} section="onPage" config={config} onChange={updateField} />
        <Section title={t('seo.offpage')} icon={Link2} fields={offPageFields} section="offPage" config={config} onChange={updateField} />
        <Section title={t('seo.technical')} icon={Settings} fields={techFields} section="technical" config={config} onChange={updateField} />
      </div>
    </div>
  );
}

function Section({ title, icon: Icon, fields, section, config, onChange }: {
  title: string; icon: any; fields: any[]; section: 'onPage' | 'offPage' | 'technical';
  config: SEOConfig; onChange: (s: 'onPage' | 'offPage' | 'technical', k: string, v: string | number | boolean) => void;
}) {
  const { t } = useTranslation();
  return (
    <div>
      <h4 className="flex items-center gap-2 text-sm font-semibold text-surface-700 dark:text-surface-200 mb-3 uppercase tracking-wider">
        <Icon className="w-4 h-4" />
        {title}
      </h4>
      <div className="space-y-2">
        {fields.map((field) => {
          const value = config[section][field.key as keyof typeof config[typeof section]];
          return (
            <div key={field.key} className="flex items-center justify-between py-1.5">
              <label className="text-sm text-surface-500">{t(field.labelKey)}</label>
              {field.type === 'boolean' ? (
                <button onClick={() => onChange(section, field.key, !value)}
                  className={`w-10 h-5 rounded-full transition-colors relative ${value ? 'bg-green-500' : 'bg-surface-300 dark:bg-surface-600'}`}>
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all ${value ? 'left-5' : 'left-0.5'}`} />
                </button>
              ) : field.type === 'range' ? (
                <div className="flex items-center gap-2">
                  <input type="range" min={0} max={100} value={value as number}
                    onChange={e => onChange(section, field.key, parseInt(e.target.value))}
                    className="w-20 h-1.5 bg-surface-200 dark:bg-surface-700 rounded-full appearance-none cursor-pointer
                      [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3
                      [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary-500" />
                  <span className="text-xs font-medium text-surface-600 dark:text-surface-300 w-7 text-right">{value}</span>
                </div>
              ) : field.type === 'number' ? (
                <input type="number" value={value as number}
                  onChange={e => onChange(section, field.key, parseInt(e.target.value) || 0)}
                  className="w-20 px-2 py-1 text-xs rounded-lg bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-200 border border-surface-200 dark:border-surface-700 text-right" />
              ) : (
                <input type="text" value={value as string}
                  onChange={e => onChange(section, field.key, e.target.value)}
                  className="w-36 px-2 py-1 text-xs rounded-lg bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-200 border border-surface-200 dark:border-surface-700" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
