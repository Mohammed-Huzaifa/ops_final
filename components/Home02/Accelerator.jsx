"use client";

import { useEffect, useState } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function Accelerator({ items, heading }) {
  if (!items) return null;
  console.log("Accelerator - items:", items, "heading:", heading);
  console.log("Accelerator - items length:", items.length);
  console.log("Accelerator - first item:", items[0]);

  // const { heading, subheading } = data;
  // const items = (data.items || []).map((it) => it?.fields || {});

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(null);
  const [hoveredPill, setHoveredPill] = useState(null);
  const FADE_MS = 500;

  const onHover = (i) => {
    if (i === currentIndex) return;
    setPrevIndex(currentIndex);
    setCurrentIndex(i);
  };

  useEffect(() => {
    if (prevIndex === null) return;
    const t = setTimeout(() => setPrevIndex(null), FADE_MS);
    return () => clearTimeout(t);
  }, [prevIndex]);

  return (
    <section
      className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-12 md:px-16 py-20 text-white"
      style={{
        fontFamily: "TestSohne, sans-serif",
      }}
    >
      <style jsx>{`
        .pill-hover:hover .hover-gradient {
          opacity: 0.3 !important;
        }
        .hover-gradient {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
      `}</style>
      {/* 50/50 layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* LEFT: Heading + Subheading + Menu */}
        <div className="flex flex-col">
          <div className="mb-10">
            <h3
              className="text-[36px] leading-[135%] font-light"
              style={{ fontFamily: "TestSohne, sans-serif" }}
            >
              {typeof heading === "string"
                ? heading
                : documentToReactComponents(heading)}
            </h3>
            <h2
              className="mt-2 text-[36px] leading-[135%] font-light"
              style={{ fontFamily: "TestSohne, sans-serif" }}
            >
              {/* {typeof subheading === "string" ? subheading : documentToReactComponents(subheading)} */}
            </h2>
          </div>

          {/* Pills — with gradient border and hover effects */}
          <div className="flex flex-col gap-6">
            {items.map((item, i) => (
              <button
                key={i}
                onMouseEnter={() => {
                  onHover(i);
                  setHoveredPill(i);
                }}
                onMouseLeave={() => setHoveredPill(null)}
                onFocus={() => onHover(i)}
                aria-current={i === currentIndex}
                className={`pill-hover inline-flex max-w-max rounded-full transition-all duration-[250] hover:scale-[1.06] left-0 hover:left-[1%] relative ${
                  i === currentIndex ? "bg-black/50" : "bg-black/10"
                } cursor-default font-[200]`}
                style={{
                  fontFamily: "TestSohne, sans-serif",
                  position: "relative",
                }}
              >
                {/* Hover gradient overlay */}
                <div
                  className="absolute inset-0 rounded-full pointer-events-none hover-gradient"
                  style={{
                    background:
                      "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
                    zIndex: 1,
                    opacity: 0,
                  }}
                />

                {/* Gradient border overlay */}
                <div
                  className="absolute inset-0 rounded-full pointer-events-none"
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

                <span className="relative z-10 inline-flex h-[56px] items-center rounded-full px-6 md:px-7 text-[18px] leading-[150%] font-[400] whitespace-nowrap">
                  {(item.fields || item).menuLabel}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: Card with gradient border wrapper */}
        <div className="min-w-0">
          <div
            className="relative rounded-[24px] bg-black/50 overflow-hidden min-h-[560px] md:min-h-[640px] lg:min-h-[640px]"
            style={{ position: "relative" }}
          >
            {/* Gradient border overlay */}
            <div
              className="absolute inset-0 rounded-[24px] pointer-events-none"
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
            <FadeIn key={`curr-${currentIndex}`} duration={FADE_MS}>
              <CardInner item={items[currentIndex] || {}} />
            </FadeIn>
            {prevIndex !== null && (
              <FadeOutOverlay key={`prev-${prevIndex}`} duration={FADE_MS}>
                <CardInner item={items[prevIndex] || {}} />
              </FadeOutOverlay>
            )}
          </div>
        </div>
      </div>

      {/* Gradient only for the box */}
      <style jsx>{`
        .acc-card {
          background: linear-gradient(
            137deg,
            rgba(255, 255, 255, 0.12) 10.16%,
            rgba(255, 255, 255, 0.85) 50.37%,
            rgba(255, 255, 255, 0.12) 90.58%
          );
        }
      `}</style>
    </section>
  );
}

/* Fade in wrapper */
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

/* Fade out overlay */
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

/* Card content */
function CardInner({ item }) {
  // Extract fields from Contentful entry structure
  const fields = item.fields || item;
  console.log("CardInner - item:", item);
  console.log("CardInner - fields:", fields);
  console.log("CardInner - fields.bulletsSub:", fields.bulletsSub);
  console.log("CardInner - fields.bullets:", fields.bullets);
  console.log("CardInner - fields.description:", fields.description);

  // Handle the new content model structure
  const bulletsSub = Array.isArray(fields.bulletsSub) ? fields.bulletsSub : [];
  const bullets = Array.isArray(fields.bullets) ? fields.bullets : [];

  // Pair bulletsSub with bullets by index
  const bulletPairs = bullets.map((bullet, index) => ({
    prefix: bulletsSub[index] || "",
    content: bullet,
  }));

  console.log("CardInner - bulletPairs:", bulletPairs);

  return (
    <div className="px-8 md:px-10 lg:px-12 py-8 md:py-10 lg:py-12 relative z-10">
      {fields.featureTitle && (
        <h3 className="text-[24px] leading-[110%] font-[300] mb-4">
          {fields.featureTitle}
        </h3>
      )}

      {fields.description && (
        <div
          className="text-[18px] leading-[150%] font-[300] mb-6"
          style={{ fontFamily: "TestSöhne, sans-serif" }}
        >
          {typeof fields.description === "string"
            ? fields.description
            : documentToReactComponents(fields.description)}
        </div>
      )}

      {fields.bulletLabel && (
        <h4
          className="text-[16px] leading-[26px] font-[300] mb-3"
          style={{ fontFamily: "TestSöhne, sans-serif" }}
        >
          {fields.bulletLabel}
        </h4>
      )}

      {bulletPairs.length > 0 && (
        <ul
          className="list-disc list-outside pl-5 space-y-3 text-[16px] leading-[26px] font-[300]"
          style={{ fontFamily: "TestSöhne, sans-serif" }}
        >
          {bulletPairs.map((pair, i) => {
            const prefix = pair.prefix.replace(/:+$/, ""); // ensure single colon
            return (
              <li key={i}>
                {prefix && <strong className="font-[300]">{prefix}:</strong>}{" "}
                {pair.content}
              </li>
            );
          })}
        </ul>
      )}

      {/* Fallback if no content */}
      {!fields.featureTitle &&
        !fields.description &&
        bulletPairs.length === 0 && (
          <div className="text-red-500">
            No content found for this item. Check console for data structure.
          </div>
        )}
    </div>
  );
}
