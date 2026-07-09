'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useTranslation } from '@/components/providers/LanguageProvider';

export function StageInternet({ progress }: { progress: number }) {
  const { t } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 500, height = 350;
    const nodes = Array.from({ length: 35 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 3 + 1.5,
    }));

    let packetX = 0;
    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      nodes.forEach(n => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(59, 130, 246, 0.5)';
        ctx.fill();
      });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.15 * (1 - dist / 90)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      packetX = (packetX + 2.5) % (width + 100);
      const packetY = height / 2 + Math.sin(packetX * 0.03) * 80;
      ctx.beginPath();
      ctx.arc(packetX, packetY, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#22c55e';
      ctx.shadowColor = '#22c55e';
      ctx.shadowBlur = 20;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(packetX - 15, packetY - 5, 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(34, 197, 94, 0.4)';
      ctx.fill();
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 text-purple-500 text-sm mb-6"
      >
        <Globe className="w-4 h-4" />
        {t('internet.badge')}
      </motion.div>

      <h3 className="text-2xl font-bold text-surface-900 dark:text-white mb-6">{t('internet.title')}</h3>

      <div className="max-w-lg mx-auto rounded-2xl glass p-4 mb-6">
        <canvas ref={canvasRef} width={500} height={350} className="w-full h-64 rounded-xl bg-surface-950/60" />
      </div>

      <div className="flex items-center justify-center gap-3 text-surface-600 dark:text-surface-300 mb-4">
        <div className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
        {t('internet.desc')}
      </div>

      <div className="max-w-md mx-auto bg-surface-100 dark:bg-surface-800 rounded-full h-2 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-purple-500 to-accent-500 rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8 }}
        />
      </div>
    </div>
  );
}
