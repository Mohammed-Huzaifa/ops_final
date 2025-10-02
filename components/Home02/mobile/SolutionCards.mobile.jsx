// components/Home02/mobile/SolutionCards.mobile.jsx
"use client";

import Image from "next/image";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

/**
 * Mobile-only solution cards.
 * Props/fields identical to desktop:
 *  cards = [{ fields: { title, subtitle (string or richtext), ctaLabel, ctaHref, icon } }]
 */
export default function SolutionCardsMobile({ cards = [], hideIcon = false, hideCta = false }) {
  const items = (cards || []).map((e) => e?.fields || {});

  return (
    <div className="relative w-full flex flex-col items-center gap-[13px] py-10">
      <style>{`
        .card-hover:hover .hover-gradient {
          opacity: 0.3 !important;
        }
        .hover-gradient {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
      `}</style>
      {items.map((card, i) => {
        const displayTitle = card.title || card.heading || card.internalTitle || card.name || "";
        const displaySubtitle =
          card.subtitle !== undefined && card.subtitle !== null
            ? card.subtitle
            : (card.description ?? card.subheading ?? card.copy ?? null);
        return (
        <article
          key={i}
          className={`
            group card relative card-hover
            w-[304px] h-[365px] p-[30px_24px]
            rounded-[24px] bg-black/50
            [box-shadow:5px_5px_8px_0_rgba(0,0,0,0.05)_inset]
            text-white
            flex flex-col justify-between items-stretch
            overflow-hidden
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
              mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              maskComposite: 'xor',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              zIndex: 2
            }}
          />

          {/* content frame — 256px column, gap 15 */}
          <div className="relative z-10 flex flex-col items-start gap-[15px] w-[256px]">
            {/* icon 34×34 */}
            {!hideIcon && (
              <div className="w-[34px] h-[34px] overflow-hidden">
                {card?.icon?.fields?.file?.url ? (
                  <Image
                    src={`https:${card.icon.fields.file.url}`}
                    alt={displayTitle || "Solution icon"}
                    width={34}
                    height={34}
                  />
                ) : null}
              </div>
            )}

            {/* title — 24/30, weight 300 */}
            <h3 className="text-[24px] leading-[30px] font-light text-white font-soehne w-full relative z-10">
              {displayTitle}
            </h3>

            {/* subtitle — 14/20 */}
            {typeof displaySubtitle === "string" ? (
              <p className="text-[14px] leading-[20px] text-white/80 [font-family:'TestSohne',sans-serif] font-[300] relative z-10">
                {displaySubtitle}
              </p>
            ) : displaySubtitle?.nodeType ? (
              <div className="text-[16px] leading-[22px] font-[300] text-white/80 [font-family:'Test_Söhne',sans-serif] relative z-10">
                {documentToReactComponents(displaySubtitle)}
              </div>
            ) : null}
          </div>

          {/* CTA row — min 129×24, gap 9 */}
          {!hideCta && (
            <div className="relative z-10 flex justify-end items-center pt-6 w-full">
              <a
                href={card?.ctaHref || "#"}
                aria-label={card?.ctaLabel || "Learn more"}
                className={`
                  group/cta inline-flex items-center justify-center gap-[9px]
                  h-6 min-w-[129px] whitespace-nowrap
                  text-[16px] leading-[20px] font-light tracking-[0.16px] text-white
                  font-soehne
                `}
              >
                <span className="truncate">{card?.ctaLabel || "Learn more"}</span>
                <span className="arrow inline-flex items-center justify-center w-6 h-6 shrink-0">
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
        </article>
      );})}

      {/* Arrow wiggle on hover/tap of the whole card */}
      <style jsx>{`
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
    </div>
  );
}
