'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { GitBranch } from 'lucide-react';
import { useTranslation } from '@/components/providers/LanguageProvider';
import type { WebsitePage } from '@/lib/types';

interface Particle {
  x: number;
  y: number;
  progress: number;
  speed: number;
  from: number;
  to: number;
}

export function StageGraph({ pages }: { pages: WebsitePage[] }) {
  const { t } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = 260, centerY = 180, radius = 130;
    const visiblePages = pages.slice(0, 8);
    const nodePositions = visiblePages.map((_, i) => {
      const angle = (i / visiblePages.length) * Math.PI * 2 - Math.PI / 2;
      return { x: centerX + Math.cos(angle) * radius, y: centerY + Math.sin(angle) * radius };
    });

    const particles: Particle[] = [];
    for (let i = 0; i < visiblePages.length; i++) {
      for (let j = i + 1; j < visiblePages.length; j++) {
        if (Math.abs(i - j) === 1 || (i === 0 && j === visiblePages.length - 1)) {
          const from = i, to = j;
          for (let p = 0; p < 3; p++) {
            particles.push({
              x: nodePositions[from].x,
              y: nodePositions[from].y,
              progress: Math.random(),
              speed: 0.005 + Math.random() * 0.01,
              from,
              to,
            });
          }
        }
      }
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, 520, 360);

      // Draw edges
      nodePositions.forEach((pos, i) => {
        for (let j = i + 1; j < nodePositions.length; j++) {
          const isConnected = Math.abs(i - j) === 1 || (i === 0 && j === nodePositions.length - 1);
          if (isConnected) {
            const p_i = visiblePages[i], p_j = visiblePages[j];
            const activeCount = [p_i, p_j].filter(x => x?.crawled).length;
            ctx.beginPath();
            ctx.moveTo(pos.x, pos.y);
            ctx.lineTo(nodePositions[j].x, nodePositions[j].y);
            ctx.strokeStyle = activeCount === 2 ? 'rgba(34, 197, 94, 0.4)' : activeCount === 1 ? 'rgba(59, 130, 246, 0.3)' : 'rgba(75, 85, 99, 0.3)';
            ctx.lineWidth = activeCount === 2 ? 2 : 1;
            ctx.stroke();
          }
        }
      });

      // Draw nodes
      nodePositions.forEach((pos, i) => {
        const page = visiblePages[i];
        if (!page) return;
        const crawled = page.crawled;
        const color = page.status === 'gray' ? '#6b7280' : page.status === 'blue' ? '#3b82f6' : '#22c55e';
        const size = crawled ? 26 : 18;

        ctx.beginPath();
        ctx.arc(pos.x, pos.y, size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        if (crawled) {
          ctx.shadowColor = 'rgba(34, 197, 94, 0.5)';
          ctx.shadowBlur = 25;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(page.name.charAt(0), pos.x, pos.y);
      });

      // Draw link juice particles
      particles.forEach(p => {
        p.progress += p.speed;
        if (p.progress > 1) p.progress = 0;
        const fromPos = nodePositions[p.from];
        const toPos = nodePositions[p.to];
        const pageFrom = visiblePages[p.from];
        const pageTo = visiblePages[p.to];
        const bothCrawled = pageFrom?.crawled && pageTo?.crawled;

        if (bothCrawled) {
          p.x = fromPos.x + (toPos.x - fromPos.x) * p.progress;
          p.y = fromPos.y + (toPos.y - fromPos.y) * p.progress;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(34, 197, 94, 0.7)';
          ctx.shadowColor = '#22c55e';
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [pages]);

  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 text-teal-500 text-sm mb-6"
      >
        <GitBranch className="w-4 h-4" />
        {t('graph.badge')}
      </motion.div>

      <h3 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">{t('graph.title')}</h3>
      <p className="text-sm text-surface-400 mb-4">Link graph with PageRank flow — green particles show link juice passing between pages</p>

      <div className="max-w-lg mx-auto rounded-2xl glass p-4">
        <canvas ref={canvasRef} width={520} height={360} className="w-full h-64 rounded-xl bg-surface-950/60" />
      </div>

      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gray-500" />
          <span className="text-xs text-surface-400">{t('graph.not')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-xs text-surface-400">{t('graph.crawling')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-xs text-surface-400">{t('graph.done')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs text-surface-400">Link juice</span>
        </div>
      </div>
    </div>
  );
}
