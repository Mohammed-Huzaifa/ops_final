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
    partnerLogo,
    partners: partnersRaw,
  } = awsData; // same field names as desktop

  const boxUrl  = partnerBox?.fields?.file?.url || null;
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

  const items = (partnerCtas || []).map((cta, i) => ({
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
          className="text-[32px] leading-[42px] font-light font-soehne  w-full"
          style={{ fontFamily: "Test Söhne Breit, sans-serif" }}
        >
          {renderField(heading)}
        </h2>
        <div
          className="text-[20px] leading-[28px] font-light text-white/90 w-full"
          style={{ fontFamily: "Test Söhne, sans-serif" }}
        >
          {renderField(subheading)}
        </div>
      </div>

      {/* BADGE CAROUSEL (slides) */}
      {items.length > 0 && (
        <div className="relative mt-8">
          {/* viewport has the responsive square width */}
          <div
            className="mx-auto w-[64vw] min-w-[180px] max-w-[260px] overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {/* track */}
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${idx * 100}%)` }}
            >
              {items.map((it, i) => (
                <div key={i} className="w-full shrink-0 flex justify-center">
                  {/* slide content: responsive square */}
                  <div className="relative aspect-square w-full">
                    {/* polygon badge */}
                    {boxUrl && (
                      <Image
                        src={`https:${boxUrl}`}
                        alt="Partner badge"
                        fill
                        className="object-contain"
                        priority={i === idx}
                      />
                    )}

                    {/* centered AWS logo (scales via % padding) */}
                    {logoUrl && (
                      <Image
                        src={`https:${logoUrl}`}
                        alt="AWS Logo"
                        fill
                        className="object-contain p-[22%]"
                        priority={i === idx}
                      />
                    )}

                    {/* BELOW-LOGO TEXT BLOCK */}
                    <div className="absolute inset-0 flex flex-col items-center justify-end pb-[12%] px-[6%] pointer-events-none">
                      {/* Partner label (just under logo) */}
                      {it.label ? (
                        <span
                          className="
                            text-black text-center
                            [font-size:clamp(9px,2.8vw,50px)]
                            leading-[1.2]
                          "
                          style={{ fontFamily: "Test Söhne, sans-serif" }}
                        >
                          {it.label}
                        </span>
                      ) : null}

                      {/* competency / caption */}
                      {it.ctaText ? (
                        <span
                          className="
                            mt-[4px]
                            text-black text-center
                            [font-size:clamp(9px,2.6vw,11px)]
                            leading-[1.25]
                          "
                          style={{ fontFamily: "Test Söhne, sans-serif" }}
                        >
                          {it.ctaText}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* arrows — same SVG, rotated for left */}
          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous"
                onClick={() => go(-1)}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur flex items-center justify-center"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 rotate-180" fill="currentColor">
                  {/* chevron-right path, reused */}
                  <path d="M9.29 6.71a1 1 0 0 1 1.42-1.42l6 6a1 1 0 0 1 0 1.42l-6 6a1 1 0 1 1-1.42-1.42L13.59 12 9.29 7.71z" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={() => go(+1)}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur flex items-center justify-center"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M9.29 6.71a1 1 0 0 1 1.42-1.42l6 6a1 1 0 0 1 0 1.42l-6 6a1 1 0 1 1-1.42-1.42L13.59 12 9.29 7.71z" />
                </svg>
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
}
