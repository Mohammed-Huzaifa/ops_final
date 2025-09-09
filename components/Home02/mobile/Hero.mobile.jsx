// components/Home02/mobile/Hero.mobile.jsx
'use client';

import { motion } from 'framer-motion';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';

export default function HeroMobile({
  headingLine1,
  subheading,
  ctaLabel = 'Discover how',
  ctaHref,                // kept for parity; CTA scrolls by default
  colorScheme = 'light'
}) {
  const textColor = colorScheme === 'light' ? 'text-white' : 'text-slate-900';

  const handleScrollNext = (e) => {
    e.preventDefault();
    let cur = e.currentTarget;
    let outermostSection = null;
    while (cur) {
      if (cur.tagName === 'SECTION') outermostSection = cur;
      cur = cur.parentElement;
    }
    const next = outermostSection?.nextElementSibling;
    if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative min-h-[100svh]">
      {/* Content wrapper */}
      <div className={`relative z-10 ${textColor} px-6 pt-36 pb-24 flex flex-col`}>
        {/* Heading */}
        {headingLine1 && (
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="font-light tracking-[0.2px] text-[34px] leading-[48px] sm:text-[44px] sm:leading-[52px] mb-8"
            // allow <wbr/> or <br/> that may come from CMS for manual breaks
            dangerouslySetInnerHTML={{ __html: headingLine1 }}
            style={{ fontFamily: 'TestSohne, sans-serif' }}
          />
        )}

        {/* Subheading */}
        {subheading && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="mt-6 text-[14px] leading-[22px] opacity-90"
            style={{ fontFamily: 'TestSohne, sans-serif' }}
          >
            {typeof subheading === 'string'
              ? subheading
              : documentToReactComponents(subheading)}
          </motion.div>
        )}

        {/* spacer pushes CTA toward the bottom while keeping everything stacked */}
        <div className="flex-1" />

        {/* CTA pinned near bottom (scroll to next) */}
        {ctaLabel && (
          <motion.button
            onClick={handleScrollNext}
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            className="inline-flex items-center gap-2 text-[16px] leading-[20px] pt-10"
            style={{ fontFamily: 'TestSohne, sans-serif' }}
          >
            <span>{ctaLabel}</span>
            {/* down arrow */}
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 4v14m0 0l-6-6m6 6l6-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.button>
        )}
      </div>
    </section>
  );
}
