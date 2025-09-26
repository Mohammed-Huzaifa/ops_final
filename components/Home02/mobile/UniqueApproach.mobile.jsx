"use client";

import { useMemo, useRef, useEffect, useState } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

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
  const [fadeKey, setFadeKey] = useState(0);

  useEffect(() => {
    if (!sectionRef.current || !items.length) return;

    const el = sectionRef.current;
    const onScroll = () => {
      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(Math.max((vh - top) / height, 0), 1);
      const idx = Math.min(Math.floor(progress * items.length), items.length - 1);
      if (idx !== activeIndex) {
        setActiveIndex(idx);
        setFadeKey((k) => k + 1);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [items.length, activeIndex]);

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
  }, [fadeKey, items.length]);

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
            <CardMobile key={fadeKey} item={current} fixedH={fixedCardH} />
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

      <style jsx>{`
        @keyframes uaFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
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
      
      <div className="p-[22px] opacity-0 animate-[uaFadeIn_800ms_ease_forwards] h-full relative z-10">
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
      </div>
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
        className="text-[20px] leading-[28px] font-normal max-w-[266px]"
        style={{ fontFamily: "TestSohne, sans-serif" }}
      >
        {typeof item.title === "string" ? item.title : item.title}
      </h3>
    </div>
  );
}
