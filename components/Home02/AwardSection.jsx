"use client";

import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import Image from "next/image";

export default function AwardSection({ awardData }) {
  if (!awardData) return null;

  const { heading, subheading, ctaLabel } = awardData;

  console.log(subheading)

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
      <style jsx>{`
        .card-hover:hover .hover-gradient {
          opacity: 0.3 !important;
        }
        .hover-gradient {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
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
      {/* Main frame: 1428 × 520 */}
      <div className="mx-auto max-w-[1428px] min-h-[520px] py-8 px-6 md:px-10 lg:px-12 flex items-center gap-10 lg:gap-16">
        {/* LEFT: Heading + Glass card */}
        <div className="flex-1">
          {/* Heading (60/68) */}
          <h2
            className="text-[36px] leading-[135%] font-[200] mb-16"
            // style={{ fontFamily: "TestSöhne, sans-serif" }}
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
              group card relative card-hover
              rounded-[24px]
              bg-[rgba(0,0,0,0.50)]
              shadow-[5px_5px_8px_0_rgba(0,0,0,0.3),_0_0_0_1px_rgba(0,0,0,0.05)_inset]
              p-8
            `}
            style={{ position: 'relative' }}
          >
            {/* Hover gradient overlay */}
            <div
              className="absolute inset-0 rounded-[24px] pointer-events-none hover-gradient"
              style={{
                background: "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
                zIndex: 1,
                opacity: 0,
              }}
            />
            
            {/* Gradient border overlay */}
            <div
              className="absolute inset-0 rounded-[24px] pointer-events-none"
              style={{
                background: 'linear-gradient(131deg, transparent 0%, #F2F2F2 12.85%, #818181 42.87%, transparent 100%)',
                padding: '1px',
                mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                maskComposite: 'xor',
                WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: 'xor',
                zIndex: 2
              }}
            />

            {/* CONTENT */}
            <div className="relative z-10">
              {/* Subheading (20px / 34px) */}
              <div
                className="text-[16px] leading-[150%] text-white/90 [&>p]:mb-4 [&>p:last-child]:mb-0"
                style={{ fontFamily: "TestSöhne, sans-serif" }}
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
                  <span className="text-[16px] font-[200]">{ctaLabel}</span>
                  <span className="arrow relative inline-flex items-center justify-center w-6 h-6 shrink-0">
                    <Image
                      src="/assets/images/mdi-light_arrow-right.svg"
                      alt="Arrow"
                      width={24}
                      height={24}
                      className="w-6 h-6"
                    />
                  </span>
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

    </section>
  );
}
