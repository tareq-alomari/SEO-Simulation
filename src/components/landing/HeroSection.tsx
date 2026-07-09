'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Play, ArrowDown, Search, Globe, Server, BarChart3 } from 'lucide-react';
import { useTranslation } from '@/components/providers/LanguageProvider';

const floatingIcons = [
  { Icon: Search, delay: 0, x: -120, y: -80 },
  { Icon: Globe, delay: 0.5, x: 130, y: -60 },
  { Icon: Server, delay: 1, x: -100, y: 70 },
  { Icon: BarChart3, delay: 1.5, x: 110, y: 80 },
];

export function HeroSection() {
  const { t } = useTranslation();

  const badges = [
    t('hero.badge1'), t('hero.badge2'), t('hero.badge3'),
    t('hero.badge4'), t('hero.badge5'), t('hero.badge6'),
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="network-grid absolute inset-0 opacity-30" />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        {floatingIcons.map(({ Icon, delay, x, y }) => (
          <motion.div
            key={delay}
            className="absolute hidden md:block"
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{ opacity: [0, 1, 1, 0], x: [0, x, x, 0], y: [0, y, y, 0] }}
            transition={{ duration: 8, delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center">
              <Icon className="w-6 h-6 text-primary-500" />
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm text-surface-600 dark:text-surface-300">
            <div className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
            {t('hero.learning')}
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6"
        >
          <span className="gradient-text">{t('hero.title')}</span>
          <br />
          <span className="text-surface-900 dark:text-white">{t('hero.title2')}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-surface-500 dark:text-surface-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          {t('hero.desc')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/simulation"
            className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold text-lg shadow-xl shadow-primary-500/25 hover:shadow-primary-500/40 hover:scale-105 transition-all duration-300"
          >
            <Play className="w-5 h-5 group-hover:animate-pulse" />
            {t('hero.start')}
          </Link>
          <Link
            href="#stages"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl glass text-surface-700 dark:text-surface-200 font-semibold text-lg hover:bg-white/30 dark:hover:bg-surface-800/50 transition-all duration-300"
          >
            {t('hero.explore')}
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 grid grid-cols-3 sm:grid-cols-6 gap-4 max-w-2xl mx-auto"
        >
          {badges.map((label) => (
            <div
              key={label}
              className="px-3 py-2 rounded-xl glass text-xs font-medium text-surface-500 dark:text-surface-400 text-center"
            >
              {label}
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-surface-300 dark:border-surface-600 flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-primary-500 animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
}
