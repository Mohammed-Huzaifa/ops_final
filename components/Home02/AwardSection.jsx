"use client";

import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import Image from "next/image";

export default function AwardSection({ awardData }) {
  if (!awardData) return null;

  const { heading, subheading, ctaLabel } = awardData;

  // Split heading at the word "Regional" and force a line break after it
  const raw = heading || "";
  let before = raw;
  let after = "";
  const m = raw.match(/\bRegional\b/i);
  if (m) {
    const cut = raw.indexOf(m[0]) + m[0].length;
    before = raw.slice(0, cut);
    after = raw.slice(cut).trimStart();
  }

  const awardLogo =
    awardData.awardLogo?.fields?.file?.url
      ? "https:" + awardData.awardLogo.fields.file.url
      : null;

  return (
    <section className="w-full text-white">
      {/* Main frame: 1428 × 520 */}
      <div className="mx-auto max-w-[1428px] min-h-[520px] px-6 md:px-10 lg:px-12 flex items-center gap-10 lg:gap-16">
        {/* LEFT: Heading + Glass card */}
        <div className="flex-1">
          {/* Heading (60/68) */}
          <h2
            className="text-[60px] leading-[68px] font-light"
            style={{ fontFamily: "TestSohne, sans-serif" }}
          >
            <span>{before}</span>
            {after && (
              <>
                <br />
                <span>{after}</span>
              </>
            )}
          </h2>

          {/* Card — border + hover exactly like SolutionCards */}
          <div
            className={`
              mt-6 w-full max-w-[728px]
              group card relative
              rounded-[24px]
              border border-white
              bg-[rgba(0,0,0,0.50)]
              shadow-[5px_5px_8px_0_rgba(0,0,0,0.3),_0_0_0_1px_rgba(0,0,0,0.05)_inset]
              p-8
            `}
          >
            {/* hover sheen overlay (corner highlight) */}
            <div
              className={`
                pointer-events-none absolute inset-0 rounded-[24px]
                opacity-0 transition-opacity duration-300 group-hover:opacity-100
                bg-[linear-gradient(to_bottom_right,_rgba(56,189,248,0.50)_0%,_rgba(56,189,248,0.24)_40%,_transparent_85%)]
              `}
            />

            {/* CONTENT */}
            <div className="relative z-10">
              {/* Subheading (20px / 34px) */}
              <div
                className="text-[20px] leading-[34px] text-white/90"
                style={{ fontFamily: "TestSohne, sans-serif" }}
              >
                {subheading && documentToReactComponents(subheading)}
              </div>

              {/* CTA (Learn more →) */}
              {ctaLabel && (
                <a
                  href="#"
                  className="mt-6 inline-flex items-center gap-2 text-white"
                  style={{ fontFamily: "TestSohne, sans-serif" }}
                >
                  <span className="text-[16px]">{ctaLabel}</span>
                  <svg
                    className="arrow"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12h14m-7-7 7 7-7 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT: 330 × 330 award image */}
        <div className="flex-shrink-0 w-[330px] h-[330px] flex items-center justify-center">
          {awardLogo && (
            <Image
              src={awardLogo}
              alt="AWS Award"
              width={330}
              height={330}
              className="object-contain"
              priority
            />
          )}
        </div>
      </div>

      {/* Arrow wiggle on hover of the whole card */}
      <style jsx>{`
        .card:hover .arrow,
        .card:focus-within .arrow {
          animation: arrowNudge 0.85s ease-in-out infinite;
        }
        @keyframes arrowNudge {
          0% { transform: translateX(0); }
          50% { transform: translateX(4px); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
