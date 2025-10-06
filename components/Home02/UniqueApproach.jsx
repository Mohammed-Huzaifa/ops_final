// components/Home02/UniqueApproach.jsx
"use client";

import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { useMemo, useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function UniqueApproach({ heading, subheading, cards }) {
  const items = useMemo(
    () => (Array.isArray(cards) ? cards.map((c) => (c?.fields ? c.fields : c)) : []),
    [cards]
  );

  if (!items.length) return null;

  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isTransitioningRef = useRef(false);
  const scrollAccumulatorRef = useRef(0);
  const lastScrollTimeRef = useRef(0);
  const wasScrollingRef = useRef(true);
  const scrollCheckTimeoutRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !items.length) return;

    const section = containerRef.current;
    let touchStartY = 0;
    let lastScrollY = window.scrollY;
    let scrollStoppedTimer = null;

    const isPageScrollingStopped = () => {
      return !wasScrollingRef.current;
    };

    const checkIfSticky = () => {
      const rect = section.getBoundingClientRect();
      return rect.top <= 0 && rect.bottom > window.innerHeight;
    };

    const onScroll = () => {
      const currentScrollY = window.scrollY;
      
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
      if (!isPageScrollingStopped()) return;
      touchStartY = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (!checkIfSticky()) return;
      if (!isPageScrollingStopped()) return;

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

  const Card = ({ it }) => {
    const iconUrl = it?.icon?.fields?.file?.url ? `https:${it.icon.fields.file.url}` : null;
    return (
      <div className="group card relative card-hover rounded-2xl ml-0 w-full max-w-[625px]">
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none hover-gradient"
          style={{
            background: "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
            zIndex: 1,
            opacity: 0,
          }}
        />
        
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
                <Image 
                  src={iconUrl} 
                  alt={it?.title || "icon"} 
                  width={45} 
                  height={45} 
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
                {it?.subtitle && documentToReactComponents(it.subtitle)}
              </motion.div>
            </motion.div>
          </motion.div>
        </article>
      </div>
    );
  };

  return (
    <section ref={containerRef} className="relative w-full min-h-[75vh] text-white">
      <style jsx>{`
        .card-hover:hover .hover-gradient {
          opacity: 0.3 !important;
        }
        .hover-gradient {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
      `}</style>
      
      <div className="mx-auto w-full max-w-[1428px] px-6 lg:px-12 grid grid-cols-1 xl:grid-cols-[625px_minmax(0,1fr)] gap-8 xl:gap-10">
        <aside className="relative">
          <div className="xl:sticky xl:top-0">
            <div className="xl:h-screen xl:flex xl:flex-col xl:justify-center">
              {heading && (
                <h2 
                  className="w-full xl:w-[625px] text-[36px] leading-[135%] font-light tracking-[-0.01em]" 
                  style={{ fontFamily: "TestSohne, sans-serif" }}
                >
                  {heading}
                </h2>
              )}
              {subheading && (
                <div 
                  className="mt-4 xl:mt-6 w-full xl:w-[525px] text-[16px] leading-[26px] xl:text-[16px] xl:leading-[150%] text-white [&_p]:m-0 font-[300]" 
                  style={{ fontFamily: "TestSohne, sans-serif" }}
                >
                  {documentToReactComponents(subheading)}
                </div>
              )}
            </div>
          </div>
        </aside>

        <div className="relative hidden xl:block">
          <div className="xl:sticky xl:top-0">
            <div className="xl:h-screen xl:flex xl:items-center xl:justify-start relative">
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
          
          <div style={{ height: `${items.length * 80}vh` }} />
        </div>

        <div className="xl:hidden flex flex-col gap-6">
          {items.map((it, idx) => (
            <Card it={it} key={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}