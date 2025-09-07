"use client";

import { useEffect, useState } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function Accelerator({ data }) {
  if (!data) return null;

  const { heading, subheading } = data;
  const items = (data.items || []).map((it) => it?.fields || {});

  // index currently visible in the card
  const [currentIndex, setCurrentIndex] = useState(0);
  // previous index that will fade OUT on top
  const [prevIndex, setPrevIndex] = useState(null);

  const FADE_MS = 1000;
  const darkEdge =
    "linear-gradient(137deg, rgba(255,255,255,0.02) 10.16%, #FFFFFF 50.37%, rgba(255,255,255,0.02) 90.58%)";

  const onHover = (i) => {
    if (i === currentIndex) return;
    setPrevIndex(currentIndex);   // put OLD content on an overlay
    setCurrentIndex(i);           // render NEW content underneath immediately
  };

  // remove the overlay after its fade completes
  useEffect(() => {
    if (prevIndex === null) return;
    const t = setTimeout(() => setPrevIndex(null), FADE_MS);
    return () => clearTimeout(t);
  }, [prevIndex]);

  return (
    <section className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-12 md:px-16 py-20 text-white">
      {/* Headings (unchanged) */}
      <div className="mb-10">
        <h3 className="text-[24px] leading-[30px] font-semibold">
          {typeof heading === "string" ? heading : documentToReactComponents(heading)}
        </h3>
        <h2 className="mt-2 text-[40px] leading-[56px] font-light md:whitespace-nowrap">
          {typeof subheading === "string"
            ? subheading
            : documentToReactComponents(subheading)}
        </h2>
      </div>

      {/* Two columns: left menu + right card */}
      <div className="grid grid-cols-[560px_1fr] gap-12 items-start">
        {/* LEFT: pills sized to label (hover triggers content swap) */}
        <div className="flex flex-col gap-6">
          {items.map((item, i) => (
            <button
              key={i}
              onMouseOver={() => onHover(i)}
              onFocus={() => onHover(i)}
              className="inline-flex rounded-full p-[1px] max-w-max transition-transform duration-200 hover:scale-[1.03]"
              style={{ background: darkEdge }} // BORDER ONLY (1px) via gradient wrapper
              aria-current={i === currentIndex}
            >
              <span
                className="inline-flex h-[56px] items-center rounded-full bg-black/50
                           px-6 md:px-7 text-[24px] leading-[30px] font-[400] whitespace-nowrap"
              >
                {item.menuLabel}
              </span>
            </button>
          ))}
        </div>

        {/* RIGHT: card with cross-fade */}
        <div className="min-w-0">
          <div className="rounded-[24px] p-[1px]" style={{ background: darkEdge }}>
            <div className="relative rounded-[24px] bg-black/50 overflow-hidden">
              {/* NEW content (fades IN) */}
              <FadeIn key={`curr-${currentIndex}`} duration={FADE_MS}>
                <CardInner item={items[currentIndex] || {}} />
              </FadeIn>

              {/* OLD content (fades OUT on top) */}
              {prevIndex !== null && (
                <FadeOutOverlay key={`prev-${prevIndex}`} duration={FADE_MS}>
                  <CardInner item={items[prevIndex] || {}} />
                </FadeOutOverlay>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Fades its children from 0 -> 1 on mount (new content) */
function FadeIn({ duration, children }) {
  const [op, setOp] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setOp(1));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div
      className="relative transition-opacity"
      style={{ opacity: op, transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  );
}

/* Absolute overlay that fades from 1 -> 0, then unmounts (old content) */
function FadeOutOverlay({ duration, children }) {
  const [op, setOp] = useState(1);
  useEffect(() => {
    const id = requestAnimationFrame(() => setOp(0));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div
      className="absolute inset-0 z-10 transition-opacity pointer-events-none"
      style={{ opacity: op, transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  );
}

/* Right-card inner typography per your spec (fields unchanged) */
function CardInner({ item }) {
  return (
    <div className="px-8 md:px-10 lg:px-12 py-8 md:py-10 lg:py-12">
      {item.featureTitle && (
        <h3 className="text-[24px] leading-[30px] font-normal mb-4">
          {item.featureTitle}
        </h3>
      )}

      {item.description && (
        <div className="text-[20px] leading-[34px] mb-6">
          {typeof item.description === "string"
            ? item.description
            : documentToReactComponents(item.description)}
        </div>
      )}

      {Array.isArray(item.bullets) && item.bullets.length > 0 && (
        <ul className="list-disc list-outside pl-5 space-y-3 text-[18px] leading-[26px]">
          {item.bullets.map((b, i) => (
            <li key={i}>
              {typeof b === "string" ? b : documentToReactComponents(b)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
