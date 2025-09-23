"use client";

import { useEffect, useState } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function Accelerator({ data }) {
  if (!data) return null;

  const { heading, subheading } = data;
  const items = (data.items || []).map((it) => it?.fields || {});

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(null);
  const FADE_MS = 1000;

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
    <section className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-12 md:px-16 py-20 text-white" style={{
      fontFamily: "TestSohne, sans-serif",
    }}>
      {/* 50/50 layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* LEFT: Heading + Subheading + Menu */}
        <div className="flex flex-col">
          <div className="mb-10">
            <h3 className="text-[24px] leading-[30px] font-normal" style={{ fontFamily: "TestSohne, sans-serif" }}>
              {typeof heading === "string" ? heading : documentToReactComponents(heading)}
            </h3>
            <h2 className="mt-2 text-[40px] leading-[56px] font-light" style={{ fontFamily: "TestSohne, sans-serif" }}>
              {/* {typeof subheading === "string" ? subheading : documentToReactComponents(subheading)} */}
            </h2>
          </div>

          {/* Pills — reverted to plain hover/active style */}
          <div className="flex flex-col gap-6">
            {items.map((item, i) => (
              <button
                key={i}
                onMouseEnter={() => onHover(i)}
                onFocus={() => onHover(i)}
                aria-current={i === currentIndex}
                className={`inline-flex max-w-max rounded-full transition-transform duration-200 hover:scale-[1.03] ${
                  i === currentIndex
                    ? "border border-white bg-black/50"
                    : "border border-transparent hover:border-white hover:bg-black/10"
                } cursor-default`}
                style={{ fontFamily: "TestSohne, sans-serif" }}
              >
                <span className="inline-flex h-[56px] items-center rounded-full px-6 md:px-7 text-[24px] leading-[30px] font-[400] whitespace-nowrap">
                  {item.menuLabel}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: Card with gradient border wrapper */}
        <div className="min-w-0">
          <div className="relative rounded-[24px] bg-black/50 overflow-hidden min-h-[560px] md:min-h-[640px] lg:min-h-[720px] ring-1 ring-white ring-inset">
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
    <div className="relative transition-opacity" style={{ opacity: op, transitionDuration: `${duration}ms` }}>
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
    <div className="absolute inset-0 z-10 transition-opacity pointer-events-none" style={{ opacity: op, transitionDuration: `${duration}ms` }}>
      {children}
    </div>
  );
}

/* Card content */
function CardInner({ item }) {
  // Normalize lists (accept array or comma-separated string)
  const toList = (v) =>
    Array.isArray(v)
      ? v
      : typeof v === "string"
      ? v
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

  const subs = toList(item.bulletsSub);     // NEW: short prefixes (e.g., "Fast-track your market presence:")
  const bodies = toList(item.bullets).slice(0, 3); // keep your existing cap at 3 items

  // Pair by index; prefer the longer of the two so we don't miss items
  const max = Math.max(subs.length, bodies.length);

  return (
    <div className="px-8 md:px-10 lg:px-12 py-8 md:py-10 lg:py-12">
      {item.featureTitle && (
        <h3
          className="text-[24px] leading-[30px] font-normal mb-4"
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {item.featureTitle}
        </h3>
      )}

      {item.description && (
        <div
          className="text-[20px] leading-[34px] mb-6"
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {typeof item.description === "string"
            ? item.description
            : documentToReactComponents(item.description)}
        </div>
      )}

      {item.bulletLabel && (
        <h4
          className="text-[18px] leading-[26px] font-bold mb-3"
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {item.bulletLabel}
        </h4>
      )}

      {max > 0 && (
        <ul
          className="list-disc list-outside pl-5 space-y-3 text-[18px] leading-[26px]"
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {Array.from({ length: max }).map((_, i) => {
            const sub = (subs[i] || "").replace(/:+$/, ""); // ensure single colon
            const body = bodies[i] || "";
            return (
              <li key={i}>
                {sub && <strong className="font-bold">{sub}:</strong>}{" "}
                {body}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

