"use client";

import { motion } from "framer-motion";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import DOMPurify from "isomorphic-dompurify";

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
                    pl-6 sm:pl-10 md:pl-16 lg:pl-24 xl:pl-[84px] pr-6 ml-0 xl:ml-24`}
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
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(headingLine1) }}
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
              font-medium leading-[160%]
            "
          >
            {typeof subheading === "string"
              ? subheading
              : documentToReactComponents(subheading)}
          </motion.div>
        )}
      </div>
    </section>
  );
}
