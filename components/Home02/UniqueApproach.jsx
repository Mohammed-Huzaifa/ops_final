// components/Home02/UniqueApproach.jsx
"use client";

import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { useMemo, useRef, useEffect, useState } from "react";
import Image from "next/image";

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
  const [mounted, setMounted] = useState(false);            // NEW
  const [isSticky, setIsSticky] = useState(false);         // Track when section becomes sticky

  useEffect(() => {
    setMounted(true);                                       // NEW: first paint matches SSR
  }, []);

  useEffect(() => {
    if (!containerRef.current || !items.length) return;

    const section = containerRef.current;

    const onScroll = () => {
      const { top, height } = section.getBoundingClientRect();
      const viewportH = window.innerHeight;
      
      // Check if section is sticky (top <= 0 means it's stuck to viewport top)
      const sectionIsSticky = top <= 0;
      setIsSticky(sectionIsSticky);
      
      // Only start card transitions when section is sticky
      if (!sectionIsSticky) {
        // Section is still scrolling down, stay on first card
        if (activeIndex !== 0) {
          setActiveIndex(0);
          setFadeKey((k) => k + 1);
        }
        return;
      }
      
      // Calculate progress only when section is sticky
      const progress = Math.min(Math.max((viewportH - top) / height, 0), 1);
      const newIndex = Math.min(Math.floor(progress * items.length), items.length - 1);
      if (newIndex !== activeIndex) {
        setActiveIndex(newIndex);
        setFadeKey((k) => k + 1);
      }
    };

    // attach listener
    window.addEventListener("scroll", onScroll, { passive: true });

    // run once AFTER mount to sync state (safe post-hydration)
    onScroll();                                             // NEW

    return () => window.removeEventListener("scroll", onScroll);
  }, [items.length, activeIndex]);

  const Card = ({ it }) => {
    const iconUrl = it?.icon?.fields?.file?.url ? `https:${it.icon.fields.file.url}` : null;
    return (
      <div className="group card relative card-hover rounded-2xl ml-0 w-full max-w-[625px]" style={{ position: 'relative' }}>
        {/* Hover gradient overlay */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none hover-gradient"
          style={{
            background: "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
            zIndex: 1,
            opacity: 0,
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
        
        <article className={`relative rounded-2xl bg-black/50 shadow p-6 xl:p-8 flex items-start gap-6 xl:gap-10 w-full max-w-[625px] h-full lg:h-[250px]`}>
          <div key={fadeKey} className="opacity-0 animate-fadeIn flex items-start gap-6 xl:gap-10 w-full relative z-10">
            {iconUrl && <Image src={iconUrl} alt={it?.title || "icon"} width={45} height={45} className="w-[36px] h-[36px] xl:w-[45px] xl:h-[45px] object-contain shrink-0" />}
            <div className="w-full xl:w-[440px] max-w-full flex flex-col items-start gap-4 xl:gap-6">
              <h3 className="text-[24px] leading-[135%] font-light" style={{ fontFamily: "TestSohne, sans-serif" }}>{it?.title}</h3>
              <div className="text-[16px] leading-[24px] xl:text-[16px] xl:leading-[150%] text-white [&_p]:m-0 font-[300]" style={{ fontFamily: "TestSöhne, sans-serif" }}>
                {it?.subtitle && documentToReactComponents(it.subtitle)}
              </div>
            </div>
          </div>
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
      <div className={`mx-auto w-full max-w-[1428px] px-6 lg:px-12 grid grid-cols-1 xl:grid-cols-[625px_minmax(0,1fr)] gap-8 xl:gap-10`}>
        <aside className="relative">
          <div className="xl:sticky xl:top-0">
            <div className="xl:h-screen xl:flex xl:flex-col xl:justify-center">
              {heading && (
                <h2 className={`w-full xl:w-[625px] text-[36px] leading-[135%] font-light tracking-[-0.01em]`} style={{ fontFamily: "TestSohne, sans-serif" }}>
                  {heading}
                </h2>
              )}
              {subheading && (
                <div className={`mt-4 xl:mt-6 w/full xl:w-[525px] text-[16px] leading-[26px] xl:text-[16px] xl:leading-[150%] text-white [&_p]:m-0 font-[300]`} 
                style={{ fontFamily: "TestSöhne, sans-serif" }}
                >
                  {documentToReactComponents(subheading)}
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* RIGHT sticky card — only on xl+ */}
        <div className="relative hidden xl:block">
          <div className="xl:sticky xl:top-0">
            <div className="xl:h-screen xl:flex xl:items-center">
              {/* Use index 0 until mounted to avoid hydration mismatch */}
              {items.length > 0 && <Card it={items[mounted ? activeIndex : 0]} />}   {/* NEW */}
            </div>
          </div>
          {/* Spacer gives scroll room for the step-through */}
          <div style={{ height: mounted ? `${items.length * 50}vh` : "0px" }} />
        </div>

        {/* MOBILE/TABLET: stack cards (shown below xl) */}
        <div className="xl:hidden flex flex-col gap-6">
          {items.map((it, idx) => (
            <Card it={it} key={idx} />
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-fadeIn { animation: fadeIn 2s ease forwards; }
      `}</style>
    </section>
  );
}
