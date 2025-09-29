"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Mobile version of Solution + Trusted.
 * Props shape mirrors the desktop component.
 */
export default function SolutionTrustedMobile({
  solutionsSectionData,
  trustedBrandSectionData,
}) {
  if (!solutionsSectionData) return null;

  /* ========= SOLUTIONS (CMS) ========= */
  const headingRaw = solutionsSectionData?.heading || "";
  const cards =
    (solutionsSectionData?.cards || []).map((c) => ({
      label: c?.fields?.label || "",
      image: c?.fields?.image?.fields?.file?.url
        ? `https:${c.fields.image.fields.file.url}`
        : "",
      url: c?.fields?.url || "",
    })) ?? [];

  // Soft wrap like desktop
  const headingHtml = headingRaw.replace(/(world[’']s)\s+/i, "$1<wbr/> ");

  // Mobile carousel: show 1 full card, next card peeking
  const CARD_W = 296; // square card width/height
  const GAP = 16;     // space between cards
  const PEEK = 40;    // how much of the next card shows
  const VISIBLE = 1;  // one full card visible

  const viewportWidth = CARD_W + GAP + PEEK;

  // Create infinite loop by duplicating cards
  const originalLength = cards.length;
  const loopedCards = [...cards, ...cards, ...cards]; // Triple for smooth infinite loop
  const startIndex = originalLength; // Start in the middle set

  const [index, setIndex] = React.useState(startIndex);
  const [isTransitioning, setIsTransitioning] = React.useState(false);

  const goPrev = () => {
    if (isTransitioning) return; // Prevent rapid clicks
    
    setIndex((i) => {
      const newIndex = i - 1;
      // If we're at the start of the first set, jump to the end of the last set
      if (newIndex < originalLength) {
        setIsTransitioning(true);
        // Instant jump to equivalent position in last set
        setTimeout(() => {
          setIndex(originalLength * 3 - 1);
          // Re-enable transitions after jump
          setTimeout(() => setIsTransitioning(false), 100);
        }, 0); // Instant jump
        return i; // Keep current position during transition
      }
      return newIndex;
    });
  };

  const goNext = () => {
    if (isTransitioning) return; // Prevent rapid clicks
    
    setIndex((i) => {
      const newIndex = i + 1;
      // If we're at the end of the last set, jump to the start of the first set
      if (newIndex >= originalLength * 3) {
        setIsTransitioning(true);
        // Instant jump to equivalent position in first set
        setTimeout(() => {
          setIndex(originalLength);
          // Re-enable transitions after jump
          setTimeout(() => setIsTransitioning(false), 100);
        }, 0); // Instant jump
        return i; // Keep current position during transition
      }
      return newIndex;
    });
  };

  // Infinite scroll effect - check if we need to jump
  React.useEffect(() => {
    if (isTransitioning) return;
    
    // If we're at the very beginning (first set), jump to middle set
    if (index < originalLength) {
      setIsTransitioning(true);
      setTimeout(() => {
        setIndex(originalLength + index);
        setTimeout(() => setIsTransitioning(false), 100);
      }, 0);
    }
    // If we're at the very end (last set), jump to middle set  
    else if (index >= originalLength * 2) {
      setIsTransitioning(true);
      setTimeout(() => {
        setIndex(index - originalLength);
        setTimeout(() => setIsTransitioning(false), 100);
      }, 0);
    }
  }, [index, originalLength, isTransitioning]);

  const offset = -(index * (CARD_W + GAP));

  // drag / swipe / wheel
  const grabbingRef = React.useRef(false);
  const gestureRef = React.useRef({ startX: 0, swiped: false });
  const lastWheelRef = React.useRef(0);

  const getClientX = (e) =>
    "touches" in e ? (e.touches[0]?.clientX ?? 0) : e.clientX ?? 0;

  const onPointerDown = (e) => {
    grabbingRef.current = true;
    gestureRef.current = { startX: getClientX(e), swiped: false };
  };

  const onPointerMove = (e) => {
    if (!grabbingRef.current) return;
    const dx = getClientX(e) - gestureRef.current.startX;
    if (!gestureRef.current.swiped && Math.abs(dx) > 40) {
      if (dx < 0) goNext();
      else goPrev();
      gestureRef.current.swiped = true;
    }
  };

  const endDrag = () => {
    grabbingRef.current = false;
  };

  const onClickCapture = (e) => {
    if (gestureRef.current.swiped) {
      e.preventDefault();
      e.stopPropagation();
      gestureRef.current.swiped = false;
    }
  };

  const onWheel = (e) => {
    const now = Date.now();
    if (now - lastWheelRef.current < 180) return;
    const ax = Math.abs(e.deltaX);
    const ay = Math.abs(e.deltaY);
    if (ax <= ay) return; // vertical dominates: do nothing

    lastWheelRef.current = now;
    e.preventDefault?.();

    if (e.deltaX > 0) goNext();
    else goPrev();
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

  return (
    <>
      {/* ===== Solutions (Mobile) ===== */}
      <section className="w-full py-10 px-5">
        {/* H1 (28/34) with gradient fill, max width 336px */}
        <h2
          className="max-w-[336px] text-[28px] leading-[34px] font-light tracking-[-0.01em] mb-6 text-[#120F3F]"
          style={{ fontFamily: "TestSohne, sans-serif" }}
          dangerouslySetInnerHTML={{ __html: headingHtml }}
        />

        {/* Carousel viewport */}
        <div className="relative" style={{ paddingLeft: "calc(24px + 4rem)", paddingRight: "24px" }}>
          <div
            className="overflow-hidden select-none cursor-grab active:cursor-grabbing"
            style={{
              width: `${viewportWidth}px`,
              touchAction: "pan-y", // allow vertical page scroll; keep horizontal for swipe
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
            onTouchStart={onPointerDown}
            onTouchMove={onPointerMove}
            onTouchEnd={endDrag}
            onWheel={onWheel}
            onClickCapture={onClickCapture}
          >
            <motion.ul
              className="flex"
              style={{ gap: GAP }}
              animate={{ x: offset }}
              transition={{ 
                type: "tween", 
                duration: isTransitioning ? 0 : 0.35, 
                ease: "easeOut" 
              }}
              drag="x"
              dragElastic={0.06}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                if (info.offset.x < -40) goNext();
                else if (info.offset.x > 40) goPrev();
              }}
            >
              {loopedCards.map((card, i) => (
                <li
                  key={`${card.label}-${i}`}
                  className="relative shrink-0 rounded-[24px] overflow-hidden bg-black/5"
                  style={{
                    width: CARD_W,
                    height: CARD_W,
                    fontFamily: "TestSohne, sans-serif",
                  }}
                >
                  {card.image ? (
                    <Image
                      src={card.image}
                      alt={card.label || `industry-${i}`}
                      fill
                      sizes={`${CARD_W}px`}
                      className="object-cover"
                      draggable={false}
                      onDragStart={(e) => e.preventDefault()}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gray-100" />
                  )}

                  {/* bottom-right label */}
                  <div className="absolute bottom-4 right-4">
                    <span className="text-white text-[18px] leading-[24px] font-normal">
                      {card.label}
                    </span>
                  </div>

                  {/* full-card link if provided */}
                  {card.url ? (
                    <a
                      href={card.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0"
                      aria-label={card.label || `Open ${i + 1}`}
                    />
                  ) : null}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* arrows under the viewport */}
          <div className="mt-4 flex items-center gap-4 pl-1">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous"
              className="w-10 h-10 grid place-items-center text-[#141414] hover:opacity-80"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" className="rotate-90">
                <g clipPath="url(#clipL)">
                  <path
                    d="M24.163 11.5108L12.1738 23.5L0.183594 11.5108L1.41414 10.2802L11.3732 20.2393V0H12.9744V20.2393L22.9335 10.2802L24.163 11.5108Z"
                    fill="currentColor"
                  />
                </g>
                <defs>
                  <clipPath id="clipL">
                    <rect width="24" height="24" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next"
              className="w-10 h-10 grid place-items-center text-[#141414] hover:opacity-80"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" className="-rotate-90">
                <g clipPath="url(#clipR)">
                  <path
                    d="M24.163 11.5108L12.1738 23.5L0.183594 11.5108L1.41414 10.2802L11.3732 20.2393V0H12.9744V20.2393L22.9335 10.2802L24.163 11.5108Z"
                    fill="currentColor"
                  />
                </g>
                <defs>
                  <clipPath id="clipR">
                    <rect width="24" height="24" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ===== Trusted (Mobile) ===== */}
      <section className="w-full py-10 px-5">
        {/* H1 (28/34) with gradient, max 336px */}
        {trustedHeading ? (
          <h2
            className="max-w-[336px] text-[28px] leading-[34px] font-light tracking-[-0.01em] mb-12 text-[#120F3F]"
            style={{ fontFamily: "TestSohne, sans-serif" }}
          >
            {trustedHeading}
          </h2>
        ) : null}

        {logos.length > 0 && (
          // Extra gap from heading to carousel
          <div className="relative mt-12 overflow-x-hidden">
            {/* gradient edges */}
            <div
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 z-10"
              style={{
                background:
                  "linear-gradient(to right, rgba(255,255,255,1), rgba(255,255,255,0))",
              }}
            />
            <div
              className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 z-10"
              style={{
                background:
                  "linear-gradient(to left, rgba(255,255,255,1), rgba(255,255,255,0))",
              }}
            />

            <div className="overflow-hidden w-full">
              <div className="marquee flex items-center gap-10 hover:paused">
                {loopLogos.map((logo, i) => (
                  <a
                    key={`${logo.src}-${i}`}
                    href={logo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group opacity-90 hover:opacity-100 transition"
                    aria-label={logo.alt || "Brand"}
                  >
                    {logo.src ? (
                      <Image
                        // Smaller logos
                        src={logo.src}
                        alt={logo.alt || "Brand"}
                        width={110}
                        height={38}
                        className="logo-img h-10 w-auto object-contain"
                      />
                    ) : (
                      <div className="h-10 w-[110px] bg-gray-100" />
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      <style jsx>{`
        /* infinite scroll for logos */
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
          animation: marqueeX 28s linear infinite;
        }
        .marquee:hover {
          animation-play-state: paused;
        }

        /* Default logos to B/W; reveal color on hover/focus */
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
