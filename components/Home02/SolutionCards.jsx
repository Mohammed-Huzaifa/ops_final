"use client";

import Image from "next/image";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function SolutionCards({ cards = [] }) {
  // unwrap Contentful references (field names unchanged)
  const cardItems = (cards || []).map((entry) => entry?.fields || {});

  return (
    <section className="relative flex justify-center items-center py-20">
      <div className="inline-flex justify-center items-center gap-[13px] max-w-[1255px] h-[449px] mx-auto rounded-2xl">
        {cardItems.map((card, index) => (
          // gradient edge wrapper; NO movement on hover
          <div
            key={index}
            className="
              relative group w-[304px] h-[449px] rounded-[24px] p-[1px]
              bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(56,189,248,0.18),rgba(255,255,255,0.04))]
              hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(56,189,248,0.28),rgba(255,255,255,0.06))]
              transition-colors duration-300
            "
          >
            {/* body */}
            <div
              className="
                relative z-10 flex flex-col justify-between
                w-full h-full p-[30px_24px] rounded-[24px]
                bg-black/50 shadow-[5px_5px_8px_rgba(0,0,0,0.05)]
                overflow-hidden
              "
            >
              {/* hover glow (sky-blue) */}
              <div
                className="
                  pointer-events-none absolute inset-0 rounded-[24px]
                  opacity-0 group-hover:opacity-100 transition-opacity duration-300
                  bg-[radial-gradient(260px_220px_at_28%_18%,rgba(56,189,248,0.25),transparent_60%)]
                "
              />
              {/* subtle inner edge */}
              <div className="pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-white/10 group-hover:ring-white/20" />

              {/* ===== overall content stack: ICON + TITLE + SUBTITLE ===== */}
              <div className="relative z-10 flex flex-col items-start gap-[15px] w-[256px]">
                {/* ICON 68x68; keeps hover tint */}
                <div className="flex justify-center items-center w-[68px] h-[68px]">
                  {card.icon?.fields?.file?.url ? (
                    <Image
                      src={`https:${card.icon.fields.file.url}`}
                      alt={card.title || "Solution Icon"}
                      width={68}
                      height={68}
                      className="
                        transition-[filter] duration-300
                        group-hover:[filter:brightness(0)_saturate(100%)_invert(73%)_sepia(46%)_saturate(506%)_hue-rotate(159deg)_brightness(97%)_contrast(94%)]
                      "
                    />
                  ) : (
                    <Image
                      src={`/assets/images/icon-${index + 1}.png`}
                      alt={card.title || "Solution Icon"}
                      width={68}
                      height={68}
                      className="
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

                {/* SUBTITLE (string or rich text) */}
                {typeof card.subtitle === "string" ? (
                  <p className="font-soehne text-[18px] leading-[26px] font-[400] text-white">
                    {card.subtitle}
                  </p>
                ) : card.subtitle?.nodeType ? (
                  <div className="font-soehne text-[18px] leading-[26px] font-[400] text-white">
                    {documentToReactComponents(card.subtitle)}
                  </div>
                ) : null}
              </div>
              {/* ===== /overall content stack ===== */}

              {/* CTA */}
              <div className="relative z-10 flex justify-end items-center pt-6 w-full">
                <a
                  href={card.ctaHref || "#"}
                  className="
                    group/cta
                    text-white
                    font-['Test Söhne Breit'] 
                    text-[16px] font-light leading-[20px] [letter-spacing:0.16px]
                    w-[129px] h-[24px]
                    flex items-center justify-center gap-[9px]
                    flex-shrink-0
                  "
                >
                  <span>{card.ctaLabel || "Learn more"}</span>

                  {/* Arrow container (24x24) */}
                  <span className="relative inline-flex items-center justify-center w-6 h-6">
                    {/* Base arrow — now points LEFT */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="w-6 h-6 -rotate-90 text-white transition-colors duration-300"
                      fill="currentColor"
                    >
                      <path d="M12 4a1 1 0 0 1 1 1v11.586l3.293-3.293a1 1 0 1 1 1.414 1.414l-5 5a1 1 0 0 1-1.414 0l-5-5a1 1 0 1 1 1.414-1.414L11 16.586V5a1 1 0 0 1 1-1z" />
                    </svg>

                    {/* Hover “union” glow (sky-blue), also LEFT */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="
                        pointer-events-none absolute w-[14.16px] h-[12.99px]
                        -rotate-90 opacity-0
                        transition-opacity duration-300
                        group-hover/cta:opacity-100
                      "
                      fill="#38BDF8"
                    >
                      <path d="M12 4a1 1 0 0 1 1 1v11.586l3.293-3.293a1 1 0 1 1 1.414 1.414l-5 5a1 1 0 0 1-1.414 0l-5-5a1 1 0 1 1 1.414-1.414L11 16.586V5a1 1 0 0 1 1-1z" />
                    </svg>
                  </span>
                </a>
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
