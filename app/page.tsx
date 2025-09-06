'use client';

import { useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { Dashboard } from '@/components/Dashboard';
import { FrameContainer } from '@/components/FrameContainer';

export default function HomePage() {
  const { setFrameReady } = useMiniKit();

  useEffect(() => {
    // Signal that the frame is ready for interaction
    setFrameReady();
  }, [setFrameReady]);

  return (
    <FrameContainer>
      <Dashboard />
    </FrameContainer>
  );
}
