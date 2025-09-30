// components/HomeShared/SolutionTrusted.jsx
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import DOMPurify from "isomorphic-dompurify";

export default function SolutionTrusted({
  solutionsSectionData,
  trustedBrandSectionData,
}) {
  if (!solutionsSectionData) return null;

  /* ========= SOLUTIONS (CMS) ========= */
  const headingRaw = solutionsSectionData?.heading || "";
  const originalCards =
    (solutionsSectionData?.cards || []).map((c) => ({
      label: c?.fields?.label || "",
      image: c?.fields?.image?.fields?.file?.url
        ? `https:${c.fields.image.fields.file.url}`
        : "",
      // NEW: Contentful "link" field, fallback to legacy "url"
      url: (c?.fields?.link || c?.fields?.url || "").trim(),
    })) ?? [];

  // Create a large repeating strip to allow seamless wrap without visible jumps
  const REPS = 9; // wider buffer so normalization is rarer and imperceptible
  const cards = Array.from({ length: REPS })
    .flatMap(() => originalCards);

  const headingHtml = headingRaw.replace(
    /(world[Ã¢â‚¬â„¢']s)\s+/i,
    "$1<wbr/> "
  );

  const CARD_W = 300;
  const GAP = 22;
  const VISIBLE = 3;

  const [isTransitioning, setIsTransitioning] = React.useState(false);
  const originalLength = originalCards.length;
  const STEP = CARD_W + GAP;
  const totalOriginalWidth = originalLength * STEP;
  const MIDDLE_STRIP_START = totalOriginalWidth * Math.floor(REPS / 2);
  // Directly animate the absolute offset; we keep it continuous
  const [offsetPx, setOffsetPx] = React.useState(-MIDDLE_STRIP_START);
  const [instant, setInstant] = React.useState(false);
  // No normalization state needed with modulo-based offset
  
  const goPrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setOffsetPx((p) => p + STEP); // moving right visually increases x, but our offset is negative so add
    setTimeout(() => setIsTransitioning(false), 350);
  };
  
  const goNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setOffsetPx((p) => p - STEP);
    setTimeout(() => setIsTransitioning(false), 350);
  };
  
  // After each move completes, if we've drifted too far, recenter by a strip width without animation
  React.useEffect(() => {
    if (isTransitioning) return;
    const leftEdge = -totalOriginalWidth * (REPS - 3) - MIDDLE_STRIP_START; // plenty of buffer
    const rightEdge = -MIDDLE_STRIP_START + totalOriginalWidth * (REPS - 3);
    if (offsetPx < leftEdge || offsetPx > rightEdge) {
      setInstant(true);
      setOffsetPx((p) => {
        // Preserve exact phase relative to a single strip
        const phase = ((p + MIDDLE_STRIP_START) % totalOriginalWidth + totalOriginalWidth) % totalOriginalWidth;
        return -MIDDLE_STRIP_START - phase;
      });
      // turn transition back on next frame
      requestAnimationFrame(() => setInstant(false));
    }
  }, [offsetPx, isTransitioning, totalOriginalWidth, MIDDLE_STRIP_START]);

  // gesture helpers (drag + click-cancel on swipe)
  const gestureRef = React.useRef({ startX: 0, swiped: false });
  const lastWheelRef = React.useRef(0);

  const getClientX = (e) =>
    "touches" in e ? e.touches[0]?.clientX ?? 0 : e.clientX ?? 0;

  const onPointerDown = (e) => {
    gestureRef.current = { startX: getClientX(e), swiped: false };
  };
  const onPointerMove = (e) => {
    const dx = getClientX(e) - gestureRef.current.startX;
    if (!gestureRef.current.swiped && Math.abs(dx) > 40 && !isTransitioning) {
      if (dx < 0) goNext();
      else goPrev();
      gestureRef.current.swiped = true;
    }
  };
  const onClickCapture = (e) => {
    if (gestureRef.current.swiped) {
      e.preventDefault(); // cancel link if it was a swipe
      e.stopPropagation();
      gestureRef.current.swiped = false;
    }
  };

  // Only act on horizontal wheel; let vertical scroll pass through
  const onWheel = (e) => {
    const now = Date.now();
    if (now - lastWheelRef.current < 180) return;
    const ax = Math.abs(e.deltaX);
    const ay = Math.abs(e.deltaY);
    if (ax <= ay) return; // vertical dominates: do nothing

    lastWheelRef.current = now;
    e.preventDefault?.();

    if (!isTransitioning) {
      if (e.deltaX > 0) goNext();
      else goPrev();
    }
  };

  /* ========= TRUSTED BRANDS (CMS) ========= */
  const trustedHeading = trustedBrandSectionData?.heading || "";
  const logos =
    (trustedBrandSectionData?.logos || []).map((e) => ({
      src: e?.fields?.logo?.fields?.file?.url
        ? `https:${e.fields.logo.fields.file.url}`
        : "",
      href: e?.fields?.ctaLink || "#",
      alt: e?.fields?.internalTitle || "Brand",
    })) ?? [];
  const loopLogos = [...logos, ...logos];

  React.useEffect(() => {
    const originalOverflow = document.body.style.overflowX;
    document.body.style.overflowX = "hidden";
    return () => {
      document.body.style.overflowX = originalOverflow;
    };
  }, []);

  return (
    <>
      {/* ===== Solutions ===== */}
      <div className="w-full min-h-[650px] relative">
        <h2
          className="text-[36px] leading-[135%] font-light tracking-[-0.01em] max-w-[980px] mb-10 text-[#120F3F]"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(headingHtml) }}
          style={{ fontFamily: "TestSohne, sans-serif" }}
        />

        {/* Carousel (single visible row: hover + drag + click all work) */}
        <div
          className="relative overflow-visible"
          style={{ 
            paddingTop: "60px", 
            paddingBottom: "60px",
            paddingLeft: "calc(50vw - 50% + 12rem)",
            paddingRight: "calc(50vw - 50% + 40px)"
          }}
        >
          <div
            className="w-[100vw] relative select-none overflow-visible"
            style={{ marginLeft: "calc(-50vw + 50%)" }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onClickCapture={onClickCapture}
            onWheel={onWheel}
          >
            <motion.div
              className="flex"
              style={{ gap: GAP }}
              animate={{ x: offsetPx }}
              transition={{ type: "tween", duration: instant ? 0 : 0.35, ease: "easeOut" }}
              drag="x"
              dragElastic={0.06}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                if (info.offset.x < -40) goNext();
                else if (info.offset.x > 40) goPrev();
              }}
            >
              {cards.map((card, i) => (
                <div
                  key={`${card.label}-${i}`}
                  className="group relative shrink-0 overflow-visible bg-black/5 transform-gpu will-change-transform transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] rounded-[24px] hover:scale-105 hover:z-50 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)]"
                  style={{
                    width: CARD_W,
                    height: CARD_W,
                    fontFamily: "TestSohne, sans-serif",
                  }}
                >
                  <div className="absolute inset-0 rounded-[24px] overflow-hidden">
                    {card.image ? (
                      <Image
                        src={card.image}
                        alt={card.label || `industry-${i}`}
                        fill
                        sizes={`${CARD_W}px`}
                        className="object-cover transition-none"
                        draggable={false}
                        onDragStart={(e) => e.preventDefault()}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gray-100" />
                    )}
                  </div>

                  <div className="absolute bottom-4 right-4 z-10">
                    <span className="text-white text-[16px] leading-[30px] font-[200] drop-shadow-lg">
                      {card.label}
                    </span>
                  </div>

                  {/* Clickable overlay with new Link field */}
                  {card.url ? (
                    <a
                      href={card.url}
                      target={
                        /^https?:\/\//i.test(card.url) ? "_blank" : undefined
                      }
                      rel={
                        /^https?:\/\//i.test(card.url)
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="absolute inset-0 z-20"
                      aria-label={card.label || `Open ${i + 1}`}
                    />
                  ) : null}
                </div>
              ))}
            </motion.div>
          </div>

          {/* arrows (unchanged) */}
          <div
            className="mt-6 pl-4 flex items-center gap-3 absolute bottom-[0.5rem] left-0"
            style={{ marginTop: "36px" }}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous"
              className="w-10 h-10 grid place-items-center text-[#141414] hover:opacity-80"
            >
              <Image
                src="/assets/images/carousel-left.svg"
                alt="Previous"
                width={24}
                height={24}
                className="w-6 h-6"
              />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next"
              className="w-10 h-10 grid place-items-center text-[#141414] hover:opacity-80"
            >
              <Image
                src="/assets/images/carousel-right.svg"
                alt="Next"
                width={24}
                height={24}
                className="w-6 h-6"
              />
            </button>
          </div>
        </div>
      </div>

      {/* ===== Trusted Brands ===== */}
      <div className="w-full mt-8 min-h-[300px]">
        {trustedHeading ? (
          <h2
            className="text-[36px] leading-[135%] pb-20 font-light tracking-[-0.01em] text-center text-[#120F3F]"
            style={{ fontFamily: "TestSohne, sans-serif" }}
          >
            {trustedHeading}
          </h2>
        ) : null}

        {logos.length > 0 && (
          <div className="relative mt-10 overflow-x-hidden">
            <div
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10"
              style={{
                background:
                  "linear-gradient(to right, rgba(255,255,255,1), rgba(255,255,255,0))",
              }}
            />
            <div
              className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10"
              style={{
                background:
                  "linear-gradient(to left, rgba(255,255,255,1), rgba(255,255,255,0))",
              }}
            />
            <div className="overflow-hidden w-full">
              <div className="marquee flex items-center gap-20 hover:paused">
                {loopLogos.map((logo, i) => (
                  <a
                    key={`${logo.src}-${i}`}
                    href={logo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group opacity-90 hover:opacity-100 transition"
                  >
                    {logo.src ? (
                      <Image
                        src={logo.src}
                        alt={logo.alt || "Brand"}
                        width={180}
                        height={56}
                        className="logo-img h-14 w-auto object-contain"
                      />
                    ) : (
                      <div className="h-14 w-[180px] bg-gray-100" />
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes marqueeX {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .marquee {
          width: max-content;
          animation: marqueeX 30s linear infinite;
        }
        .marquee:hover {
          animation-play-state: paused;
        }
        .marquee :global(.logo-img) {
          filter: grayscale(1) saturate(0);
          transition: filter 200ms ease;
        }
        .marquee .group:hover :global(.logo-img),
        .marquee .group:focus-visible :global(.logo-img) {
          filter: none;
        }
      `}</style>
    </>
  );
}
