'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, Mic, X } from 'lucide-react';
import { useTranslation } from '@/components/providers/LanguageProvider';

interface StageSearchQueryProps {
  autoQuery?: string;
  onSearch: (query: string) => void;
}

const autocompleteSuggestions = [
  'best python course',
  'learn django web development',
  'python for beginners tutorial',
  'python vs javascript',
  'django rest framework guide',
  'python certification online',
];

export function StageSearchQuery({ autoQuery, onSearch }: StageSearchQueryProps) {
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement>(null);
  const autoTriggered = useRef(false);
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1);

  useEffect(() => {
    if (autoQuery && !autoTriggered.current) {
      autoTriggered.current = true;
      const timer = setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.value = autoQuery;
          setInputValue(autoQuery);
        }
        setTimeout(() => onSearch(autoQuery), 400);
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [autoQuery, onSearch]);

  const filteredSuggestions = autocompleteSuggestions.filter(
    s => s.includes(inputValue.toLowerCase()) && inputValue.length > 0
  );

  const suggestions = [
    t('search.suggestion1'), t('search.suggestion2'),
    t('search.suggestion3'), t('search.suggestion4'),
  ];

  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 text-pink-500 text-sm mb-6"
      >
        <Search className="w-4 h-4" />
        {t('search.badge')}
      </motion.div>

      <h3 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">{t('search.title')}</h3>
      <p className="text-sm text-surface-400 mb-6">{t('search.hint')}</p>

      <div className="max-w-xl mx-auto mb-8">
        {/* Google-style search bar */}
        <div className="relative">
          <div className="glass rounded-full p-1 flex items-center gap-2 shadow-lg border border-surface-200 dark:border-surface-700 hover:shadow-xl transition-shadow">
            <div className="pl-5">
              <Search className="w-5 h-5 text-surface-400" />
            </div>
            <input
              ref={inputRef}
              type="text"
              placeholder={t('search.placeholder')}
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setShowSuggestions(true);
                setSelectedSuggestion(-1);
              }}
              onFocus={() => setShowSuggestions(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const val = inputRef.current?.value;
                  if (val) { autoTriggered.current = true; onSearch(val); setShowSuggestions(false); }
                }
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setSelectedSuggestion(p => Math.min(p + 1, filteredSuggestions.length - 1));
                }
                if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setSelectedSuggestion(p => Math.max(p - 1, 0));
                }
                if (e.key === 'Escape') setShowSuggestions(false);
              }}
              className="flex-1 bg-transparent border-none outline-none text-surface-900 dark:text-white placeholder:text-surface-400 py-3.5 text-base"
            />
            {inputValue && (
              <button onClick={() => { setInputValue(''); if (inputRef.current) inputRef.current.value = ''; }} className="p-2 text-surface-400 hover:text-surface-600">
                <X className="w-4 h-4" />
              </button>
            )}
            <div className="w-px h-6 bg-surface-200 dark:bg-surface-700" />
            <button className="p-2 text-surface-400 hover:text-primary-500 mr-1">
              <Mic className="w-5 h-5" />
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const val = inputRef.current?.value;
                if (val) { autoTriggered.current = true; onSearch(val); setShowSuggestions(false); }
              }}
              className="px-8 py-3 rounded-full bg-primary-500 text-white font-medium hover:bg-primary-600 transition-colors mr-1"
            >
              {t('search.button')}
            </motion.button>
          </div>

          {/* Autocomplete dropdown */}
          <AnimatePresence>
            {showSuggestions && filteredSuggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="absolute top-full left-0 right-0 mt-2 glass rounded-2xl shadow-xl border border-surface-200 dark:border-surface-700 overflow-hidden z-10"
              >
                {filteredSuggestions.map((s, i) => (
                  <button
                    key={s}
                    onClick={() => {
                      setInputValue(s);
                      if (inputRef.current) inputRef.current.value = s;
                      setShowSuggestions(false);
                      autoTriggered.current = true;
                      onSearch(s);
                    }}
                    className={`w-full flex items-center gap-3 px-5 py-3 text-left text-sm transition-colors ${
                      i === selectedSuggestion ? 'bg-primary-500/10 text-primary-500' : 'text-surface-700 dark:text-surface-200 hover:bg-surface-50 dark:hover:bg-surface-800'
                    }`}
                  >
                    <Search className="w-3.5 h-3.5 text-surface-400 flex-shrink-0" />
                    <span>{s}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quick suggestions */}
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => {
                autoTriggered.current = true;
                if (inputRef.current) inputRef.current.value = s;
                setInputValue(s);
                onSearch(s);
              }}
              className="px-4 py-2 rounded-full text-sm bg-surface-100 dark:bg-surface-800 text-surface-500 hover:text-primary-500 hover:bg-primary-500/10 border border-surface-200 dark:border-surface-700 transition-all"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-center justify-center gap-2 text-sm text-surface-400"
      >
        <Sparkles className="w-4 h-4 text-primary-500" />
        {t('search.searching')}
      </motion.div>
    </div>
  );
}
