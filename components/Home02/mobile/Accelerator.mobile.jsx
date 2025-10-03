"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function AcceleratorMobile({ items, heading }) {
  if (!items) return null;

  const SLIDE_W = 329;
  const GAP = 20;

  const [idx, setIdx] = useState(0);
  const [hoveredPill, setHoveredPill] = useState(null);
  const trackRef = useRef(null);

  const goTo = (i) => {
    const n = items.length || 1;
    const next = ((i % n) + n) % n;
    setIdx(next);
    if (trackRef.current) {
      // Calculate offset to center the active card
      const cardWidth = SLIDE_W; // All cards are now the same width
      trackRef.current.style.transform = `translateX(calc(50% - ${cardWidth/2}px - ${next * (cardWidth + GAP)}px))`;
    }
  };

  // swipe gestures
  const startX = useRef(0);
  const startY = useRef(0);
  const isScrolling = useRef(false);
  
  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    startY.current = e.touches[0].clientY;
    isScrolling.current = false;
  };
  
  const onTouchMove = (e) => {
    if (!startX.current || !startY.current) return;
    
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const dx = Math.abs(currentX - startX.current);
    const dy = Math.abs(currentY - startY.current);
    
    // If vertical movement is greater than horizontal, allow normal scrolling
    if (dy > dx) {
      isScrolling.current = true;
      return;
    }
    
    // If horizontal movement is significant, prevent default to allow carousel scrolling
    if (dx > 10) {
      e.preventDefault();
    }
  };
  
  const onTouchEnd = (e) => {
    if (isScrolling.current || !startX.current) {
      startX.current = 0;
      startY.current = 0;
      return;
    }
    
    const dx = e.changedTouches[0].clientX - startX.current;
    const dy = Math.abs(e.changedTouches[0].clientY - startY.current);
    
    // Only trigger carousel navigation if horizontal movement is significant
    // and vertical movement is minimal
    if (Math.abs(dx) > 40 && dy < 50) {
      goTo(idx + (dx < 0 ? 1 : -1));
    }
    
    startX.current = 0;
    startY.current = 0;
  };

  const rich = (val) =>
    typeof val === "string" ? val : val?.nodeType ? documentToReactComponents(val) : null;

  // equal heights across all cards
  const [cardH, setCardH] = useState(620);
  const refs = useRef([]);

  useEffect(() => {
    if (!items.length) return;

    const measure = () => {
      let max = 0;
      refs.current.forEach((el) => {
        if (!el) return;
        const h = Math.ceil(el.scrollHeight);
        if (h > max) max = h;
      });
      setCardH(Math.max(max, 300));
    };

    measure();
    const obs = refs.current.map((el) => {
      if (!el) return null;
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return ro;
    });

    window.addEventListener("resize", measure);
    return () => {
      obs.forEach((ro) => ro && ro.disconnect());
      window.removeEventListener("resize", measure);
    };
  }, [items]);

  // Handle the new content model structure - bullets are already arrays
  const toList = (v) =>
    Array.isArray(v)
      ? v
      : typeof v === "string"
      ? v
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

  return (
    <section className="relative w-full text-white px-0 py-10" style={{
      fontFamily: "TestSohne, sans-serif",
    }}>
      <style jsx>{`
        .pill-hover:hover .hover-gradient {
          opacity: 0.3 !important;
        }
        .hover-gradient {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
      `}</style>
      {/* Header */}
      <div className="mx-auto max-w-[340px] [font-family:'Test_Sohne',sans-serif]  text-center flex-col items-start gap-[20px]">
        <h3
          className="text-[28px] leading-[34px] font-[200] w-full text-white"
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {typeof heading === "string"
            ? heading
            : documentToReactComponents(heading)}
        </h3>
        <h2
          className="text-[28px] leading-[34px] font-light max-w-[306px]"
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {/* {rich(subheading)} */}
        </h2>
      </div>

      {/* Carousel - Centered with side cards visible */}
      <div className="relative mt-8 w-full overflow-hidden">
        {/* fixed-height viewport */}
        <div className="relative w-full h-auto">
          <div
            className="flex gap-[20px] transition-transform duration-700 ease-in-out will-change-transform"
            ref={trackRef}
            style={{
              width: items.length * (SLIDE_W + GAP) - GAP,
              transform: `translateX(calc(50% - ${SLIDE_W/2}px - ${idx * (SLIDE_W + GAP)}px))`,
            }}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            {items.map((item, i) => {
              // Extract fields from Contentful entry structure
              const fields = item.fields || item;
              const subs = toList(fields.bulletsSub);
              const bodies = toList(fields.bullets);
              const maxPairs = Math.max(subs.length, bodies.length);

              const isActive = i === idx;
              const isAdjacent = Math.abs(i - idx) === 1;
              
              return (
                <div key={i} className={`shrink-0 flex flex-col items-center gap-4 transition-all duration-500 ease-in-out ${isActive ? 'opacity-100' : 'opacity-60'} ${!isActive && !isAdjacent ? 'opacity-30' : ''}`}>
                  {/* Pill */}
                  <button
                    onClick={() => goTo(i)}
                    onMouseEnter={() => setHoveredPill(i)}
                    onMouseLeave={() => setHoveredPill(null)}
                    className={`pill-hover h-[54px] px-[26px] py-[6px] rounded-[20px] shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,5px_5px_8px_0_rgba(0,0,0,0.05)_inset] backdrop-blur-[2px] flex items-center justify-center transition-colors hover:bg-white/10 relative ${isActive ? 'bg-white/20 border border-white/30' : 'bg-black/50'}`}
                    style={{ position: 'relative' }}
                  >
                    {/* Hover gradient overlay */}
                    <div
                      className="absolute inset-0 rounded-[20px] pointer-events-none hover-gradient"
                      style={{
                        background: "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
                        zIndex: 1,
                        opacity: 0,
                      }}
                    />
                    
                    {/* Gradient border overlay */}
                    <div
                      className="absolute inset-0 rounded-[20px] pointer-events-none"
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
                    
                    <span
                      className="relative z-10 text-center text-[18px] leading-[28px] font-normal"
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                    >
                      {fields.menuLabel}
                    </span>
                  </button>

                  {/* Card */}
                  <article
                    ref={(el) => (refs.current[i] = el)}
                    className={`rounded-[24px] bg-black/50 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,5px_5px_8px_0_rgba(0,0,0,0.05)_inset] backdrop-blur-[2px] px-[24px] py-[32px] flex flex-col items-start gap-[20px] relative`}
                    style={{ height: `${cardH}px`, position: 'relative', width: `${SLIDE_W}px` }}
                  >
                    {/* Gradient border overlay */}
                    <div
                      className="absolute inset-0 rounded-[24px] pointer-events-none"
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
                    <h4
                      className="text-[24px] leading-[28px] font-normal relative z-10 cursor-pointer hover:text-white/80 transition-colors"
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                      onClick={() => goTo(i)}
                    >
                      {fields.featureTitle}
                    </h4>

                    <div
                      className="text-[14px] font-[500] leading-[22px] text-white/90 relative z-10"
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                    >
                      {rich(fields.description)}
                    </div>

                    {fields.bulletLabel && (
                      <h5
                        className="text-[16px] leading-[22px] font-[200] text-white/90 relative z-10"
                        // style={{ fontFamily: "TestSöhne, sans-serif" }}
                      >
                        {fields.bulletLabel}
                      </h5>
                    )}

                    {maxPairs > 0 && (
                      <ul
                        className="list-disc list-outside pl-5 pb-4 space-y-2 text-[14px] leading-[16px] font-[500] text-white/90 relative z-10"
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      >
                        {Array.from({ length: maxPairs }).map((_, bi) => {
                          const sub = (subs[bi] || "").replace(/:+$/, "");
                          const body = bodies[bi] || "";
                          return (
                            <li key={bi}
                            style={{ fontFamily: "TestSöhne, sans-serif" }}
                            className="font-[300]"
                            >
                              {sub && <span className="">{sub}:</span>} {body}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}