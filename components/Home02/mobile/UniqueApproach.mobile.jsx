"use client";

import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { useMemo, useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function UniqueApproachMobile({ data }) {
  if (!data) return null;

  const { heading, subheading, cards } = data;
  const items = useMemo(
    () => (Array.isArray(cards) ? cards.map((c) => (c?.fields ? c.fields : c)) : []),
    [cards]
  );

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

  const CardMobile = ({ it }) => {
    const iconUrl = it?.icon?.fields?.file?.url ? `https:${it.icon.fields.file.url}` : null;
    return (
      <div className="group card relative card-hover rounded-2xl ml-0 w-full max-w-[625px]">
        {/* Hover gradient overlay */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none hover-gradient"
          style={{
            background: "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
            zIndex: 1,
            opacity: 0,
            transition: "opacity 0.3s ease-in-out",
          }}
        />
        
        {/* Gradient border overlay */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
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
        
        <article className="relative rounded-2xl bg-black/50 shadow p-6 xl:p-8 flex items-start gap-6 xl:gap-10 w-full max-w-[625px] h-full lg:h-[250px]">
          <motion.div 
            className="flex items-start gap-6 xl:gap-10 w-full relative z-10"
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
                <img 
                  src={iconUrl} 
                  alt={it?.title || "icon"} 
                  className="w-[36px] h-[36px] xl:w-[45px] xl:h-[45px] object-contain shrink-0" 
                />
              </motion.div>
            )}
            <motion.div 
              className="w-full xl:w-[440px] max-w-full flex flex-col items-start gap-4 xl:gap-6"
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
              <motion.h3 
                className="text-[24px] leading-[135%] font-light" 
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
                {it?.title}
              </motion.h3>
              <motion.div 
                className="text-[16px] leading-[24px] xl:text-[16px] xl:leading-[150%] text-white [&_p]:m-0 font-[300]" 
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
                {it?.subtitle && documentToReactComponents(it.subtitle)}
              </motion.div>
            </motion.div>
          </motion.div>
        </article>
      </div>
    );
  };

  return (
    <section ref={sectionRef} className="relative w-full min-h-[75vh] text-white">
      <style jsx>{`
        .card-hover:hover .hover-gradient {
          opacity: 0.3 !important;
        }
        .hover-gradient {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
      `}</style>
      
      <div className="mx-auto w-full max-w-[490px] px-8">
        {/* Sticky wrapper */}
        <div className="sticky z-10" style={{ top: mounted ? wrapperTop - 10 : 0 }}>
          {/* Header */}
          <div ref={headerRef} className="pb-16">
            {heading && (
              <h2
                className="text-[28px] leading-[34px] font-light pb-2"
                style={{ fontFamily: "TestSohne, sans-serif", fontWeight: 300 }}
              >
                {heading}
              </h2>
            )}
            {subheading && (
              <div
                className="mt-3 text-[16px] leading-[22px] font-normal max-w-full"
                style={{ fontFamily: "TestSöhne, sans-serif", fontWeight: 300 }}
              >
                {documentToReactComponents(subheading)}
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
                <CardMobile it={current} />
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
            className="rounded-2xl border-[0.5px] border-transparent"
          >
            <div className="p-6">
              <CardMobile it={it} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}