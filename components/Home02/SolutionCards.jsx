"use client";

import Image from "next/image";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function SolutionCards({ cards = [], hideIcon = false, hideCta = false }) {
  const cardItems = (cards || []).map((entry) => entry?.fields || {});

  return (
    <section className="relative flex justify-center items-center py-20">
      <style>{`
        .card-hover:hover .hover-gradient {
          opacity: 0.3 !important;
        }
        .hover-gradient {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
      `}</style>
      {/* Wrap by default; only lock to a single row from xl and up */}
      <div
        className={`
          flex flex-wrap xl:flex-nowrap justify-center items-stretch gap-[13px]
          w-full
          px-4
          max-w-[1255px]
          xl:max-w-[1255px]
          2xl:max-w-[1500px]
          xl:h-[400px] mx-auto rounded-2xl
        `}
      >
        {cardItems.map((card, index) => {
          const displayTitle = card.title || card.heading || card.internalTitle || card.name || "";
          const displaySubtitle =
            card.subtitle !== undefined && card.subtitle !== null
              ? card.subtitle
              : (card.description ?? card.subheading ?? card.copy ?? null);
          return (
          <div
            key={index}
            className={`
              group card relative card-hover
              w-full
              md:w-[calc(50%-6.5px)]
              xl:w-[304px]
              2xl:w-[365px]
              h-auto xl:h-[449px]
              rounded-[24px] bg-black/50
              p-[30px_24px] flex flex-col justify-between overflow-hidden
            `}
            style={{ 
              fontFamily: "TestSöhne, sans-serif",
              position: 'relative'
            }}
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
                mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                maskComposite: 'xor',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                zIndex: 2
              }}
            />

            {/* CONTENT */}
            <div className={`
              relative z-10 flex flex-col items-start gap-[15px]
              w-full xl:w-[256px] 2xl:w-[312px]
            `}>
              {!hideIcon && (
                <div className="flex justify-center items-center w-[68px] h-[68px] overflow-hidden rounded-[24px]">
                  {card.icon?.fields?.file?.url ? (
                    <Image
                      src={`https:${card.icon.fields.file.url}`}
                      alt={card.title || "Solution Icon"}
                      width={68}
                      height={68}
                      className="rounded-[24px] transition-[filter] duration-300 group-hover:[filter:brightness(0)_saturate(100%)_invert(73%)_sepia(46%)_saturate(506%)_hue-rotate(159deg)_brightness(97%)_contrast(94%)]"
                    />
                  ) : (
                    <Image
                      src={`/assets/images/icon-${index + 1}.png`}
                      alt={card.title || "Solution Icon"}
                      width={68}
                      height={68}
                      className="rounded-[24px] transition-[filter] duration-300 group-hover:[filter:brightness(0)_saturate(100%)_invert(73%)_sepia(46%)_saturate(506%)_hue-rotate(159deg)_brightness(97%)_contrast(94%)]"
                    />
                  )}
                </div>
              )}

              <h3 className="font-soehne text-white text-[24px] leading-[30px] font-[400] w-full relative z-10">
                {displayTitle}
              </h3>

              {typeof displaySubtitle === "string" ? (
                <p 
                style={{ fontFamily: "TestSöhne, sans-serif" }}
                className="font-soehne text-[16px] leading-[26px] font-[300] text-white relative z-10">
                  {displaySubtitle}
                </p>
              ) : displaySubtitle?.nodeType ? (
                <div 
                className="text-[16px] leading-[26px] font-[300] text-white relative z-10"
                style={{ fontFamily: "TestSöhne, sans-serif" }}
                >
                  {documentToReactComponents(displaySubtitle)}
                </div>
              ) : null}
            </div>

            {!hideCta && (
              <div className="relative z-10 flex justify-end items-center pt-6 w-full">
                <a
                  href={card?.ctaHref || "#"}
                  className="group/cta text-white font-soehne text-[16px] font-light leading-[20px] tracking-[0.16px] inline-flex items-center justify-center gap-[9px] h-6 w-auto whitespace-nowrap"
                  aria-label={card?.ctaLabel || "CTA"}
                >
                  <span className="truncate">{card?.ctaLabel}</span>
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
              </div>
            )}
          </div>
        );})}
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
