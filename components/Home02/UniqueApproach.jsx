// components/Home02/UniqueApproach.jsx
"use client";

import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { useMemo, useRef, useEffect, useState } from "react";

export default function UniqueApproach({ data }) {
  if (!data) return null;

  const { heading, subheading, cards } = data;
  const items = useMemo(
    () => (Array.isArray(cards) ? cards.map((c) => (c?.fields ? c.fields : c)) : []),
    [cards]
  );

  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [fadeKey, setFadeKey] = useState(0);

  useEffect(() => {
    if (!containerRef.current || !items.length) return;

    const section = containerRef.current;
    const onScroll = () => {
      const { top, height } = section.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const progress = Math.min(Math.max((viewportH - top) / height, 0), 1);
      const newIndex = Math.min(Math.floor(progress * items.length), items.length - 1);

      if (newIndex !== activeIndex) {
        setActiveIndex(newIndex);
        setFadeKey((k) => k + 1);
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [items.length, activeIndex]);

  const Card = ({ it }) => {
    const iconUrl = it?.icon?.fields?.file?.url ? `https:${it.icon.fields.file.url}` : null;
  
    return (
      // Plain white border + subtle hover sheen (unchanged)
      // Enforce consistent width/height for ALL cards
      <div className="group relative rounded-2xl border border-white ml-20 w-full max-w-[625px]">
        {/* hover sheen overlay (corner highlight) */}
        <div
          className="
            pointer-events-none absolute inset-0 rounded-2xl
            opacity-0 transition-opacity duration-300 group-hover:opacity-100
            bg-[linear-gradient(to_bottom_right,_rgba(56,189,248,0.50)_0%,_rgba(56,189,248,0.24)_40%,_transparent_85%)]
          "
        />
  
        <article className="relative rounded-2xl bg-black/50 shadow p-8 flex items-start gap-10 w-full max-w-[625px] h-[330px]">
          {/* Only inner content fades (unchanged) */}
          <div key={fadeKey} className="opacity-0 animate-fadeIn flex items-start gap-10 w-full">
            {iconUrl && (
              <img
                src={iconUrl}
                alt={it?.title || "icon"}
                className="w-[45px] h-[45px] object-contain shrink-0"
              />
            )}
            <div className="w-[440px] max-w-full flex flex-col items-start gap-6">
              <h3
                className="text-[32px] leading-[46px] font-light"
                style={{ fontFamily: "TestSohne, sans-serif" }}
              >
                {it?.title}
              </h3>
              <div
                className="text-[18px] leading-[26px] text-white/90 [&_p]:m-0"
                style={{ fontFamily: "TestSohne, sans-serif" }}
              >
                {it?.subtitle && documentToReactComponents(it.subtitle)}
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  };
  
  

  return (
    <section ref={containerRef} className="relative w-full min-h-screen py-20 text-white">
      <div className="mx-auto w-full max-w-[1428px] px-6 md:px-12 grid grid-cols-1 md:grid-cols-[625px_minmax(0,1fr)] gap-10">
        {/* LEFT: Sticky text — remove translate, center via full-height wrapper */}
        <aside className="relative">
          <div className="md:sticky md:top-0">
            <div className="md:h-screen md:flex md:flex-col md:justify-center">
              {heading && (
                <h2
                  className="w-[625px] max-w-full text-[60px] leading-[68px] font-light tracking-[-0.01em]"
                  style={{ fontFamily: "TestSohne, sans-serif" }}
                >
                  {heading}
                </h2>
              )}
              {subheading && (
                <div
                  className="mt-6 w-[525px] max-w-full text-[24px] leading-[34px] text-white/90 [&_p]:m-0 [&_strong]:font-semibold"
                  style={{ fontFamily: "TestSohne, sans-serif" }}
                >
                  {documentToReactComponents(subheading)}
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* RIGHT: Sticky card — remove translate, center via full-height wrapper */}
        <div className="relative hidden md:block">
          <div className="md:sticky md:top-0">
            <div className="md:h-screen md:flex md:items-center">
              {items.length > 0 && <Card it={items[activeIndex]} />}
            </div>
          </div>
          {/* Spacer for scroll room (keeps your step-through behavior) */}
          <div style={{ height: `${items.length * 100}vh` }} />
        </div>

        {/* MOBILE: stack normally */}
        <div className="md:hidden flex flex-col gap-8">
          {items.map((it, idx) => (
            <Card it={it} key={idx} />
          ))}
        </div>
      </div>

      {/* Fade animation */}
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
