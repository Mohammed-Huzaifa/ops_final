"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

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

  // force a line break right AFTER “world’s”
  const headingHtml = headingRaw.replace(/(world[’']s)\s+/i, "$1<wbr/> ");

  // layout numbers from figma
  const CARD_W = 424;
  const GAP = 22;
  const PEEK = 250;      // how much the 4th card peeks
  const VISIBLE = 3;    // fully visible cards
  const viewportWidth = CARD_W * VISIBLE + GAP * 2 + PEEK;

  // simple index-based carousel (no scrolling lib)
  const [index, setIndex] = React.useState(0);
  const maxIndex = Math.max(0, cards.length - VISIBLE);
  const clamp = (v) => Math.min(Math.max(v, 0), maxIndex);
  const goPrev = () => setIndex((i) => clamp(i - 1));
  const goNext = () => setIndex((i) => clamp(i + 1));
  const offset = -(index * (CARD_W + GAP));

  /* ========= TRUSTED BRANDS (CMS) ========= */
  const trustedHeading = trustedBrandSectionData?.heading || "";
  const logos =
    (trustedBrandSectionData?.logos || []).map((e) => ({
      src: e?.fields?.logo?.fields?.file?.url ? `https:${e.fields.logo.fields.file.url}` : "",
      href: e?.fields?.ctaLink || "#",
      alt: e?.fields?.internalTitle || "Brand",
    })) ?? [];

  const loopLogos = [...logos, ...logos]; // 2× for seamless loop

  return (
    <>
      {/* ===== Solutions ===== */}
      <div className="w-full min-h-[1000px] pl-6 md:pl-12 lg:ml-[14rem] pr-0 py-14">
        {/* heading (gradient text) */}
        <h2
          className="text-[60px] leading-[68px] font-light tracking-[-0.01em] max-w-[980px] mb-10 bg-[linear-gradient(270deg,#59B3E4_0%,#120F3F_100%)] bg-clip-text text-transparent"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: headingHtml }}
        />

        {/* 3 cards + 4th peeking */}
        <div className="relative">
          <div className="overflow-hidden w-full" style={{ maxWidth: `${viewportWidth}px` }}>
            <motion.ul
              className="flex"
              style={{ gap: GAP }}
              animate={{ x: offset }}
              transition={{ type: "tween", duration: 0.35, ease: "easeOut" }}
            >
              {cards.map((card, i) => (
                <li
                  key={`${card.label}-${i}`}
                  className="relative shrink-0 rounded-[24px] overflow-hidden bg-black/5"
                  style={{ width: CARD_W, height: CARD_W }}
                >
                  {card.image ? (
                    <Image
                      src={card.image}
                      alt={card.label || `industry-${i}`}
                      fill
                      sizes={`${CARD_W}px`}
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gray-100" />
                  )}

                  <div className="absolute bottom-4 right-5">
                    <span className="text-white text-[24px] leading-[30px] font-normal">
                      {card.label}
                    </span>
                  </div>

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

          {/* borderless arrows (your SVGs, rotated) */}
          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous"
              disabled={index === 0}
              className="w-10 h-10 grid place-items-center text-[#141414] hover:opacity-80 disabled:opacity-40"
            >
              {/* left: rotate +90deg */}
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
              {/* right: rotate -90deg */}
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
          <h2 className="text-[60px] leading-[68px] pb-20 font-light tracking-[-0.01em] text-center bg-[linear-gradient(270deg,#59B3E4_0%,#120F3F_100%)] bg-clip-text text-transparent">
            {trustedHeading}
          </h2>
        ) : null}

        {/* Logo loop with fades on both ends */}
        {logos.length > 0 && (
          <div className="relative mt-10 overflow-x-hidden">
            {/* fades */}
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

            {/* viewport */}
            <div className="overflow-hidden w-full max-w-screen">
              {/* 2× sequence for seamless marquee */}
              <div className="marquee flex items-center gap-20">
                {loopLogos.map((logo, i) => (
                  <a
                    key={`${logo.src}-${i}`}
                    href={logo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opacity-90 hover:opacity-100 transition"
                  >
                    {logo.src ? (
                      <Image
                        src={logo.src}
                        alt={logo.alt || "Brand"}
                        width={180}
                        height={56}
                        className="h-14 w-auto object-contain"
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
      `}</style>
    </>
  );
}
