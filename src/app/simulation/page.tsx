'use client';

import { SimulationContainer } from '@/components/simulation/SimulationContainer';
import { NetworkBackground } from '@/components/landing/NetworkBackground';

export default function SimulationPage() {
  return (
    <main className="relative">
      <NetworkBackground />
      <SimulationContainer />
    </main>
  );
}
