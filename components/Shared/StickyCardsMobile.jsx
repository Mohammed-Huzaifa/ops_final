// components/StickyCardsMobile.jsx
"use client";

import { useMemo, useRef, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { motion, AnimatePresence } from "framer-motion";

/** Coerce whatever comes in into a real array */
const toArray = (v) => {
  if (!v) return [];
  if (Array.isArray(v)) return v;
  if (v.items && Array.isArray(v.items)) return v.items;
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
  const title = f.heading ?? f.title ?? f.name ?? null;
  const subtitle = f.subtitle ?? f.description ?? f.body ?? f.copy ?? null;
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
  return sub;
}

export default function StickyCardsMobile({ 
  heading, 
  description = "", 
  cards, 
  data,
  className = "" 
}) {
  const pathname = usePathname();
  
  const actualCards = cards || data?.childitem || data?.cards || data?.items || [];
  const actualHeading = heading || data?.heading;
  const actualDescription = description || data?.description;
  
  const rawList = useMemo(() => toArray(actualCards), [actualCards]);
  const items = useMemo(() => rawList.map(normalizeCard), [rawList]);

  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isTransitioningRef = useRef(false);
  const scrollAccumulatorRef = useRef(0);
  const lastScrollTimeRef = useRef(0);
  const wasScrollingRef = useRef(true);
  const scrollCheckTimeoutRef = useRef(null);

  // Measurements for centering
  const headerRef = useRef(null);
  const cardBoxRef = useRef(null);
  const [fixedCardH, setFixedCardH] = useState(0);
  const [wrapperTop, setWrapperTop] = useState(0);
  const [spacerH, setSpacerH] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const measureRefs = useRef([]);
  const GAP = 12;

  const recalc = () => {
    const h = headerRef.current?.getBoundingClientRect().height || 0;
    let maxH = 0;
    measureRefs.current.forEach((n) => {
      if (!n) return;
      maxH = Math.max(maxH, n.getBoundingClientRect().height);
    });
    if (!maxH) {
      maxH = cardBoxRef.current?.getBoundingClientRect().height || 260;
    }
    const vh = window.innerHeight || 0;
    const totalBlockH = h + GAP + maxH;
    setFixedCardH(Math.round(maxH));
    setWrapperTop(Math.max(0, Math.floor((vh - totalBlockH) / 2)));
    setSpacerH(Math.max(0, items.length * vh - totalBlockH));
  };

  useEffect(() => {
    recalc();
    const roHeader = headerRef.current ? new ResizeObserver(recalc) : null;
    const roCard = cardBoxRef.current ? new ResizeObserver(recalc) : null;
    roHeader?.observe(headerRef.current);
    roCard?.observe(cardBoxRef.current);
    window.addEventListener("resize", recalc);
    return () => {
      roHeader?.disconnect();
      roCard?.disconnect();
      window.removeEventListener("resize", recalc);
    };
  }, [activeIndex, items.length]);

  // Scroll-driven transition logic
  useEffect(() => {
    if (!sectionRef.current || !items.length) return;

    const section = sectionRef.current;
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
      
      if (rect.bottom < 0 && activeIndex !== items.length - 1) {
        setActiveIndex(items.length - 1);
      }
      
      if (rect.top > window.innerHeight && activeIndex !== 0) {
        setActiveIndex(0);
      }
      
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

    const canScrollUp = () => activeIndex === 0;
    const canScrollDown = () => activeIndex === items.length - 1;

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
      if (scrollCheckTimeoutRef.current) {
        clearTimeout(scrollCheckTimeoutRef.current);
      }
    };
  }, [items.length, activeIndex]);

  const current = items[activeIndex] || {};

  return (
    <section ref={sectionRef} className={`relative w-full text-white py-[110px] ${className}`}>
      <style jsx>{`
        .card-hover:hover .hover-gradient {
          opacity: 0.3 !important;
        }
        .hover-gradient {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
      `}</style>
      <div className="mx-auto w-full max-w-[490px] px-4">
        {/* Sticky wrapper */}
        <div className="sticky z-10" style={{ top: mounted ? wrapperTop - 10 : 0 }}>
          {/* Header */}
          <div ref={headerRef} className={`${pathname.includes('agentic') ? 'pb-[35px]' : 'pb-[82px]'}`}>
            {actualHeading && (
              <h2
                className="text-[28px] leading-[34px] font-light pb-2"
                style={{ fontFamily: "TestSohne, sans-serif", fontWeight: 300 }}
              >
                {actualHeading}
              </h2>
            )}
            {actualDescription && (
              <div
                className="mt-3 text-[16px] leading-[22px] font-normal max-w-full"
                style={{ fontFamily: "TestSöhne, sans-serif", fontWeight: 300 }}
              >
                {actualDescription}
              </div>
            )}
          </div>

          {/* Card with AnimatePresence */}
          <div ref={cardBoxRef} style={{ marginTop: GAP }}>
            <AnimatePresence mode="wait">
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
                <CardMobile it={current} fixedH={fixedCardH} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Spacer for scroll steps */}
        <div style={{ height: mounted ? `${spacerH}px` : "0px" }} />
      </div>

      {/* Hidden measurers (for stable height) */}
      <div className="absolute -left-[9999px] top-0 w-[360px] pointer-events-none select-none">
        {items.map((it, i) => (
          <div
            key={i}
            ref={(el) => (measureRefs.current[i] = el)}
            className="rounded-[14px] border-[0.5px] border-transparent"
          >
            <div className="p-[22px]">
              <CardText it={it} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------- Mobile Card ------------------------- */
function CardMobile({ it, fixedH }) {
  return (
    <div
      className="group relative rounded-[14px] border-[0.5px] border-white/20 bg-black/50 shadow-[2.85px_2.85px_4.56px_rgba(0,0,0,0.05)_inset] card-hover"
      style={{ height: "fit-content" || undefined }}
    >
      {/* Hover gradient overlay */}
      <div
        className="absolute inset-0 rounded-[14px] pointer-events-none hover-gradient"
        style={{
          background: "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
          zIndex: 1,
          opacity: 0,
          transition: "opacity 0.3s ease-in-out",
        }}
      />
      
      {/* Gradient border overlay */}
      <div
        className="absolute inset-0 rounded-[14px] pointer-events-none"
        style={{
          background: 'linear-gradient(131deg, transparent 0%, #F2F2F2 12.85%, #818181 42.87%, transparent 100%)',
          padding: '1px',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'xor',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          zIndex: 2
        }}
      />
      
      <div className="p-[24px] h-full relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1
              }
            }
          }}
        >
          <CardText it={it} />
        </motion.div>
      </div>
    </div>
  );
}

function CardText({ it }) {
  const { iconUrl, title, subtitle } = it || {};
  
  const hasTitle = !!title;
  const hasSubtitle = !!subtitle;
  if (!hasTitle && !hasSubtitle) return null;

  return (
    <>
      {hasTitle && (
        <motion.div
          className="text-[18px] leading-[28px] relative z-10"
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
        </motion.div>
      )}

      {hasSubtitle && (
        <motion.div
          className="mt-[12px] font-[300] text-[16px] leading-[22px] relative z-10"
          style={{ fontFamily: "TestSöhne, sans-serif", fontWeight: 300 }}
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
    </>
  );
}