"use client";

import { useMemo, useRef, useEffect, useState } from "react";
import Image from "next/image";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { motion, AnimatePresence } from "framer-motion";

/** Coerce whatever comes in into a real array */
const toArray = (v) => {
  if (!v) return [];
  if (Array.isArray(v)) return v;
  if (v.items && Array.isArray(v.items)) return v.items; // Contentful collection shape
  if (typeof v.length === "number" && typeof v !== "string") {
    try {
      return Array.from(v);
    } catch {}
  }
  if (v instanceof Map || v instanceof Set) return Array.from(v.values());
  return [];
};

/** Normalize a Contentful entry (item or item.fields) to { title, subtitle, iconUrl } */
function normalizeCard(raw) {
  const f = raw?.fields ?? raw ?? {};

  // Title from your schema
  const title = f.heading ?? f.title ?? f.name ?? null;

  // Subtitle supports multiple common keys & rich-text
  const subtitle = f.subtitle ?? f.description ?? f.body ?? f.copy ?? null;

  // Icon from common asset locations
  const asset =
    f.icon?.fields?.file ??
    f.image?.fields?.file ??
    f.logo?.fields?.file ??
    null;
  const iconUrl = asset?.url ? `https:${asset.url}` : null;

  return { title, subtitle, iconUrl };
}

/** Render string / rich-text / ReactNode for subtitle */
function RenderSubtitle({ sub }) {
  if (!sub) return null;
  if (typeof sub === "object" && sub?.nodeType === "document") {
    return <>{documentToReactComponents(sub)}</>;
  }
  if (typeof sub === "string") return <p>{sub}</p>;
  return sub; // assume ReactNode
}

export default function StickyCards({
  heading,
  description = "",
  cards,
  className = "",
  isWide = false,
}) {
  // Ensure a real array, then normalize entries
  const rawList = useMemo(() => toArray(cards), [cards]);
  const items = useMemo(() => rawList.map(normalizeCard), [rawList]);

  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isTransitioningRef = useRef(false);
  const scrollAccumulatorRef = useRef(0);
  const lastScrollTimeRef = useRef(0);
  const wasScrollingRef = useRef(true);

  useEffect(() => {
    if (!containerRef.current || !items.length) return;

    const section = containerRef.current;
    let touchStartY = 0;
    let lastScrollY = window.scrollY;
    let scrollStoppedTimer = null;

    const checkIfSticky = () => {
      const rect = section.getBoundingClientRect();
      return rect.top <= 0 && rect.bottom > window.innerHeight;
    };

    const onScroll = () => {
      const currentScrollY = window.scrollY;
      const rect = section.getBoundingClientRect();
      
      // If section has scrolled completely past (user scrolled down too fast)
      if (rect.bottom < 0 && activeIndex !== items.length - 1) {
        setActiveIndex(items.length - 1);
      }
      
      // If section is coming back into view from below (user scrolling back up)
      if (rect.top > window.innerHeight && activeIndex !== 0) {
        setActiveIndex(0);
      }
      
      // Detect if scroll position is changing
      if (currentScrollY !== lastScrollY) {
        wasScrollingRef.current = true;
        lastScrollY = currentScrollY;
        
        if (scrollStoppedTimer) {
          clearTimeout(scrollStoppedTimer);
        }
        
        scrollStoppedTimer = setTimeout(() => {
          wasScrollingRef.current = false;
        }, 50);
      }
    };

    const canScrollUp = () => {
      return activeIndex === 0;
    };

    const canScrollDown = () => {
      return activeIndex === items.length - 1;
    };

    const handleTransition = (direction) => {
      if (isTransitioningRef.current) return;

      if (direction === 'next' && activeIndex < items.length - 1) {
        isTransitioningRef.current = true;
        setActiveIndex(prev => prev + 1);
        scrollAccumulatorRef.current = 0;
        
        setTimeout(() => {
          isTransitioningRef.current = false;
        }, 1200);
      } else if (direction === 'prev' && activeIndex > 0) {
        isTransitioningRef.current = true;
        setActiveIndex(prev => prev - 1);
        scrollAccumulatorRef.current = 0;
        
        setTimeout(() => {
          isTransitioningRef.current = false;
        }, 1200);
      }
    };

    const onWheel = (e) => {
      const rect = section.getBoundingClientRect();
      const inSticky = checkIfSticky();
      
      if (!inSticky) {
        scrollAccumulatorRef.current = 0;
        wasScrollingRef.current = true;
        
        if (rect.bottom < 0) {
          if (activeIndex !== items.length - 1) {
            setActiveIndex(items.length - 1);
          }
        } else if (rect.top > 0) {
          if (activeIndex !== 0) {
            setActiveIndex(0);
          }
        }
        return;
      }

      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;

      if (scrollingUp && canScrollUp()) {
        scrollAccumulatorRef.current = 0;
        wasScrollingRef.current = true;
        return;
      }

      if (scrollingDown && canScrollDown()) {
        scrollAccumulatorRef.current = 0;
        wasScrollingRef.current = true;
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      wasScrollingRef.current = false;

      if (isTransitioningRef.current) return;

      const now = Date.now();
      const timeSinceLastScroll = now - lastScrollTimeRef.current;
      lastScrollTimeRef.current = now;

      if (timeSinceLastScroll > 150) {
        scrollAccumulatorRef.current = 0;
      }

      scrollAccumulatorRef.current += e.deltaY;

      const threshold = 100;

      if (Math.abs(scrollAccumulatorRef.current) >= threshold) {
        const direction = scrollAccumulatorRef.current > 0 ? 'next' : 'prev';
        handleTransition(direction);
        scrollAccumulatorRef.current = 0;
      }
    };

    const onTouchStart = (e) => {
      if (!checkIfSticky()) return;
      touchStartY = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (!checkIfSticky()) return;

      const currentY = e.touches[0].clientY;
      const deltaY = touchStartY - currentY;
      
      const scrollingDown = deltaY > 0;
      const scrollingUp = deltaY < 0;

      if (scrollingUp && canScrollUp()) {
        wasScrollingRef.current = true;
        return;
      }

      if (scrollingDown && canScrollDown()) {
        wasScrollingRef.current = true;
        return;
      }

      e.preventDefault();

      if (isTransitioningRef.current) return;

      const threshold = 80;

      if (Math.abs(deltaY) >= threshold) {
        const direction = deltaY > 0 ? 'next' : 'prev';
        handleTransition(direction);
        touchStartY = currentY;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      if (scrollStoppedTimer) {
        clearTimeout(scrollStoppedTimer);
      }
    };
  }, [items.length, activeIndex]);

  const Card = ({ it }) => {
    const { iconUrl, title, subtitle } = it || {};

    return (
      <div
        className={`group relative rounded-2xl border border-white/20 ml-0 w-full card-hover max-w-[600px]`}
      >
        {/* Hover gradient overlay */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none hover-gradient"
          style={{
            background:
              "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
            zIndex: 1,
            opacity: 0,
            transition: "opacity 0.3s ease-in-out",
          }}
        />

        {/* Gradient border overlay */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background:
              "linear-gradient(131deg, transparent 0%, #F2F2F2 12.85%, #818181 42.87%, transparent 100%)",
            padding: "1px",
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: "xor",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            zIndex: 2,
          }}
        />

        <article
          className={`relative rounded-2xl bg-black/50 shadow p-6 lg:p-8 flex items-start gap-6 lg:gap-10 w-full ${
            isWide ? "max-w-[767px]" : "max-w-full"
          } h-auto ${title ? "lg:min-h-[250px]" : "lg:min-h-[252px]"}`}
        >
          <motion.div 
            className="flex items-start gap-6 lg:gap-10 w-full relative z-10"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 0.1
                }
              }
            }}
          >
            {iconUrl && (
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { 
                    opacity: 1, 
                    y: 0,
                    transition: {
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1]
                    }
                  }
                }}
              >
                <Image
                  src={iconUrl}
                  alt={title || "icon"}
                  width={45}
                  height={45}
                  className="w-[36px] h-[36px] lg:w-[45px] lg:h-[45px] object-contain shrink-0"
                />
              </motion.div>
            )}
            <motion.div 
              className="w-full max-w-full flex flex-col items-start gap-4 lg:gap-6"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.12
                  }
                }
              }}
            >
              {title && (
                <motion.h3
                  className="text-[24px] leading-[30px] lg:text-[24px] lg:leading-[30px] font-light relative z-10"
                  style={{ fontFamily: "TestSohne, sans-serif" }}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { 
                      opacity: 1, 
                      y: 0,
                      transition: {
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1]
                      }
                    }
                  }}
                >
                  {title}
                </motion.h3>
              )}
              {subtitle && (
                <motion.div
                  className="text-[16px] font-[300] leading-[150%] lg:text-[16px] lg:leading-[150%] text-white/90 [&_p]:m-0 relative z-10"
                  style={{ fontFamily: "TestSöhne, sans-serif" }}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { 
                      opacity: 1, 
                      y: 0,
                      transition: {
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1]
                      }
                    }
                  }}
                >
                  <RenderSubtitle sub={subtitle} />
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </article>
      </div>
    );
  };

  return (
    <section
      ref={containerRef}
      className={`relative w-full py-20 px-8 text-white ${className}`}
    >
      <style jsx>{`
        .card-hover:hover .hover-gradient {
          opacity: 0.3 !important;
        }
        .hover-gradient {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
      `}</style>
      <div
        className={`mx-auto w-full max-w-[1492px] max-lg:px-12 grid grid-cols-1 lg:grid-cols-[40%_minmax(0,1fr)] ${
          !isWide ? "gap-[60px]" : "gap-[140px]"
        }`}
      >
        <aside className="relative">
          <div className="lg:sticky lg:top-0">
            <div className="lg:h-screen lg:flex lg:flex-col lg:justify-center">
              {heading && (
                <h2
                  className={`w-full ${
                    isWide ? "max-w-[550px]" : "max-w-[350px]"
                  } text-[36px] leading-[135%] font-light tracking-[-0.01em]`}
                  style={{ fontFamily: "TestSohne, sans-serif" }}
                >
                  {heading}
                </h2>
              )}
              {description !== "" && (
                <p
                  className={`max-w-[525px] mt-[55px] w-full ${
                    isWide ? "max-w-[625px]" : "max-w-[593px]"
                  } text-[18px] leading-[135%] font-[300] tracking-[-0.01em]`}
                >
                  {description}
                </p>
              )}
            </div>
          </div>
        </aside>

        {/* RIGHT sticky card — lg+ */}
        <div className="min-w-[450px] relative hidden lg:block">
          <div className="lg:sticky lg:top-0">
            <div className="lg:h-screen lg:flex lg:items-center justify-end">
              <AnimatePresence mode="wait">
                {items.length > 0 && (
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ 
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                  >
                    <Card it={items[activeIndex]} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          {/* Spacer gives scroll room */}
          <div style={{ height: `${items.length * 80}vh` }} />
        </div>

        {/* MOBILE/TABLET: stack */}
        <div className="lg:hidden flex flex-col gap-6">
          {items.map((it, idx) => (
            <Card it={it} key={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}