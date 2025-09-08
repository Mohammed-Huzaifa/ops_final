"use client";

import { motion } from "framer-motion";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function Hero({
  headingLine1,
  subheading,
  ctaLabel,
  ctaHref,
  colorScheme = "light",
}) {
  const textColor = colorScheme === "light" ? "text-white" : "text-slate-900";

  // Scroll to the outermost ancestor <section>'s next sibling
  const handleScrollNext = (e) => {
    e.preventDefault();
    let cur = e.currentTarget;
    let outermostSection = null;
    while (cur) {
      if (cur.tagName === "SECTION") outermostSection = cur;
      cur = cur.parentElement;
    }
    const next = outermostSection?.nextElementSibling;
    if (next) next.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative min-h-screen flex items-center">
      <div
        className={`relative z-10 flex flex-col justify-center items-start text-left ${textColor}
                    w-full max-w-[1184px] mx-auto
                    pl-6 sm:pl-10 md:pl-16 lg:pl-24 xl:pl-[84px] pr-6`}
      >
        {/* Heading with manual <br/> from Contentful */}
        {headingLine1 && (
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="
              text-white font-soehne
              text-[72px] lg:text-[90px]              /* smaller on md, unchanged on lg+ */
              leading-[1.08] lg:leading-[110%]
              font-light tracking-[1px] mb-2
              max-w-full break-words                  /* prevent overflow on narrower desktops */
            "
            dangerouslySetInnerHTML={{ __html: headingLine1 }}
          />
        )}

        {/* Subheading */}
        {subheading && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: "easeOut", delay: 0.2 }}
            className="
              mt-8 max-w-[530px] text-white font-soehne
              text-[15px] lg:text-[16px]             /* slight step-down for md screens */
              font-light leading-[160%]
            "
          >
            {typeof subheading === "string"
              ? subheading
              : documentToReactComponents(subheading)}
          </motion.div>
        )}

        {/* CTA + your SVG down arrow */}
        {ctaLabel && (
          <motion.button
            onClick={handleScrollNext}
            type="button"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: "easeOut", delay: 0.35 }}
            className="
              mt-6 inline-flex items-center gap-3 text-white font-soehne
              text-[15px] lg:text-[16px]             /* keep desktop the same */
              font-light leading-[120%] tracking-[1px] cursor-pointer
            "
          >
            <span>{ctaLabel}</span>

            {/* Your provided SVG (kept exactly) */}
            <svg width="24" height="24" viewBox="0 0 24 24" className="rotate-1180">
              <g clipPath="url(#clipL)">
                <path
                  d="M24.163 11.5108L12.1738 23.5L0.183594 11.5108L1.41414 10.2802L11.3732 20.2393V0H12.9744V20.2393L22.9335 10.2802L24.163 11.5108Z"
                  fill="currentColor"
                />
              </g>
              <defs>
                <clipPath id="clipL">
                  <rect width="24" height="24" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </motion.button>
        )}
      </div>
    </section>
  );
}
