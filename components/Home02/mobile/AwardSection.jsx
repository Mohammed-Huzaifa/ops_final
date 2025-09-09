"use client";

import Image from "next/image";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

/** Mobile-only Award section (keeps desktop AwardSection.jsx unchanged) */
export default function AwardSectionMobile({ awardData }) {
  if (!awardData) return null;

  const { heading, subheading, ctaLabel } = awardData;
  const awardLogo = awardData?.awardLogo?.fields?.file?.url
    ? "https:" + awardData.awardLogo.fields.file.url
    : null;

  return (
    <section className="w-full text-white">
      {/* Main frame: width 400, padding 64/32, column, center, gap 22 */}
      <div className="mx-auto max-w-[400px] px-8 py-16 flex flex-col items-center gap-[22px]">
        {/* Heading — New Mobile/H1: 28/34, 300, blur(10px) */}
        <h2
          className="w-full text-left text-[28px] leading-[34px] font-light"
          style={{
            fontFamily: "Test Söhne Breit, sans-serif",
          }}
        >
          {heading}
        </h2>

        {/* Badge — 185 × 185 */}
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

        {/* Content box — dark glass card, r-24, 32px padding, gap 30 */}
        <article
          className="
            w-full rounded-[24px]
            border border-white/12
            bg-black/50
            shadow-[5px_5px_8px_0_rgba(0,0,0,0.05)_inset]
            px-8 py-8
            flex flex-col items-start gap-[30px]
          "
        >
          {/* Body S: 16/22, 300; bold spans kept from RichText */}
          <div
            className="text-[16px] leading-[22px] font-light text-white/90"
            style={{ fontFamily: 'Test Söhne, sans-serif' }}
          >
            {subheading && documentToReactComponents(subheading)}
          </div>

          {/* CTA row — 6px vertical padding, 10px gap */}
          {ctaLabel && (
            <a
              href="#"
              className="inline-flex items-center gap-[10px] py-[6px] text-white"
              style={{ fontFamily: 'Test Söhne, sans-serif' }}
            >
              <span className="text-[16px] leading-[20px] font-light">{ctaLabel}</span>
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14m-7-7 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          )}
        </article>
      </div>
    </section>
  );
}
