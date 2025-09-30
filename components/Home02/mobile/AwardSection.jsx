"use client";

import Image from "next/image";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

/**
 * Mobile version of the Award section.
 * Props mirror desktop AwardSection:
 *   awardData = { heading, subheading(RichText), ctaLabel, awardLogo(asset) }
 */
export default function AwardSectionMobile({ awardData }) {
  if (!awardData) return null;

  const { heading, subheading, ctaLabel } = awardData;
  const awardLogo =
    awardData?.awardLogo?.fields?.file?.url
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
        .card:focus-within .arrow,
        .card:active .arrow {
          animation: arrowNudge 0.85s ease-in-out infinite;
        }
        @keyframes arrowNudge {
          0%   { transform: translateX(0); }
          50%  { transform: translateX(4px); }
          100% { transform: translateX(0); }
        }
      `}</style>
      {/* Main mobile frame: max 400, px-8 py-16, gap 22 */}
      <div className="mx-auto max-w-[490px] px-8 py-16 flex flex-col items-center gap-[22px]">
        {/* Heading — 28/34, 300 */}
        <h2
          className="w-full text-center text-[28px] leading-[34px] font-[200]"
          // style={{ fontFamily: "TestSöhne, sans-serif" }}
        >
          {heading}
        </h2>

        {/* Award badge — 185×185 */}
        {awardLogo && (
          <div className="relative w-[185px] h-[185px]">
            <Image
              src={awardLogo}
              alt="AWS Award Badge"
              fill
              className="object-contain"
              priority
            />
          </div>
        )}

        {/* Glass card */}
        <article
          className={`
            group card card-hover
            w-full
            rounded-[24px]
            bg-black/50
            [box-shadow:5px_5px_8px_0_rgba(0,0,0,0.05)_inset]
            px-8 py-8
            flex flex-col items-start gap-[30px]
            relative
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
          {/* Subheading — 16/22 */}
          <div
            className="text-[16px] leading-[22px] font-light text-white/90 relative z-10"
            style={{ fontFamily: "Test Söhne, sans-serif" }}
          >
            {subheading && documentToReactComponents(subheading)}
          </div>

          {/* CTA — Learn more → (wiggle arrow) */}
          {ctaLabel && (
            <a
              href="#"
              className="inline-flex items-center gap-[10px] py-[6px] text-white relative z-10"
            >
              <span className="text-[16px] leading-[20px] font-light">{ctaLabel}</span>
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
        </article>
      </div>

    </section>
  );
}
