// components/UniqueApproachMobile.jsx
"use client";

import { useMemo, useRef, useEffect, useState } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function StickyCardsMobile({ data, className = "" }) {
  console.log("DATA", data);

  if (!data) return null;

  const { heading, subheading, description } = data;

  // ---- Get list from cards OR childItems ----
  const rawList = data?.cards ?? data?.childItems ?? data?.items ?? [];

  const toArray = (v) => (Array.isArray(v) ? v : v?.items ?? []);
  const get = (it, key) => (it?.fields ? it.fields[key] : it?.[key]);

  const pickHeading = (raw) => get(raw, "heading") ?? "";
  const pickDesc = (raw) => get(raw, "description") ?? "";

  const items = useMemo(
    () =>
      toArray(rawList)
        .map((c) => ({
          heading: pickHeading(c),
          description: pickDesc(c),
        }))
        // keep cards that have heading OR description
        .filter((x) => !!x.heading || !!x.description),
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
      <style>{`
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
          <div ref={headerRef} className={`${window.location.pathname.includes('agentic') ? 'pb-[35px]' : 'pb-[82px]'}`}>
            {heading && (
              <h2
                className="text-[28px] leading-[34px] font-light pb-2"
                style={{ fontFamily: "TestSohne, sans-serif", fontWeight: 300 }}
              >
                {typeof heading === "string" ? heading : documentToReactComponents(heading)}
              </h2>
            )}
            {subheading && (
              <div
                className="mt-3 text-[22px] leading-[32px] font-normal max-w-full"
                style={{ fontFamily: "TestSohne, sans-serif", fontWeight: 300 }}
              >
                {typeof subheading === "string" ? subheading : documentToReactComponents(subheading)}
              </div>
            )}
            {description && (
              <div
                className="mt-3 text-[16px] leading-[22px] font-normal max-w-full"
                style={{ fontFamily: "TestSohne, sans-serif", fontWeight: 300 }}
              >
                {typeof description === "string" ? description : documentToReactComponents(description)}
              </div>
            )}
          </div>

          {/* Card */}
          <div ref={cardBoxRef} style={{ marginTop: GAP }}>
            <CardMobile
              key={fadeKey}
              heading={current.heading}
              description={current.description}
              fixedH={fixedCardH}
            />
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
              <CardText heading={it.heading} description={it.description} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------- Mobile Card ------------------------- */
function CardMobile({ heading, fixedH, description }) {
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
        <CardText heading={heading} description={description} />
      </div>
    </div>
  );
}

function CardText({ heading, description }) {
  // support any combination: only heading, only description, or both
  const hasHeading = !!heading;
  const hasDesc = !!description;
  if (!hasHeading && !hasDesc) return null;

  const isHeadingString = typeof heading === "string";
  const isDescString = typeof description === "string";

  return (
    <>
      {hasHeading && (
        <div
          className="text-[18px] leading-[28px] relative z-10"
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {isHeadingString ? heading : documentToReactComponents(heading)}
        </div>
      )}

      {hasDesc && (
        <div
          className="mt-[12px] font-[300] text-[16px] leading-[22px] relative z-10"
          style={{ fontFamily: "TestSöhne, sans-serif", fontWeight: 300 }}
        >
          {isDescString ? description : documentToReactComponents(description)}
        </div>
      )}
    </>
  );
}
