"use client";

import Image from "next/image";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { useMemo, useRef, useState } from "react";

export default function AWSMobile({ awsData }) {
  if (!awsData) return null;

  const {
    heading,
    subheading,
    partnerCtas,
    partnerBox,
    partnersCardText,
    partnerLogo,
    partners: partnersRaw,
  } = awsData; // same field names as desktop

  const boxUrl = partnerBox?.fields?.file?.url || null;
  const logoUrl = partnerLogo?.fields?.file?.url || null;

  // normalize partners to array
  const partners = useMemo(() => {
    if (Array.isArray(partnersRaw)) return partnersRaw;
    if (typeof partnersRaw === "string") {
      return partnersRaw
        .split(",")
        .map((s) => s.replace(/^["']|["']$/g, "").trim())
        .filter(Boolean);
    }
    return [];
  }, [partnersRaw]);

  const items = (partnersCardText || []).map((cta, i) => ({
    label: partners[i] || "PARTNER",
    ctaText: cta || "",
  }));

  const [idx, setIdx] = useState(0);
  const go = (dir) => {
    if (!items.length) return;
    setIdx((p) => (p + dir + items.length) % items.length);
  };

  // swipe
  const touchStartX = useRef(0);
  const onTouchStart = (e) => (touchStartX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? +1 : -1);
  };

  const renderField = (field) => {
    if (!field) return null;
    if (typeof field === "string") return field;
    if (typeof field === "object" && field.nodeType) {
      return documentToReactComponents(field);
    }
    return null;
  };

  return (
    <section className="relative w-full text-white px-6 py-10">
      {/* copy blocks */}
      <div className="mx-auto max-w-[340px] flex flex-col items-start gap-[20px]">
        <h2
          className="text-[32px] leading-[42px] font-light  w-full"
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {renderField(heading)}
        </h2>
        <div
          className="text-[16px] leading-[28px] text-white/90 w-full font-[500]"
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {renderField(subheading)}
        </div>
      </div>

      {/* BADGE CAROUSEL — EDGE TO EDGE */}
      {Array.isArray(partnersCardText) && partnersCardText.length > 0 && (
        <div className="relative mt-8 w-screen -mx-6 overflow-x-hidden">
          {/* fixed-height viewport so absolute track won’t overflow layout */}
          <div
            className="relative w-full h-[245px]"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {/* absolute track (prevents page width overflow) */}
            <div
              className="aws-mobile-badges-marquee absolute left-0 top-0 flex items-center gap-6 sm:gap-8 xl:gap-[76.59px]"
              onTouchStart={(e) => {
                e.currentTarget.style.animationPlayState = "paused";
              }}
              onTouchEnd={(e) => {
                e.currentTarget.style.animationPlayState = "running";
              }}
            >
              {[...Array(1)]
                .flatMap(() => partnersCardText)
                .map((cta, i) => {
                  const baseLen = partnersCardText.length;
                  const j = i % baseLen;
                  return (
                    <div
                      key={`m-cta-${i}`}
                      className="flex flex-col items-center justify-start text-center shrink-0"
                    >
                      {/* >>> EXACT TILE FROM AWS.jsx <<< */}
                      <div className="relative w-[120px] h-[120px] sm:w-[135px] sm:h-[135px] xl:w-[145px] xl:h-[145px]">
                        {/* Box frame */}
                        {boxUrl && (
                          <Image
                            src={`https:${boxUrl}`}
                            alt="Partner Box"
                            fill
                            className="object-contain pointer-events-none select-none"
                            priority={i < 2}
                          />
                        )}

                        {/* Center logo */}
                        {logoUrl && (
                          <Image
                            src={`https:${logoUrl}`}
                            alt="AWS Logo"
                            fill
                            className="object-contain p-8 sm:p-10 xl:p-12 -translate-y-7 sm:-translate-y-7 xl:-translate-y-8 -translate-x-2 sm:-translate-x-3 xl:-translate-x-4 transform pointer-events-none select-none"
                            priority={i < 2}
                          />
                        )}

                        {/* Partner label (same placement as desktop) */}
                        {Array.isArray(partners) && (
                          <div className="absolute inset-x-0 bottom-[44px] flex justify-center px-2">
                            <span
                              className="text-black text-[12px] font-bold tracking-[0.25rem] leading-[15px] text-center max-w-[145px]"
                              style={{ fontFamily: "TestSohne, sans-serif" }}
                            >
                              {partners[0]}
                            </span>
                          </div>
                        )}

                        {/* CTA caption (same placement as desktop) */}
                        {partnersCardText && (
                          <div className="absolute inset-x-0 bottom-[4px] flex justify-end px-4 pl-8">
                            <span
                              className="text-black text-[10px] sm:text-[11px] xl:text-[12px] leading-[10px] text-right max-w-[145px] -translate-y-2 xl:-translate-y-3"
                              style={{ fontFamily: "TestSohne, sans-serif" }}
                            >
                              {partnersCardText[i]}
                            </span>
                          </div>
                        )}
                      </div>
                      {/* <<< END exact tile >>> */}
                    </div>
                  );
                })}
            </div>

            {/* ===== Corner gradients (soft radial fades, no pointer events) ===== */}
            <div
              className="pointer-events-none absolute left-0 top-0 w-[60px] h-[60px] z-[5]"
              style={{
                background:
                  "radial-gradient(100% 100% at 0% 0%, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.55) 45%, rgba(10,10,10,0) 75%)",
              }}
            />
            <div
              className="pointer-events-none absolute right-0 top-0 w-[60px] h-[60px] z-[5]"
              style={{
                background:
                  "radial-gradient(100% 100% at 100% 0%, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.55) 45%, rgba(10,10,10,0) 75%)",
              }}
            />
            <div
              className="pointer-events-none absolute left-0 bottom-0 w-[60px] h-[60px] z-[5]"
              style={{
                background:
                  "radial-gradient(100% 100% at 0% 100%, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.55) 45%, rgba(10,10,10,0) 75%)",
              }}
            />
            <div
              className="pointer-events-none absolute right-0 bottom-0 w-[60px] h-[60px] z-[5]"
              style={{
                background:
                  "radial-gradient(100% 100% at 100% 100%, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.55) 45%, rgba(10,10,10,0) 75%)",
              }}
            />
          </div>

          {/* scoped styles (no multiline strings) */}
          <style jsx>{`
            @keyframes awsMobileMarqueeX {
              from {
                transform: translateX(0);
              }
              to {
                transform: translateX(-50%);
              }
            }
            .aws-mobile-badges-marquee {
              will-change: transform;
              animation: awsMobileMarqueeX 28s linear infinite;
            }
            .aws-mobile-badges-marquee:hover {
              animation-play-state: paused;
            }
          `}</style>
        </div>
      )}
    </section>
  );
}
