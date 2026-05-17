'use client';

import { useEffect } from 'react';

export function PwaRegister(): null {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) {
      return;
    }

    const isLocalhost =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';

    if (process.env.NODE_ENV !== 'production' && !isLocalhost) {
      return;
    }

    const register = async (): Promise<void> => {
      try {
        await navigator.serviceWorker.register('/sw.js', { scope: '/' });
      } catch {
        // Ignore registration failures in client runtime.
      }
    };

    void register();
  }, []);

  return null;
}
