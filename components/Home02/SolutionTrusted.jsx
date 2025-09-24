// components/HomeShared/SolutionTrusted.jsx
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import DOMPurify from "isomorphic-dompurify";

export default function SolutionTrusted({ solutionsSectionData, trustedBrandSectionData }) {
  if (!solutionsSectionData) return null;

  // -- helper to create a safe kebab-case slug from label
  const slugify = (s) =>
    (s || "")
      .toString()
      .trim()
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  /* ========= SOLUTIONS (CMS) ========= */
  const headingRaw = solutionsSectionData?.heading || "";
  const cards =
    (solutionsSectionData?.cards || []).map((c) => {
      const label = c?.fields?.label || "";
      const image = c?.fields?.image?.fields?.file?.url ? `https:${c.fields.image.fields.file.url}` : "";

      // Prefer explicit mapping fields if present on the card:
      // industryTagId > tagId > slug > kebab(label)
      const tagId =
        (c?.fields?.industryTagId ||
          c?.fields?.tagId ||
          c?.fields?.slug ||
          slugify(label)) || "";

      // NEW: resolve final href
      const raw = (c?.fields?.link || c?.fields?.url || "").trim();
      let href = "";
      let target;
      let rel;

      if (raw) {
        const isExternal = /^https?:\/\//i.test(raw);
        if (isExternal) {
          href = raw;
          target = "_blank";
          rel = "noopener noreferrer";
        } else {
          // If author provided an internal path, respect it.
          // If it's not already under /industries, still allow arbitrary internal paths.
          href = raw.startsWith("/") ? raw : `/${raw}`;
        }
      } else {
        // Fallback: point to Industries page by tag
        href = `/industries/${encodeURIComponent(tagId)}`;
      }

      return { label, image, href, target, rel };
    }) ?? [];

  const headingHtml = headingRaw.replace(/(world[Ã¢â‚¬â„¢']s)\s+/i, "$1<wbr/> ");

  const CARD_W = 424;
  const GAP = 22;
  const VISIBLE = 3;

  const [index, setIndex] = React.useState(0);
  const maxIndex = Math.max(0, cards.length - VISIBLE);
  const clamp = (v) => Math.min(Math.max(v, 0), maxIndex);
  const goPrev = () => setIndex((i) => clamp(i - 1));
  const goNext = () => setIndex((i) => clamp(i + 1));
  const offset = -(index * (CARD_W + GAP));

  // gesture helpers (drag + click-cancel on swipe)
  const gestureRef = React.useRef({ startX: 0, swiped: false });
  const lastWheelRef = React.useRef(0);

  const getClientX = (e) =>
    "touches" in e ? (e.touches[0]?.clientX ?? 0) : e.clientX ?? 0;

  const onPointerDown = (e) => {
    gestureRef.current = { startX: getClientX(e), swiped: false };
  };
  const onPointerMove = (e) => {
    const dx = getClientX(e) - gestureRef.current.startX;
    if (!gestureRef.current.swiped && Math.abs(dx) > 40) {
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

    if (e.deltaX > 0) goNext();
    else goPrev();
  };

  /* ========= TRUSTED BRANDS (CMS) ========= */
  const trustedHeading = trustedBrandSectionData?.heading || "";
  const logos =
    (trustedBrandSectionData?.logos || []).map((e) => ({
      src: e?.fields?.logo?.fields?.file?.url ? `https:${e.fields.logo.fields.file.url}` : "",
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
      <div className="w-full min-h-[1000px] pr-0 py-14 relative">
        <h2
          className="text-[60px] leading-[68px] font-light tracking-[-0.01em] max-w-[980px] mb-10 bg-[linear-gradient(270deg,#59B3E4_0%,#120F3F_100%)] bg-clip-text text-transparent"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(headingHtml) }}
          style={{ fontFamily: "TestSohne, sans-serif" }}
        />

        {/* Carousel (single visible row: hover + drag + click all work) */}
        <div className="relative" style={{ paddingTop: "60px", paddingBottom: "60px" }}>
          <div
            className="w-[100vw] relative select-none"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onClickCapture={onClickCapture}
            onWheel={onWheel}
          >
            <motion.div
              className="flex"
              style={{ gap: GAP }}
              animate={{ x: offset }}
              transition={{ type: "tween", duration: 0.35, ease: "easeOut" }}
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
                  style={{ width: CARD_W, height: CARD_W, fontFamily: "TestSohne, sans-serif" }}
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

                  <div className="absolute bottom-4 right-5 z-10">
                    <span className="text-white text-[24px] leading-[30px] font-normal drop-shadow-lg">
                      {card.label}
                    </span>
                  </div>

                  {/* Clickable overlay (resolves to industries/<tag> when no link/url provided) */}
                  <a
                    href={card.href}
                    target={card.target}
                    rel={card.rel}
                    className="absolute inset-0 z-20"
                    aria-label={card.label || `Open ${i + 1}`}
                  />
                </div>
              ))}
            </motion.div>
          </div>

          {/* arrows (unchanged) */}
          <div className="mt-6 pl-4 flex items-center gap-3" style={{ marginTop: "36px" }}>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous"
              disabled={index === 0}
              className="w-10 h-10 grid place-items-center text-[#141414] hover:opacity-80 disabled:opacity-40"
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
              disabled={index === maxIndex}
              className="w-10 h-10 grid place-items-center text-[#141414] hover:opacity-80 disabled:opacity-40"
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
      </div>

      {/* ===== Trusted Brands ===== */}
      <div className="w-full py-12 px-6 mt-8 min-h-[400px] md:px-12">
        {trustedHeading ? (
          <h2
            className="text-[60px] leading-[68px] pb-20 font-light tracking-[-0.01em] text-center bg-[linear-gradient(270deg,#59B3E4_0%,#120F3F_100%)] bg-clip-text text-transparent"
            style={{ fontFamily: "TestSohne, sans-serif" }}
          >
            {trustedHeading}
          </h2>
        ) : null}

        {logos.length > 0 && (
          <div className="relative mt-10 overflow-x-hidden">
            <div
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10"
              style={{ background: "linear-gradient(to right, rgba(255,255,255,1), rgba(255,255,255,0))" }}
            />
            <div
              className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10"
              style={{ background: "linear-gradient(to left, rgba(255,255,255,1), rgba(255,255,255,0))" }}
            />
            <div className="overflow-hidden w-full max-w-screen">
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
        @keyframes marqueeX { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee { width: max-content; animation: marqueeX 30s linear infinite; }
        .marquee:hover { animation-play-state: paused; }
        .marquee :global(.logo-img) { filter: grayscale(1) saturate(0); transition: filter 200ms ease; }
        .marquee .group:hover :global(.logo-img),
        .marquee .group:focus-visible :global(.logo-img) { filter: none; }
      `}</style>
    </>
  );
}
