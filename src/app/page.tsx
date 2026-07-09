'use client';

import { HeroSection } from '@/components/landing/HeroSection';
import { NetworkBackground } from '@/components/landing/NetworkBackground';
import { StagesSection } from '@/components/landing/StagesSection';

export default function Home() {
  return (
    <main>
      <NetworkBackground />
      <HeroSection />
      <StagesSection />
    </main>
  );
}
