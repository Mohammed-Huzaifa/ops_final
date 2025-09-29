"use client";

import { useMemo, useRef, useEffect, useState } from "react";
import Image from "next/image";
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
  const [fadeKey, setFadeKey] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!containerRef.current || !items.length) return;

    const section = containerRef.current;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const total = Math.max(rect.height, 1);
      // progress through this section
      const progress = Math.min(Math.max((viewportH - rect.top) / total, 0), 1);
      const newIndex = Math.min(
        Math.floor(progress * items.length),
        items.length - 1
      );
      if (newIndex !== activeIndex) {
        setActiveIndex(newIndex);
        setFadeKey((k) => k + 1);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // sync once after mount
    return () => window.removeEventListener("scroll", onScroll);
  }, [items.length, activeIndex]);

  const Card = ({ it }) => {
    const { iconUrl, title, subtitle } = it || {};

    const content = useMemo(
      () => (
        <div
          key={`content-${fadeKey}`}
          className="opacity-0 animate-fadeIn flex items-start gap-6 lg:gap-10 w-full relative z-10"
        >
          {iconUrl && (
            <Image
              src={iconUrl}
              alt={title || "icon"}
              width={45}
              height={45}
              className="w-[36px] h-[36px] lg:w-[45px] lg:h-[45px] object-contain shrink-0"
            />
          )}
          <div className="w-full max-w-full flex flex-col items-start gap-4 lg:gap-6">
            {title && (
              <h3
                className="text-[24px] leading-[30px] lg:text-[24px] lg:leading-[30px] font-light relative z-10"
                style={{ fontFamily: "TestSohne, sans-serif" }}
              >
                {title}
              </h3>
            )}
            {subtitle && (
              <div
                className="text-[16px] font-[300] leading-[150%] lg:text-[16px] lg:leading-[150%] text-white/90 [&_p]:m-0 relative z-10"
                style={{ fontFamily: "TestSöhne, sans-serif" }}
              >
                <RenderSubtitle sub={subtitle} />
              </div>
            )}
          </div>
        </div>
      ),
      [fadeKey, iconUrl, title, subtitle]
    );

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
          {content}
        </article>
      </div>
    );
  };

  return (
    <section
      ref={containerRef}
      className={`relative w-full py-20 px-8 text-white ${className}`}
    >
      <style>{`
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

        {/* RIGHT sticky card — xl+ */}
        <div className="min-w-[450px] relative hidden lg:block">
          <div className="lg:sticky lg:top-0">
            <div className="lg:h-screen lg:flex lg:items-center justify-end">
              {items.length > 0 && (
                <Card it={items[mounted ? activeIndex : 0]} />
              )}
            </div>
          </div>
          {/* Spacer gives scroll room for the step-through */}
          <div
            style={{ height: mounted ? `${items.length * 100}vh` : "0px" }}
          />
        </div>

        {/* MOBILE/TABLET: stack */}
        <div className="lg:hidden flex flex-col gap-6">
          {items.map((it, idx) => (
            <Card it={it} key={idx} />
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 2s ease forwards;
        }
      `}</style>
    </section>
  );
}
