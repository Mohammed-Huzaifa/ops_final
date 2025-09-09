"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function AcceleratorMobile({ data }) {
  if (!data) return null;

  const { subheading } = data; // use CMS subheading on mobile
  const items = useMemo(() => (data.items || []).map((it) => it?.fields || {}), [data]);

  // sizes from Figma
  const SLIDE_W = 274; // pill width == box width
  const GAP = 20;      // space between slides

  // viewport = full-bleed screen width minus left gutter (24px),
  // so the right side lands on the screen edge (true peek).
  const [viewportW, setViewportW] = useState(360); // initial safe fallback
  useEffect(() => {
    const calc = () => setViewportW(Math.max(300, window.innerWidth - 24)); // 24px left gutter
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  // unified carousel (pill + box together)
  const [idx, setIdx] = useState(0);
  const trackRef = useRef(null);

  const goTo = (i) => {
    const n = items.length || 1;
    const next = ((i % n) + n) % n;
    setIdx(next);
    if (trackRef.current) {
      // translate by one (slide + gap)
      trackRef.current.style.transform = `translateX(-${next * (SLIDE_W + GAP)}px)`;
    }
  };

  // swipe
  const startX = useRef(0);
  const onTouchStart = (e) => (startX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) > 40) goTo(idx + (dx < 0 ? 1 : -1));
  };

  const rich = (val) =>
    typeof val === "string" ? val : val?.nodeType ? documentToReactComponents(val) : null;

  // The peek amount becomes dynamic (viewportW - SLIDE_W - GAP)
  // so the right edge always aligns with the screen edge.
  return (
    <section className="relative w-full text-white px-6 py-10">
      {/* Header (mobile-only; desktop untouched) */}
      <div className="mx-auto max-w-[340px] inline-flex flex-col items-start gap-[20px]">
        <h3
          className="text-[20px] leading-[28px] font-semibold"
          style={{ fontFamily: "Test Söhne Breit, sans-serif" }}
        >
          Accelerator
        </h3>
        <h2
          className="text-[28px] leading-[34px] font-light max-w-[306px]"
          style={{ fontFamily: "Test Söhne Breit, sans-serif" }}
        >
          {rich(subheading)}
        </h2>
      </div>

      {/* ONE carousel: pill + box move together */}
      {/* Full-bleed wrapper cancels section padding so the right edge can hit the screen edge */}
      <div className="relative -mx-6 mt-4">
        {/* restore left gutter only */}
        <div
          className="overflow-hidden pl-6"
          style={{ width: viewportW }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            ref={trackRef}
            className="flex transition-transform duration-500 ease-in-out gap-[20px]"
            style={{ transform: `translateX(-${idx * (SLIDE_W + GAP)}px)` }}
          >
            {items.map((item, i) => {
              const bullets = Array.isArray(item.bullets) ? item.bullets : [];
              return (
                <div key={i} className="shrink-0 w-[274px] flex flex-col items-center gap-4">
                  {/* PILL — border (light glass) */}
                  <button
                    onClick={() => goTo(i)}
                    className="
                        w-[274px] h-[54px] px-[26px] py-[6px]
                        rounded-[20px]
                        border-[1px] border-white/12        /* clear glass edge */
                        bg-black/50                            /* SAME background as the card */
                        shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,5px_5px_8px_0_rgba(0,0,0,0.05)_inset]
                        backdrop-blur-[2px]
                        flex items-center justify-center
                        transition-colors hover:bg-white/10"
                  >
                    <span
                      className="text-center text-[20px] leading-[28px] font-normal"
                      style={{ fontFamily: 'Test Söhne Breit, sans-serif' }}
                    >
                      {item.menuLabel}
                    </span>
                  </button>

                  {/* BOX — border (dark glass) */}
                  <article
                    className="
                    w-[274px]
                    rounded-[24px]
                    border-[1px] border-white/12           /* stronger than before */
                    bg-black/50                            /* dark glass */
                    shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,5px_5px_8px_0_rgba(0,0,0,0.05)_inset]
                    backdrop-blur-[2px]
                    px-[24px] py-[58px]
                    flex flex-col items-start gap-[30px] "                  
                  >
                    <h4
                      className="text-[20px] leading-[28px] font-normal"
                      style={{ fontFamily: 'Test Söhne Breit, sans-serif' }}
                    >
                      {item.featureTitle}
                    </h4>

                    <div
                      className="text-[16px] leading-[22px] font-light text-white/90"
                      style={{ fontFamily: 'Test Söhne, sans-serif' }}
                    >
                      {rich(item.description)}
                    </div>

                    {item.bulletLabel ? (
                      <h5
                        className="text-[16px] leading-[22px] font-light text-white/90"
                        style={{ fontFamily: 'Test Söhne, sans-serif' }}
                      >
                        {item.bulletLabel}
                      </h5>
                    ) : null}

                    {bullets.length > 0 && (
                      <ul
                        className="list-disc list-outside pl-5 space-y-2 text-[16px] leading-[22px] font-light text-white/90"
                        style={{ fontFamily: 'Test Söhne, sans-serif' }}
                      >
                        {bullets.map((b, bi) => (
                          <li key={bi}>
                            {typeof b === 'string' ? b : documentToReactComponents(b)}
                          </li>
                        ))}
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
