'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Globe, Home, BookOpen, Package, Mail, FileText, HelpCircle, Shield, MessageSquare, CheckCircle, Clock, Server, Cloud, Lock, Radio } from 'lucide-react';
import { useTranslation } from '@/components/providers/LanguageProvider';

const allPages = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'About', path: '/about', icon: BookOpen },
  { name: 'Blog', path: '/blog', icon: FileText },
  { name: 'Blog Post 1', path: '/blog/post-1', icon: FileText },
  { name: 'Blog Post 2', path: '/blog/post-2', icon: FileText },
  { name: 'Products', path: '/products', icon: Package },
  { name: 'Product 1', path: '/products/product-1', icon: Package },
  { name: 'Product 2', path: '/products/product-2', icon: Package },
  { name: 'Contact', path: '/contact', icon: Mail },
  { name: 'FAQ', path: '/faq', icon: HelpCircle },
  { name: 'Privacy', path: '/privacy', icon: Shield },
  { name: 'Terms', path: '/terms', icon: MessageSquare },
];

const deploySteps = [
  { key: 'dns', icon: Radio, label: 'DNS Propagation' },
  { key: 'server', icon: Server, label: 'Web Server Config' },
  { key: 'ssl', icon: Lock, label: 'SSL Certificate' },
  { key: 'cdn', icon: Cloud, label: 'CDN Distribution' },
];

export function StagePublish({ progress }: { progress: number }) {
  const { t } = useTranslation();

  const activeStep = useMemo(() => {
    if (progress === 0) return -1;
    if (progress <= 30) return 0;
    if (progress <= 70) return 1;
    if (progress < 100) return 2;
    return 3;
  }, [progress]);

  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 text-primary-500 text-sm mb-6"
      >
        <Globe className="w-4 h-4" />
        {t('publish.badge')}
      </motion.div>

      <h3 className="text-2xl font-bold text-surface-900 dark:text-white mb-4">{t('publish.title')}</h3>

      {/* Deployment steps */}
      <div className="flex items-center justify-center gap-4 mb-6 max-w-xl mx-auto">
        {deploySteps.map((step, i) => {
          const Icon = step.icon;
          const status = i < activeStep ? 'done' : i === activeStep ? 'active' : 'pending';
          return (
            <div key={step.key} className="flex items-center gap-1">
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                status === 'done' ? 'bg-green-500/20 text-green-600 dark:text-green-400' :
                status === 'active' ? 'bg-primary-500/20 text-primary-500 ring-2 ring-primary-500/30' :
                'bg-surface-100 dark:bg-surface-800 text-surface-400'
              }`}>
                {status === 'done' ? (
                  <CheckCircle className="w-3.5 h-3.5" />
                ) : status === 'active' ? (
                  <div className="w-3.5 h-3.5 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Clock className="w-3.5 h-3.5" />
                )}
                {step.label}
              </div>
              {i < deploySteps.length - 1 && <span className="text-surface-300 dark:text-surface-600 text-xs">→</span>}
            </div>
          );
        })}
      </div>

      {/* Page grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 max-w-3xl mx-auto mb-6">
        {allPages.map((page, i) => {
          const Icon = page.icon;
          const isLive = progress === 100;
          const isUploading = progress > 0 && progress < 100 && i <= Math.floor((progress / 100) * allPages.length);
          return (
            <motion.div
              key={page.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: isUploading && i === Math.floor((progress / 100) * allPages.length) ? [1, 1.05, 1] : 1,
              }}
              transition={{ delay: i * 0.06 }}
              className={`p-3 rounded-xl text-center group transition-all ${
                isLive ? 'glass border border-green-500/20 shadow-lg shadow-green-500/5' :
                isUploading ? 'glass border border-primary-500/20' :
                'glass'
              }`}
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mx-auto mb-1.5 group-hover:scale-110 transition-transform ${
                isLive ? 'bg-gradient-to-br from-green-400 to-green-600' :
                isUploading ? 'bg-gradient-to-br from-primary-400 to-primary-600' :
                'bg-surface-200 dark:bg-surface-700'
              }`}>
                <Icon className={`w-4 h-4 ${isLive || isUploading ? 'text-white' : 'text-surface-400'}`} />
              </div>
              <span className="text-xs font-medium text-surface-700 dark:text-surface-200 block truncate">{page.name}</span>
              <span className="text-[10px] text-surface-400 block truncate">{page.path}</span>
              {isLive && <CheckCircle className="w-3 h-3 text-green-500 mx-auto mt-1" />}
            </motion.div>
          );
        })}
      </div>

      {progress === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary-500/10 text-primary-500 font-medium"
        >
          <Globe className="w-5 h-5" />
          {t('publish.ready')}
        </motion.div>
      ) : progress < 100 ? (
        <div className="space-y-4 max-w-md mx-auto">
          <div className="flex items-center justify-center gap-3 text-primary-500">
            <div className="w-3 h-3 rounded-full bg-primary-500 animate-pulse" />
            <span className="font-medium">{t('publish.publishing')}</span>
          </div>
          <div className="bg-surface-100 dark:bg-surface-800 rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className="flex justify-center gap-1">
            {[0, 1, 2, 3, 4].map(i => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-accent-500"
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
              />
            ))}
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-green-500/20 text-green-500 font-semibold"
        >
          <CheckCircle className="w-5 h-5" />
          Live — 12 pages deployed successfully
        </motion.div>
      )}
    </div>
  );
}
