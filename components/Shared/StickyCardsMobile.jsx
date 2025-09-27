// components/StickyCardsMobile.jsx
"use client";

import { useMemo, useRef, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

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

export default function StickyCardsMobile({ 
  heading, 
  description = "", 
  cards, 
  data,
  className = "" 
}) {
  const pathname = usePathname();
  
  // Handle both new props format and legacy data format
  const actualCards = cards || data?.childitem || data?.cards || data?.items || [];
  const actualHeading = heading || data?.heading;
  const actualDescription = description || data?.description;
  
  // Ensure a real array, then normalize entries
  const rawList = useMemo(() => toArray(actualCards), [actualCards]);
  const items = useMemo(() => rawList.map(normalizeCard), [rawList]);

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

          {/* Card */}
          <div ref={cardBoxRef} style={{ marginTop: GAP }}>
            <CardMobile
              key={fadeKey}
              it={current}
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
  const { iconUrl, title, subtitle } = it || {};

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
        <CardText it={it} />
      </div>
    </div>
  );
}

function CardText({ it }) {
  const { iconUrl, title, subtitle } = it || {};
  
  // support any combination: only title, only subtitle, or both
  const hasTitle = !!title;
  const hasSubtitle = !!subtitle;
  if (!hasTitle && !hasSubtitle) return null;

  return (
    <>
      {hasTitle && (
        <div
          className="text-[18px] leading-[28px] relative z-10"
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {title}
        </div>
      )}

      {hasSubtitle && (
        <div
          className="mt-[12px] font-[300] text-[16px] leading-[22px] relative z-10"
          style={{ fontFamily: "TestSöhne, sans-serif", fontWeight: 300 }}
        >
          <RenderSubtitle sub={subtitle} />
        </div>
      )}
    </>
  );
}
