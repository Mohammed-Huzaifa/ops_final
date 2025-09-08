"use client";

import Image from "next/image";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function SolutionCards({ cards = [] }) {
  const cardItems = (cards || []).map((entry) => entry?.fields || {});

  return (
    <section className="relative flex justify-center items-center py-20">
      <div className="inline-flex justify-center items-center gap-[13px] max-w-[1255px] h-[449px] mx-auto rounded-2xl">
        {cardItems.map((card, index) => (
          <div
            key={index}
            className="
              group relative w-[304px] h-[449px] rounded-[24px]
              border border-white       /* <- plain white border */
              bg-black/50               /* card fill */
              p-[30px_24px]
              flex flex-col justify-between
              shadow-none drop-shadow-none [box-shadow:none]
              overflow-hidden
            "
          >
            {/* stronger hover color (corner-only, no white wash) */}
            <div
              className="
                pointer-events-none absolute inset-0 rounded-[24px]
                opacity-0 transition-opacity duration-300 group-hover:opacity-100
                /* top-left -> bottom-right cyan sheen */
                bg-[linear-gradient(to_bottom_right,_rgba(56,189,248,0.50)_0%,_rgba(56,189,248,0.24)_40%,_transparent_85%)]
              "
            />

            {/* CONTENT */}
            <div className="relative z-10 flex flex-col items-start gap-[15px] w-[256px]">
              {/* ICON 68x68 — rounded like the card + cyan tint on hover */}
              <div className="flex justify-center items-center w-[68px] h-[68px] overflow-hidden rounded-[24px]">
                {card.icon?.fields?.file?.url ? (
                  <Image
                    src={`https:${card.icon.fields.file.url}`}
                    alt={card.title || 'Solution Icon'}
                    width={68}
                    height={68}
                    className="
                      rounded-[24px]
                      transition-[filter] duration-300
                      group-hover:[filter:brightness(0)_saturate(100%)_invert(73%)_sepia(46%)_saturate(506%)_hue-rotate(159deg)_brightness(97%)_contrast(94%)]
                    "
                  />
                ) : (
                  <Image
                    src={`/assets/images/icon-${index + 1}.png`}
                    alt={card.title || 'Solution Icon'}
                    width={68}
                    height={68}
                    className="
                      rounded-[24px]
                      transition-[filter] duration-300
                      group-hover:[filter:brightness(0)_saturate(100%)_invert(73%)_sepia(46%)_saturate(506%)_hue-rotate(159deg)_brightness(97%)_contrast(94%)]
                    "
                  />
                )}
              </div>

              {/* TITLE */}
              <h3 className="font-soehne text-white text-[24px] leading-[30px] font-[400] w-full">
                {card.title}
              </h3>

              {/* SUBTITLE */}
              {typeof card.subtitle === 'string' ? (
                <p className="font-soehne text-[18px] leading-[26px] font-[400] text-white">
                  {card.subtitle}
                </p>
              ) : card.subtitle?.nodeType ? (
                <div className="font-soehne text-[18px] leading-[26px] font-[400] text-white">
                  {documentToReactComponents(card.subtitle)}
                </div>
              ) : null}
            </div>

            {/* CTA */}
            <div className="relative z-10 flex justify-end items-center pt-6 w-full">
              <a
                href={card?.ctaHref || '#'}
                className="
                  group/cta text-white font-soehne
                  text-[16px] font-light leading-[20px] tracking-[0.16px]
                  inline-flex items-center justify-center gap-[9px]
                  h-6 w-auto whitespace-nowrap
                "
                aria-label={card?.ctaLabel || 'CTA'}
              >
                <span className="truncate">{card?.ctaLabel}</span>
                <span className="relative inline-flex items-center justify-center w-6 h-6 shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                    className="w-6 h-6 -rotate-90 text-white" fill="currentColor"
                  >
                    <path d="M12 4a1 1 0 0 1 1 1v11.586l3.293-3.293a1 1 0 1 1 1.414 1.414l-5 5a1 1 0 0 1-1.414 0l-5-5a1 1 0 1 1 1.414-1.414L11 16.586V5a1 1 0 0 1 1-1z" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
