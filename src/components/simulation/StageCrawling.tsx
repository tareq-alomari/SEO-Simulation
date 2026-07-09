'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, CheckCircle, Clock, FileCode, GitBranch, Shield } from 'lucide-react';
import { useTranslation } from '@/components/providers/LanguageProvider';
import type { WebsitePage } from '@/lib/types';

interface CrawlLogEntry {
  time: string;
  url: string;
  status: number;
  label: string;
  size: string;
}

type CheckStatus = 'done' | 'pending' | 'checking';
interface CrawlCheck {
  key: string;
  icon: any;
  labelKey: string;
  status: CheckStatus;
}

const crawlChecks: CrawlCheck[] = [
  { key: 'robots', icon: Shield, labelKey: 'Fetching robots.txt', status: 'checking' },
  { key: 'sitemap', icon: GitBranch, labelKey: 'Discovering sitemap.xml', status: 'checking' },
  { key: 'dns', icon: Search, labelKey: 'Resolving DNS', status: 'checking' },
  { key: 'connection', icon: Search, labelKey: 'Establishing connection', status: 'checking' },
];

const httpStatusOptions = [200, 200, 200, 200, 200, 200, 200, 301, 200, 200, 404, 200, 200, 500, 200, 200, 200, 301, 200, 200];
const statusLabels: Record<number, string> = {
  200: 'OK',
  301: 'Redirected',
  404: 'Not Found',
  500: 'Server Error',
};

function getStatusColor(status: number): string {
  if (status === 200) return 'text-green-500';
  if (status === 301) return 'text-yellow-500';
  if (status === 404) return 'text-red-500';
  if (status === 500) return 'text-red-600';
  return 'text-surface-400';
}

function getStatusBg(status: number): string {
  if (status === 200) return 'bg-green-500/10 border-green-500/20';
  if (status === 301) return 'bg-yellow-500/10 border-yellow-500/20';
  if (status === 404) return 'bg-red-500/10 border-red-500/20';
  if (status === 500) return 'bg-red-600/10 border-red-600/20';
  return 'bg-surface-100 dark:bg-surface-800';
}

function formatSize(bytes: number): string {
  if (bytes > 100000) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${bytes} B`;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export function StageCrawling({ pages, progress }: { pages: WebsitePage[]; progress: number }) {
  const { t } = useTranslation();
  const discovered = pages.filter(p => p.crawled).length;
  const [log, setLog] = useState<CrawlLogEntry[]>([]);
  const [checks, setChecks] = useState<CrawlCheck[]>(crawlChecks);
  const [showLog, setShowLog] = useState(true);
  const [crawlRate, setCrawlRate] = useState(0);
  const [queueSize, setQueueSize] = useState(12);

  useEffect(() => {
    if (discovered === 0) {
      setLog([]);
      setChecks(crawlChecks);
      setQueueSize(12);
      return;
    }

    const completedChecks = Math.min(Math.floor((discovered / pages.length) * 4), 4);
    setChecks(prev => prev.map((c, i) => ({
      ...c,
      status: (i < completedChecks ? 'done' : i === completedChecks ? 'checking' : 'pending') as CheckStatus,
    })));

    const now = new Date();
    const size = formatSize(Math.floor(Math.random() * 80000) + 5000);
    const statusIndex = discovered - 1;
    const status = httpStatusOptions[statusIndex % httpStatusOptions.length];
    const page = pages[Math.min(discovered - 1, pages.length - 1)];

    if (page && !log.find(e => e.url === page.path)) {
      setLog(prev => [...prev, {
        time: formatTime(now),
        url: page.path,
        status,
        label: statusLabels[status] || 'OK',
        size,
      }]);
    }

    setCrawlRate(Math.floor(discovered / 2) + 1);
    setQueueSize(Math.max(0, pages.length - discovered));
  }, [discovered, pages]);

  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-500 text-sm mb-6"
      >
        <Search className="w-4 h-4" />
        {t('crawling.badge')}
      </motion.div>

      <h3 className="text-2xl font-bold text-surface-900 dark:text-white mb-4">{t('crawling.title')}</h3>

      {/* Crawl Stats */}
      <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto mb-5">
        <div className="glass rounded-xl p-3">
          <div className="text-xs text-surface-400 mb-1">Crawl Budget</div>
          <div className="text-lg font-bold text-green-500">{discovered}<span className="text-xs text-surface-400 font-normal"> / {pages.length}</span></div>
        </div>
        <div className="glass rounded-xl p-3">
          <div className="text-xs text-surface-400 mb-1">Rate</div>
          <div className="text-lg font-bold text-primary-500">{crawlRate}<span className="text-xs text-surface-400 font-normal"> pg/s</span></div>
        </div>
        <div className="glass rounded-xl p-3">
          <div className="text-xs text-surface-400 mb-1">Queue</div>
          <div className="text-lg font-bold text-yellow-500">{queueSize}</div>
        </div>
      </div>

      {/* Pre-crawl checks */}
      <div className="max-w-lg mx-auto glass rounded-xl p-3 mb-5 text-left">
        <div className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-2">Pre-crawl checks</div>
        <div className="grid grid-cols-2 gap-2">
          {checks.map(check => {
            const Icon = check.icon;
            return (
              <div key={check.key} className="flex items-center gap-2 text-sm">
                {check.status === 'checking' ? (
                  <div className="w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin flex-shrink-0" />
                ) : check.status === 'done' ? (
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                ) : (
                  <Clock className="w-4 h-4 text-surface-300 flex-shrink-0" />
                )}
                <span className={`text-xs ${check.status === 'done' ? 'text-green-600 dark:text-green-400' : check.status === 'checking' ? 'text-primary-500' : 'text-surface-400'}`}>
                  {check.labelKey}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Crawl log */}
      <div className="max-w-lg mx-auto glass rounded-xl p-4 mb-5 text-left">
        <button
          onClick={() => setShowLog(!showLog)}
          className="flex items-center justify-between w-full mb-3"
        >
          <div className="flex items-center gap-2">
            <FileCode className="w-4 h-4 text-surface-400" />
            <span className="text-xs font-semibold text-surface-400 uppercase tracking-wider">Crawl Log</span>
          </div>
          <span className="text-xs text-surface-400">{log.length} requests</span>
        </button>
        {showLog && (
          <div className="max-h-48 overflow-y-auto space-y-1 scrollbar-hide">
            {log.length === 0 && (
              <div className="text-xs text-surface-400 text-center py-4">Waiting for crawl requests...</div>
            )}
            {log.map((entry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex items-center gap-2 text-xs py-1 px-2 rounded ${getStatusBg(entry.status)} border transition-all`}
              >
                <span className="text-surface-400 font-mono w-16 flex-shrink-0">{entry.time}</span>
                <span className={`font-mono font-bold w-8 flex-shrink-0 ${getStatusColor(entry.status)}`}>{entry.status}</span>
                <span className="text-surface-500 truncate flex-1 text-left">{entry.url}</span>
                <span className="text-surface-400 font-mono w-16 text-right flex-shrink-0">{entry.size}</span>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Page grid */}
      <div className="max-w-lg mx-auto glass rounded-2xl p-4 mb-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-surface-500">{t('crawling.discovered')}</span>
          <motion.span
            key={discovered}
            initial={{ scale: 1.5 }}
            animate={{ scale: 1 }}
            className="text-2xl font-bold text-green-500"
          >
            {discovered} / {pages.length}
          </motion.span>
        </div>
        <div className="grid grid-cols-6 gap-1.5">
          {pages.slice(0, 12).map((page, i) => {
            const statusCode = page.crawled ? httpStatusOptions[i % httpStatusOptions.length] : null;
            return (
              <motion.div
                key={page.id}
                animate={{
                  backgroundColor: !page.crawled ? '#6b7280' : statusCode === 200 ? '#22c55e' : statusCode === 301 ? '#eab308' : '#ef4444',
                  scale: page.crawled ? [1, 1.2, 1] : 1,
                }}
                transition={{ duration: 0.3 }}
                className="w-full aspect-square rounded-lg flex items-center justify-center text-white text-xs font-bold relative"
                title={`${page.name} (${statusCode || 'pending'})`}
              >
                {page.name.charAt(0)}
                {page.crawled && statusCode && ![200, 301].includes(statusCode) && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-surface-900" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Progress bar */}
      <div className="max-w-md mx-auto bg-surface-100 dark:bg-surface-800 rounded-full h-2 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-green-500 to-accent-500 rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  );
}
