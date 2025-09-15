// components/UniqueApproachMobile.jsx
"use client";

import { useMemo, useRef, useEffect, useState } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function StickyCardsMobile({ data, className = "" }) {
console.log("DATA", data)

  if (!data) return null;

  const { heading, subheading, description } = data;

  // ---- Get list from cards OR childItems ----
  const rawList = data?.cards ?? data?.childItems ?? data?.items ?? [];

  const toArray = (v) => (Array.isArray(v) ? v : v?.items ?? []);
  const get = (it, key) => (it?.fields ? it.fields[key] : it?.[key]);
  const pickText = (raw) => get(raw, "heading") ?? get(raw, "description") ?? "";

  const items = useMemo(
    () =>
      toArray(rawList)
        .map((c) => ({ text: pickText(c) }))
        .filter((x) => !!x.text),
    [rawList]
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
  }, [fadeKey, items.length]);

  const current = items[activeIndex] || {};

  return (
    <section ref={sectionRef} className={`relative w-full text-white py-[110px] ${className}`}>
      <div className="mx-auto w-full max-w-[490px] px-4">
        {/* Sticky wrapper */}
        <div className="sticky z-10" style={{ top: mounted ? wrapperTop - 10 : 0 }}>
          {/* Header */}
          <div ref={headerRef} className="pb-[82px]">
            {heading && (
              <h2 className="text-[28px] leading-[34px] font-light pb-2" style={{ fontFamily: "TestSohne, sans-serif" }}>
                {typeof heading === "string" ? heading : documentToReactComponents(heading)}
              </h2>
            )}
            {subheading && (
              <div className="mt-3 text-[22px] leading-[32px] font-normal max-w-full" style={{ fontFamily: "TestSohne, sans-serif" }}>
                {typeof subheading === "string" ? subheading : documentToReactComponents(subheading)}
              </div>
            )}
            {description && (
              <div className="mt-3 text-[22px] leading-[32px] font-normal max-w-full" style={{ fontFamily: "TestSohne, sans-serif" }}>
                {typeof description === "string" ? description : documentToReactComponents(description)}
              </div>
            )}
          </div>

          {/* Card */}
          <div ref={cardBoxRef} style={{ marginTop: GAP }}>
            <CardMobile key={fadeKey} text={current.text} description={current.description} fixedH={fixedCardH} />
          </div>
        </div>

        {/* Spacer for scroll steps */}
        <div style={{ height: mounted ? `${spacerH}px` : "0px" }} />
      </div>

      {/* Hidden measurers (for stable height) */}
      <div className="absolute -left-[9999px] top-0 w-[360px] pointer-events-none select-none">
        {items.map((it, i) => (
          <div key={i} ref={(el) => (measureRefs.current[i] = el)} className="rounded-[14px] border-[0.5px] border-transparent">
            <div className="p-[22px]">
              <CardText text={it.text} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------- Mobile Card ------------------------- */
function CardMobile({ text, fixedH, description }) {
  return (
    <div
      className="rounded-[14px] border-[0.5px] border-white/20 bg-black/50 shadow-[2.85px_2.85px_4.56px_rgba(0,0,0,0.05)_inset]"
      style={{ height: 'fit-content' || undefined }}
    >
      {/* Removed opacity-0 + custom animation that kept it invisible */}
      <div className="p-[24px] h-full">
        <CardText text={text} description={description} />
      </div>
    </div>
  );
}

function CardText({ text, description }) {
  if (!text) return null;
  const isString = typeof text === "string";
  return (
    <>
      <div className="text-[16px] leading-[22px] font-light" style={{ fontFamily: "TestSohne, sans-serif" }}>
        {isString ? text : documentToReactComponents(text)}
      </div>
      {description && (
        <div className="text-[16px] leading-[22px] font-light" style={{ fontFamily: "TestSohne, sans-serif" }}>
          {isString ? description : documentToReactComponents(description)}
        </div>
      )}
    </>
  );
}
