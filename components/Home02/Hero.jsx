"use client";

import { motion } from "framer-motion";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function Hero({
  headingLine1,
  headingLine2,
  headingLine3,
  subheading,
  ctaLabel,
  ctaHref,
  textAlign = "center",
  colorScheme = "light",
  overlayOpacity = 0.55,
}) {
  const alignClasses =
    textAlign === "center"
      ? "items-center text-center"
      : textAlign === "right"
      ? "items-end text-right"
      : "items-start text-left";

  const textColor = colorScheme === "light" ? "text-white" : "text-slate-900";

  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Main bounding box */}
      <div
        className={`relative z-10 flex flex-col justify-center ${alignClasses} ${textColor}
                    w-[1052px] h-[691px] px-6 md:px-12`}
      >
        {/* Heading Lines */}
        <div className="flex flex-col items-start justify-center pl-[84px] pt-[90px] max-w-[969px]">
          {headingLine1 && (
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-white font-soehne text-[90px] font-light leading-[110%] fonnt-normal tracking-[1px] mb-2"
            >
              {headingLine1}
            </motion.h1>
          )}
          {headingLine2 && (
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="text-white font-soehne text-[90px] font-light leading-[110%] tracking-[1px] mb-2"
            >
              {headingLine2}
            </motion.h1>
          )}
          {headingLine3 && (
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
              className="text-white font-soehne text-[90px] font-light leading-[110%] tracking-[1px]"
            >
              {headingLine3}
            </motion.h1>
          )}
        </div>

        {/* Subheading */}
        {subheading && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: "easeOut", delay: 0.6 }}
            className="mt-[32px] max-w-[530px] text-left pl-[84px]
                      text-white font-['Test Söhne',sans-serif] 
                      text-[16px] font-light leading-[160%]
                      backdrop-blur-[20px]"
          >
            {typeof subheading === "string"
              ? subheading
              : documentToReactComponents(subheading)}
          </motion.div>
        )}

        {/* Discover how CTA */}
        {ctaLabel && ctaHref && (
          <motion.a
            href={ctaHref}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, ease: "easeOut", delay: 0.8 }}
            className="mt-6 flex items-center gap-2 text-white font-['Test Söhne Breit'] 
                       text-[16px] font-light leading-[120%] tracking-[1px] pl-[84px]"
          >
            {ctaLabel}
            {/* Arrow Icon rotated down */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 rotate-180"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </motion.a>
        )}
      </div>
    </section>
  );
}
