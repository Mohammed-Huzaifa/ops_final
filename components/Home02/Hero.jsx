"use client";

import { motion } from "framer-motion";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import DOMPurify from "isomorphic-dompurify";

export default function Hero({
  headingLine1,
  description,
  heading,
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
                     w-full max-w-[1920px]`}
        >
        {/* Heading with manual <br/> from Contentful */}
        {heading && (
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="
              text-white
              text-[72px]
              leading-[135%]
              font-[200] tracking-[1px] mb-2
              max-w-[775px] break-words
                            
            "
            dangerouslySetInnerHTML={{ 
              __html: DOMPurify.sanitize(heading).replace(/Cloud\s+Innovation/gi, 'Cloud&nbsp;Innovation')
            }}
          />
        )}

        
        {description && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: "easeOut", delay: 0.2 }}
            className="
              mt-8 max-w-[550px] text-white
              text-[16px] font-[200] leading-[26px]
            "
            style={{ fontFamily: "TestSöhne, sans-serif" }}
          >
            {typeof description === "string"
              ? description
              : documentToReactComponents(description)}
          </motion.div>
        )}
      </div>
    </section>
  );
}
