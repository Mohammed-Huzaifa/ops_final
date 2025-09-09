// components/Home02/mobile/SolutionCards.mobile.jsx
"use client";

import Image from "next/image";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

/**
 * Mobile-only solution cards.
 * Props/fields identical to desktop:
 *  cards = [{ fields: { title, subtitle (string or richtext), ctaLabel, ctaHref, icon } }]
 */
export default function SolutionCardsMobile({ cards = [] }) {
  const items = (cards || []).map((e) => e?.fields || {});

  return (
    <div className="relative w-full flex flex-col items-center gap-[13px] py-10">
      {items.map((card, i) => (
        <article
          key={i}
          className={`
            group card relative
            w-[304px] h-[358px] p-[30px_24px]
            rounded-[24px] border border-white/10
            bg-black/50
            [box-shadow:5px_5px_8px_0_rgba(0,0,0,0.05)_inset]
            text-white
            flex flex-col justify-between items-stretch
            overflow-hidden
          `}
        >
          {/* sheen on hover */}
          <div
            className={`
              pointer-events-none absolute inset-0 rounded-[24px]
              opacity-0 transition-opacity duration-300 group-hover:opacity-100
              bg-[linear-gradient(to_bottom_right,_rgba(56,189,248,0.50)_0%,_rgba(56,189,248,0.24)_40%,_transparent_85%)]
            `}
          />

          {/* content frame — 256px column, gap 15 */}
          <div className="relative z-10 flex flex-col items-start gap-[15px] w-[256px]">
            {/* icon 34×34 */}
            <div className="w-[34px] h-[34px] overflow-hidden">
              {card?.icon?.fields?.file?.url ? (
                <Image
                  src={`https:${card.icon.fields.file.url}`}
                  alt={card?.title || "Solution icon"}
                  width={34}
                  height={34}
                />
              ) : null}
            </div>

            {/* title — 24/30, weight 300 */}
            <h3 className="text-[24px] leading-[30px] font-light text-white font-soehne w-full">
              {card?.title}
            </h3>

            {/* subtitle — 14/20 */}
            {typeof card?.subtitle === "string" ? (
              <p className="text-[14px] leading-[20px] text-white/80 font-soehne">
                {card.subtitle}
              </p>
            ) : card?.subtitle?.nodeType ? (
              <div className="text-[14px] leading-[20px] text-white/80 font-soehne">
                {documentToReactComponents(card.subtitle)}
              </div>
            ) : null}
          </div>

          {/* CTA row — min 129×24, gap 9 */}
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
                {/* arrow (same as desktop) */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 -rotate-90"
                  fill="currentColor"
                >
                  <path d="M12 4a1 1 0 0 1 1 1v11.586l3.293-3.293a1 1 0 1 1 1.414 1.414l-5 5a1 1 0 0 1-1.414 0l-5-5a1 1 0 1 1 1.414-1.414L11 16.586V5a1 1 0 0 1 1-1z" />
                </svg>
              </span>
            </a>
          </div>
        </article>
      ))}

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
