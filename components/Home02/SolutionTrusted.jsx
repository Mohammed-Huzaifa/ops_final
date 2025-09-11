"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import DOMPurify from "isomorphic-dompurify";

export default function SolutionTrusted({ solutionsSectionData, trustedBrandSectionData }) {
  if (!solutionsSectionData) return null;

  /* ========= SOLUTIONS (CMS) ========= */
  const headingRaw = solutionsSectionData?.heading || "";
  const cards =
    (solutionsSectionData?.cards || []).map((c) => ({
      label: c?.fields?.label || "",
      image: c?.fields?.image?.fields?.file?.url ? `https:${c.fields.image.fields.file.url}` : "",
      url: c?.fields?.url || "",
    })) ?? [];

  const headingHtml = headingRaw.replace(/(world[â€™']s)\s+/i, "$1<wbr/> ");

  const CARD_W = 424;
  const GAP = 22;
  const PEEK = 300;
  const VISIBLE = 3;

  // NEW: small invisible left padding so the first card can pop out freely
  // const LEFT_PAD = 0.05; // tweak if you want a touch more/less room

  // clamp viewport width
  const TOTAL_WIDTH = cards.length * CARD_W + Math.max(0, cards.length - 1) * GAP;
  const DESIRED_WIDTH = CARD_W * VISIBLE + GAP * 2 + PEEK;
  const viewportWidth = Math.min(TOTAL_WIDTH || DESIRED_WIDTH, DESIRED_WIDTH);

  const [index, setIndex] = React.useState(0);
  const maxIndex = Math.max(0, cards.length - VISIBLE);
  const clamp = (v) => Math.min(Math.max(v, 0), maxIndex);
  const goPrev = () => setIndex((i) => clamp(i - 1));
  const goNext = () => setIndex((i) => clamp(i + 1));
  const offset = -(index * (CARD_W + GAP));

  // drag + wheel support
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
    if (now - lastWheelRef.current < 250) return;
    lastWheelRef.current = now;

    const magX = Math.abs(e.deltaX);
    const magY = Math.abs(e.deltaY);
    const forward = magX >= magY ? e.deltaX > 0 : e.deltaY > 0;
    if (forward) goNext();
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

  return (
    <>
      {/* ===== Solutions ===== */}
      <div className="w-full min-h-[1000px] pl-6 md:pl-12 lg:pl-[14rem] pr-0 py-14 relative">
        <h2
          className="text-[60px] leading-[68px] font-light tracking-[-0.01em] max-w-[980px] mb-10 pl-6 bg-[linear-gradient(270deg,#59B3E4_0%,#120F3F_100%)] bg-clip-text text-transparent"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(headingHtml) }}
          style={{ fontFamily: "TestSohne, sans-serif" }}
        />

        {/* Vertical breathing room so pop-out never clips top/bottom */}
        <div className="relative" style={{ paddingTop: "60px", paddingBottom: "60px" }}>
          {/* Hidden scrolling container (width driver) */}
          <div
            className="overflow-hidden w-full select-none cursor-grab active:cursor-grabbing relative"
            style={{ maxWidth: `${viewportWidth}px` }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            onTouchStart={onPointerDown}
            onTouchMove={onPointerMove}
            onTouchEnd={endDrag}
            onWheel={onWheel}
            onClickCapture={onClickCapture}
          >
            <motion.div
              className="flex"
              style={{ gap: GAP }}
              animate={{ x: offset }}
              transition={{ type: "tween", duration: 0.35, ease: "easeOut" }}
            >
              {/* NEW left spacer so the very first card has room to pop out */}
              <div className="shrink-0" style={{  height: CARD_W }} />
              {cards.map((card, i) => (
                <div
                  key={`${card.label}-${i}-spacer`}
                  className="shrink-0"
                  style={{ width: CARD_W, height: CARD_W }}
                />
              ))}
            </motion.div>
          </div>

          {/* Visible cards overlay (pop-out animation stays exactly as-is) */}
          <div
            className="absolute inset-0 pointer-events-none overflow-hidden"
            style={{ paddingTop: "60px", paddingBottom: "60px" }}
          >
            <div className="relative w-full h-full overflow-visible">
              <motion.div
                className="flex relative"
                style={{ gap: GAP }}
                animate={{ x: offset }}
                transition={{ type: "tween", duration: 0.35, ease: "easeOut" }}
              >
                {/* SAME left spacer in the visible layer to stay aligned */}
                <div className="shrink-0" style={{  height: CARD_W }} />
                {cards.map((card, i) => (
                  <div
                    key={`${card.label}-${i}`}
                    className="group relative shrink-0 overflow-visible bg-black/5 pointer-events-auto transform-gpu will-change-transform transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] rounded-[24px] hover:scale-105 hover:z-50 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)]"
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

                    {card.url ? (
                      <a
                        href={card.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 z-20"
                        aria-label={card.label || `Open ${i + 1}`}
                      />
                    ) : null}
                  </div>
                ))}
              </motion.div>

              {/* Left mask to hide track when sliding past the edge */}
              <div
                className="absolute top-0 bottom-0 left-0 bg-white pointer-events-none z-40"
                style={{
                  width: "60px",
                  background: "linear-gradient(to right, white 0%, white 70%, transparent 100%)",
                  marginLeft: "-60px",
                }}
              />
            </div>
          </div>

          {/* arrows — moved a bit up */}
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
              style={{
                background: "linear-gradient(to right, rgba(255,255,255,1), rgba(255,255,255,0))",
              }}
            />
            <div
              className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10"
              style={{
                background: "linear-gradient(to left, rgba(255,255,255,1), rgba(255,255,255,0))",
              }}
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
        @keyframes marqueeX {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .marquee {
          width: max-content;
          animation: marqueeX 30s linear infinite;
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
