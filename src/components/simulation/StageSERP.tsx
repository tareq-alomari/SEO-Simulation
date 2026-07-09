'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, ChevronDown, ChevronRight, ExternalLink, GraduationCap, Clock, Users, Award } from 'lucide-react';
import { useTranslation } from '@/components/providers/LanguageProvider';
import type { SearchResult } from '@/lib/types';

const peopleAlsoAsk = [
  {
    q: 'How long does it take to learn Python?',
    a: 'Most beginners can learn Python fundamentals in 6-8 weeks with consistent study. Becoming proficient typically takes 4-6 months of regular practice building projects.',
  },
  {
    q: 'Is Python or JavaScript better for web development?',
    a: 'Both are excellent. Python (with Django/FastAPI) excels at backend development, data processing, and AI. JavaScript (Node.js/React) dominates front-end and full-stack development.',
  },
  {
    q: 'What is the best Python course for beginners?',
    a: 'The best course depends on your learning style. Look for courses with hands-on projects, active communities, and up-to-date content. Our recommended course has a 4.8 rating with over 1,200 reviews.',
  },
  {
    q: 'Do I need to know math for Python programming?',
    a: 'Basic math (arithmetic, logic) is sufficient for general programming. Advanced fields like data science and machine learning require statistics and linear algebra.',
  },
];

const knowledgePanel = {
  title: 'Python Programming',
  subtitle: 'Course Platform',
  description: 'Comprehensive Python & Django web development course with hands-on projects, expert instructors, and lifetime access.',
  rating: 4.8,
  reviews: '1.2K',
  instructor: 'Dr. Ahmed Hassan',
  students: '45K+',
  duration: '42 hours',
  level: 'All Levels',
  lastUpdated: '2026',
};

function StarRating({ rating, count }: { rating: number; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      <span className="flex">
        {[1, 2, 3, 4, 5].map(i => (
          <Star key={i} className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? 'text-yellow-500 fill-yellow-500' : 'text-surface-300'}`} />
        ))}
      </span>
      <span className="text-surface-600 dark:text-surface-400">{rating}</span>
      {count && <span className="text-surface-400">({count.toLocaleString()})</span>}
    </span>
  );
}

function PeopleAlsoAsk() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="rounded-xl border border-surface-200 dark:border-surface-700 overflow-hidden">
      <div className="px-4 py-3 font-semibold text-surface-900 dark:text-white border-b border-surface-200 dark:border-surface-700">
        People also ask
      </div>
      {peopleAlsoAsk.map((item, i) => (
        <div key={i} className="border-b border-surface-200 dark:border-surface-700 last:border-0">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors"
          >
            <ChevronDown className={`w-4 h-4 text-surface-400 transition-transform flex-shrink-0 ${openIndex === i ? 'rotate-0' : '-rotate-90'}`} />
            <span className="text-sm font-medium text-surface-800 dark:text-surface-200">{item.q}</span>
          </button>
          <AnimatePresence>
            {openIndex === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="px-12 pb-3 text-sm text-surface-500 dark:text-surface-400 leading-relaxed">
                  {item.a}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

function KnowledgePanel() {
  return (
    <div className="glass rounded-2xl p-5 shadow-lg">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-primary-500/30">
        <GraduationCap className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-lg font-bold text-surface-900 dark:text-white text-center">{knowledgePanel.title}</h3>
      <p className="text-xs text-primary-500 font-medium text-center mb-3">{knowledgePanel.subtitle}</p>
      <p className="text-xs text-surface-500 dark:text-surface-400 text-center mb-4 leading-relaxed">{knowledgePanel.description}</p>
      <div className="flex justify-center mb-3">
        <StarRating rating={knowledgePanel.rating} />
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-surface-600 dark:text-surface-300">
          <Award className="w-3.5 h-3.5 text-primary-500" />
          <span>Instructor: <strong>{knowledgePanel.instructor}</strong></span>
        </div>
        <div className="flex items-center gap-2 text-xs text-surface-600 dark:text-surface-300">
          <Users className="w-3.5 h-3.5 text-primary-500" />
          <span>{knowledgePanel.students} students enrolled</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-surface-600 dark:text-surface-300">
          <Clock className="w-3.5 h-3.5 text-primary-500" />
          <span>{knowledgePanel.duration} · {knowledgePanel.level}</span>
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-surface-200 dark:border-surface-700 flex items-center justify-between text-xs">
        <span className="text-surface-400">Updated {knowledgePanel.lastUpdated}</span>
        <span className="text-primary-500 font-medium flex items-center gap-1">
          Visit site <ExternalLink className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}

export function StageSERP({ results, query }: { results: SearchResult[]; query: string }) {
  const { t } = useTranslation();
  const mainResult = results[0];

  return (
    <div>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-500 text-sm mb-6 mx-auto block w-fit"
      >
        <Search className="w-4 h-4" />
        {t('serp.badge')}
      </motion.div>

      <div className="flex gap-6 items-start">
        <div className="flex-1 min-w-0 space-y-4">
          {/* Google-style search bar */}
          <div className="glass rounded-2xl p-3 flex items-center gap-3 shadow-lg border border-surface-200 dark:border-surface-700">
            <Search className="w-5 h-5 text-surface-400 flex-shrink-0" />
            <span className="text-surface-700 dark:text-surface-200 font-medium">{query || 'search results'}</span>
          </div>

          {/* Result count */}
          <p className="text-sm text-surface-500">About {results.length * 150 + Math.floor(Math.random() * 500)} results (0.{Math.floor(Math.random() * 90) + 10} seconds)</p>

          {/* Featured snippet */}
          {mainResult?.featuredSnippet && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-xl p-4 border-l-4 border-primary-500 shadow-sm"
            >
              <span className="text-xs font-semibold text-primary-500 uppercase tracking-wider">Featured snippet</span>
              <h4 className="text-lg font-semibold text-surface-900 dark:text-white mt-1">{mainResult.title}</h4>
              <p className="text-sm text-surface-600 dark:text-surface-300 mt-1 leading-relaxed">{mainResult.description}</p>
              <div className="flex items-center gap-3 mt-2 text-xs text-surface-400">
                <span className="text-green-600 dark:text-green-400 font-medium">{mainResult.url}</span>
                <StarRating rating={mainResult.ratings || 0} count={mainResult.reviewCount} />
              </div>
            </motion.div>
          )}

          {/* People Also Ask */}
          <PeopleAlsoAsk />

          {/* Search Results */}
          {results.map((result, i) => (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="group"
            >
              <div className="text-xs text-surface-500 mb-0.5 flex items-center gap-2">
                {result.breadcrumb?.map((crumb, ci) => (
                  <span key={ci} className="flex items-center gap-1">
                    {ci > 0 && <ChevronRight className="w-2.5 h-2.5" />}
                    {crumb}
                  </span>
                ))}
                {result.url && <span className="text-green-700 dark:text-green-400 font-medium ml-1">› {result.url.replace('https://', '')}</span>}
              </div>

              <h3 className="text-lg font-medium text-primary-600 dark:text-primary-400 hover:underline cursor-pointer">
                {result.title}
              </h3>

              <div className="text-sm text-green-700 dark:text-green-400 mb-0.5 truncate">
                {result.url}{result.date && <span className="text-surface-400 ml-2">{result.date}</span>}
              </div>

              <p className="text-sm text-surface-700 dark:text-surface-300 leading-relaxed mb-1">
                {result.description}
              </p>

              {result.ratings && (
                <div className="mt-0.5">
                  <StarRating rating={result.ratings} count={result.reviewCount} />
                </div>
              )}

              {/* Rich snippet badges */}
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                {result.richSnippet && <span className="px-2 py-0.5 rounded text-xs bg-primary-500/10 text-primary-500 font-medium">Rich snippet</span>}
                {result.images && <span className="px-2 py-0.5 rounded text-xs bg-green-500/10 text-green-600 font-medium">Has images</span>}
                {result.videos && <span className="px-2 py-0.5 rounded text-xs bg-purple-500/10 text-purple-600 font-medium">Has videos</span>}
                {result.faq && <span className="px-2 py-0.5 rounded text-xs bg-orange-500/10 text-orange-600 font-medium">FAQ</span>}
              </div>

              {/* Site links for #1 result */}
              {i === 0 && result.siteLinks && result.siteLinks.length > 0 && (
                <div className="mt-2 ml-0 grid grid-cols-2 gap-x-4 gap-y-1">
                  {result.siteLinks.map((link, li) => (
                    <div key={li} className="flex items-center gap-1 text-xs text-primary-600 dark:text-primary-400 hover:underline cursor-pointer">
                      <span>{link.title}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Knowledge Panel - right sidebar, hidden on mobile */}
        <div className="hidden lg:block w-80 flex-shrink-0">
          <div className="lg:sticky lg:top-24">
            <KnowledgePanel />
          </div>
        </div>
      </div>
    </div>
  );
}
