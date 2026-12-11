import { useEffect, useState } from 'react';

export type DetectedOS = 'windows' | 'macos' | 'other';

interface NavigatorUAData {
  platform?: string;
}

function detectPlatform(): DetectedOS {
  if (typeof navigator === 'undefined') return 'other';

  const uaData = (navigator as Navigator & { userAgentData?: NavigatorUAData }).userAgentData;
  const platformHint = (uaData?.platform ?? '').toLowerCase();
  const ua = navigator.userAgent.toLowerCase();

  // Exclude mobile platforms before checking macOS/Windows substrings
  if (/iphone|ipad|ipod|android/.test(ua)) {
    return 'other';
  }

  if (platformHint.includes('win') || /windows nt|win64|win32/.test(ua)) {
    return 'windows';
  }

  if (platformHint.includes('mac') || /macintosh|mac os x/.test(ua)) {
    return 'macos';
  }

  return 'other';
}

export function useDetectedOS(): DetectedOS {
  const [os, setOs] = useState<DetectedOS>(() => detectPlatform());

  useEffect(() => {
    setOs(detectPlatform());
  }, []);

  return os;
}
