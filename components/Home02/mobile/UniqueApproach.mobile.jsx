"use client";

import { useMemo, useRef, useEffect, useState } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { motion, AnimatePresence } from "framer-motion";

export default function UniqueApproachMobile({ data }) {
  if (!data) return null;

  const { heading, subheading, cards } = data;

  // Normalize like desktop
  const items = useMemo(
    () => (Array.isArray(cards) ? cards.map((c) => (c?.fields ? c.fields : c)) : []),
    [cards]
  );

  // -------- Scroll index --------
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const accumulatedDeltaRef = useRef(0);
  const touchStartYRef = useRef(0);
  const scrollBlockedRef = useRef(false);
  const lastWheelTimeRef = useRef(0);
  const wheelTimeoutRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !items.length) return;

    const el = sectionRef.current;

    const onScroll = (e) => {
      const { top } = el.getBoundingClientRect();
      const sectionIsSticky = top <= 0;
      setIsSticky(sectionIsSticky);
      
      // Block all scrolling when section is sticky and transitioning
      if (sectionIsSticky && isTransitioning && e) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    };

    const onWheel = (e) => {
      const { top } = el.getBoundingClientRect();
      const bottom = top + el.offsetHeight;
      const isInViewport = top <= 0 && bottom >= 0;

      if (!isInViewport) return;

      // Always prevent default when in viewport to control scrolling
      e.preventDefault();

      // If mid-transition, completely block input
      if (isTransitioning) {
        return;
      }

      const deltaY = e.deltaY;
      const now = Date.now();
      const timeSinceLastWheel = now - lastWheelTimeRef.current;
      
      // Clear any existing timeout
      if (wheelTimeoutRef.current) {
        clearTimeout(wheelTimeoutRef.current);
      }

      // If wheel events are coming too fast, accumulate them
      if (timeSinceLastWheel < 50) {
        accumulatedDeltaRef.current += deltaY;
      } else {
        // Reset accumulation for new gesture
        accumulatedDeltaRef.current = deltaY;
      }
      
      lastWheelTimeRef.current = now;

      // Set a timeout to process accumulated delta
      wheelTimeoutRef.current = setTimeout(() => {
        const threshold = 40; // Lower threshold for more responsive feel
        
        if (accumulatedDeltaRef.current >= threshold) {
          if (activeIndex < items.length - 1) {
            setIsTransitioning(true);
            setActiveIndex((prev) => prev + 1);
            accumulatedDeltaRef.current = 0;
            setTimeout(() => setIsTransitioning(false), 800);
          } else {
            // at end; allow natural scroll to pass through
            accumulatedDeltaRef.current = 0;
            // Re-enable page scrolling
            document.body.style.overflow = '';
          }
        } else if (accumulatedDeltaRef.current <= -threshold) {
          if (activeIndex > 0) {
            setIsTransitioning(true);
            setActiveIndex((prev) => prev - 1);
            accumulatedDeltaRef.current = 0;
            setTimeout(() => setIsTransitioning(false), 800);
          } else {
            // at start; allow natural scroll upward
            accumulatedDeltaRef.current = 0;
            // Re-enable page scrolling
            document.body.style.overflow = '';
          }
        } else {
          // Not enough movement, reset
          accumulatedDeltaRef.current = 0;
        }
      }, 100); // Wait 100ms to accumulate fast wheel events
    };

    const onTouchStart = (e) => {
      const { top } = el.getBoundingClientRect();
      const bottom = top + el.offsetHeight;
      const isInViewport = top <= 0 && bottom >= 0;
      if (!isInViewport) return;
      touchStartYRef.current = e.touches?.[0]?.clientY || 0;
    };

    const onTouchMove = (e) => {
      const { top } = el.getBoundingClientRect();
      const bottom = top + el.offsetHeight;
      const isInViewport = top <= 0 && bottom >= 0;
      if (!isInViewport) return;

      const currentY = e.touches?.[0]?.clientY || 0;
      const deltaY = touchStartYRef.current - currentY; // finger up => positive delta

      if (isTransitioning) {
        e.preventDefault();
        return;
      }

      const threshold = 60;
      accumulatedDeltaRef.current += deltaY;

      if (accumulatedDeltaRef.current >= threshold) {
        if (activeIndex < items.length - 1) {
          e.preventDefault();
          setIsTransitioning(true);
          setActiveIndex((prev) => prev + 1);
          accumulatedDeltaRef.current = 0;
          setTimeout(() => setIsTransitioning(false), 700);
        } else {
          accumulatedDeltaRef.current = 0;
        }
      } else if (accumulatedDeltaRef.current <= -threshold) {
        if (activeIndex > 0) {
          e.preventDefault();
          setIsTransitioning(true);
          setActiveIndex((prev) => prev - 1);
          accumulatedDeltaRef.current = 0;
          setTimeout(() => setIsTransitioning(false), 700);
        } else {
          accumulatedDeltaRef.current = 0;
        }
      }
    };

    // Attach listeners
    window.addEventListener("scroll", onScroll, { passive: false });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });

    // Run once after mount
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      // Clear any pending timeouts
      if (wheelTimeoutRef.current) {
        clearTimeout(wheelTimeoutRef.current);
      }
      // Restore body scroll
      document.body.style.overflow = '';
      scrollBlockedRef.current = false;
    };
  }, [items.length, activeIndex, isTransitioning, isSticky]);

  // -------- Measurements for centering + constant card height --------
  const headerRef = useRef(null);
  const cardBoxRef = useRef(null);

  const [headerH, setHeaderH] = useState(0);
  const [fixedCardH, setFixedCardH] = useState(0);

  const [wrapperTop, setWrapperTop] = useState(0);
  const [spacerH, setSpacerH] = useState(0);

  // NEW: hydration-safe flag
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle scroll locking when transition state changes
  useEffect(() => {
    if (isSticky && isTransitioning) {
      document.body.style.overflow = 'hidden';
      scrollBlockedRef.current = true;
    } else {
      document.body.style.overflow = '';
      scrollBlockedRef.current = false;
    }
    
    return () => {
      document.body.style.overflow = '';
      scrollBlockedRef.current = false;
    };
  }, [isSticky, isTransitioning]);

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

    setHeaderH(Math.round(h));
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

  const current = items[activeIndex] || {};

  return (
    <section
      ref={sectionRef}
      className="relative w-full text-white pt-4 pb-10"
      aria-label="Unique Approach (Mobile)"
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
      <div className="mx-auto w-full max-w-[390px] px-4">
        {/* ONE sticky wrapper */}
        <div className="sticky z-10" style={{ top: mounted ? wrapperTop : 0 }}>
          {/* Header */}
          <div ref={headerRef} className="pb-12">
            {heading && (
              <h2
                className="text-[28px] leading-[34px] font-light pb-2"
                style={{ fontFamily: "TestSohne, sans-serif" }}
              >
                {typeof heading === "string"
                  ? heading
                  : documentToReactComponents(heading)}
              </h2>
            )}

            {subheading && (
              <div
                className="mt-3 text-[20px] leading-[150%] font-[300] max-w-[336px]"
                style={{ fontFamily: "TestSöhne, sans-serif" }}
              >
                {typeof subheading === "string"
                  ? subheading
                  : documentToReactComponents(subheading)}
              </div>
            )}
          </div>

          {/* Card */}
          <div ref={cardBoxRef} style={{ marginTop: GAP }}>
            {/* Debug indicator */}
            <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs z-50">
              Slide {activeIndex + 1} of {items.length}
            </div>
            <AnimatePresence mode="wait">
              <CardMobile key={`mobile-card-${activeIndex}`} item={current} fixedH={fixedCardH} />
            </AnimatePresence>
          </div>
        </div>

        {/* Spacer */}
        <div style={{ height: mounted ? `${spacerH}px` : "0px" }} />
      </div>

      {/* Hidden measurers */}
      <div className="absolute -left-[9999px] top-0 w-[360px] pointer-events-none select-none">
        {items.map((it, i) => (
          <div
            key={i}
            ref={(el) => (measureRefs.current[i] = el)}
            className="rounded-[14px] border-[0.5px] border-transparent"
          >
            <div className="p-[22px]">
              <HeaderRow item={it} />
              {it?.subtitle && (
                <div
                  className="mt-3 text-[16px] leading-[22px] font-light"
                  style={{ fontFamily: "TestSohne, sans-serif" }}
                >
                  {typeof it.subtitle === "string"
                    ? it.subtitle
                    : documentToReactComponents(it.subtitle)}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

/* ------------------------- Mobile Card ------------------------- */
function CardMobile({ item = {}, fixedH }) {
  const iconUrl = item?.icon?.fields?.file?.url ? `https:${item.icon.fields.file.url}` : null;

  return (
    <div
      className="card card-hover rounded-[14px] bg-black/50 shadow-[2.85px_2.85px_4.56px_rgba(0,0,0,0.05)_inset] relative"
      style={{ height: fixedH || undefined, position: 'relative' }}
    >
      {/* Hover gradient overlay */}
      <div
        className="absolute inset-0 rounded-[14px] pointer-events-none hover-gradient"
        style={{
          background: "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
          zIndex: 1,
          opacity: 0,
        }}
      />
      
      {/* Gradient border overlay */}
      <div
        className="absolute inset-0 rounded-[14px] pointer-events-none"
        style={{
          background: 'linear-gradient(131deg, transparent 0%, #F2F2F2 12.85%, #818181 42.87%, transparent 100%)',
          padding: '1px',
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: 'xor',
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: 'xor',
          zIndex: 2
        }}
      />
      
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ 
          duration: 0.6,
          ease: "easeInOut"
        }}
        className="p-[22px] h-full relative z-10"
      >
        <HeaderRow item={item} />
        {item?.subtitle && (
          <div
            className="mt-3 text-[16px] leading-[150%] font-[300]"
            style={{ fontFamily: "TestSöhne, sans-serif" }}
          >
            {typeof item.subtitle === "string"
              ? item.subtitle
              : documentToReactComponents(item.subtitle)}
          </div>
        )}
      </motion.div>
    </div>
  );
}

/** Icon + Title row */
function HeaderRow({ item = {} }) {
  const iconUrl = item?.icon?.fields?.file?.url ? `https:${item.icon.fields.file.url}` : null;

  return (
    <div className="flex items-start gap-3">
      {iconUrl && (
        <img
          src={iconUrl}
          alt={item?.title || "icon"}
          className="w-[26px] h-[26px] object-contain shrink-0"
        />
      )}
      <h3
        className="text-[20px] leading-[28px] font-[200] max-w-[266px]"
        style={{ fontFamily: "TestSohne, sans-serif" }}
      >
        {typeof item.title === "string" ? item.title : item.title}
      </h3>
    </div>
  );
}
