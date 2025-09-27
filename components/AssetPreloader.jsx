'use client';

import { useEffect } from 'react';

// Critical assets that should be preloaded
const CRITICAL_ASSETS = [
  '/assets/images/home-section-1-image.png',
  '/assets/videos/OpsGuru-BigBrain_full-loop_v1.mp4',
  '/assets/videos/mask.mp4',
];

// Fonts that should be preloaded
const CRITICAL_FONTS = [
  '/assets/fonts/TestSohne-Regular.otf',
  '/assets/fonts/TestSohne-Bold.otf',
];

export default function AssetPreloader() {
  useEffect(() => {
    // Preload critical images
    CRITICAL_ASSETS.forEach(asset => {
      if (asset.endsWith('.png') || asset.endsWith('.jpg') || asset.endsWith('.jpeg') || asset.endsWith('.webp')) {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = asset;
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
      } else if (asset.endsWith('.mp4')) {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'video';
        link.href = asset;
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
      }
    });

    // Preload critical fonts
    CRITICAL_FONTS.forEach(font => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'font';
      link.href = font;
      link.type = 'font/otf';
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    });

    // Preload DNS for external domains
    const externalDomains = [
      'images.ctfassets.net',
      'salt-storage-bucket.s3.us-east-1.amazonaws.com',
    ];

    externalDomains.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'dns-prefetch';
      link.href = `//${domain}`;
      document.head.appendChild(link);
    });

    // Preconnect to external domains
    const preconnectDomains = [
      'https://images.ctfassets.net',
      'https://salt-storage-bucket.s3.us-east-1.amazonaws.com',
    ];

    preconnectDomains.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = domain;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    });

  }, []);

  return null; // This component doesn't render anything
}
