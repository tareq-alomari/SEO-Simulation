'use client';

import { useState } from 'react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useLanguage, useTranslation } from '@/components/providers/LanguageProvider';
import Link from 'next/link';
import { Sun, Moon, Globe, Menu, X } from 'lucide-react';

export function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-semibold text-surface-900 dark:text-white">SEO Sim</span>
          </Link>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/" className="text-sm text-surface-600 dark:text-surface-300 hover:text-primary-500 transition-colors">
              {t('nav.home')}
            </Link>
            <Link href="/simulation" className="text-sm text-surface-600 dark:text-surface-300 hover:text-primary-500 transition-colors">
              {t('nav.simulation')}
            </Link>

            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-200 hover:bg-surface-200 dark:hover:bg-surface-700 transition-all"
            >
              <Globe className="w-3.5 h-3.5" />
              {t('nav.lang')}
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 hover:bg-surface-200 dark:hover:bg-surface-700 transition-all"
              aria-label={t('nav.theme')}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-surface-600 dark:text-surface-300"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden glass border-t border-white/10 px-4 py-4 space-y-3">
          <Link href="/" className="block text-sm text-surface-600 dark:text-surface-300">{t('nav.home')}</Link>
          <Link href="/simulation" className="block text-sm text-surface-600 dark:text-surface-300">{t('nav.simulation')}</Link>
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full text-sm bg-surface-100 dark:bg-surface-800"
            >
              <Globe className="w-3.5 h-3.5" />
              {t('nav.lang')}
            </button>
            <button onClick={toggleTheme} className="p-2 rounded-full bg-surface-100 dark:bg-surface-800" aria-label={t('nav.theme')}>
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
