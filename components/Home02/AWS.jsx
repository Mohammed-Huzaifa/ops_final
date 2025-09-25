"use client";

import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import Image from "next/image";

export default function AWS({ awsData }) {
  if (!awsData) return null;

  const {
    heading,
    subheading,
    partnerCtas,
    partnersCardText,
    partnerBox,
    partnerLogo,
    partners: partnersRaw,
  } = awsData;

  const boxUrl = partnerBox?.fields?.file?.url;
  const logoUrl = partnerLogo?.fields?.file?.url;

  const partners = Array.isArray(partnersRaw)
    ? partnersRaw
    : typeof partnersRaw === "string"
    ? partnersRaw
        .split(",")
        .map((s) => s.replace(/^["']|["']$/g, "").trim())
        .filter(Boolean)
    : [];

  const renderField = (field, className) => {
    if (!field) return null;
    if (typeof field === "string")
      return <span className={className}>{field}</span>;
    if (typeof field === "object" && field.nodeType) {
      return (
        <div className={className}>{documentToReactComponents(field)}</div>
      );
    }
    return null;
  };

  /* ▶▶ Infinite, always-filled track
     - Even number of copies so -50% lines up perfectly
     - If partnerCtas is empty, still render by repeating a single seed item
  */
  const base = partnersCardText || [];
  const seed = base.length ? base : [null];
  const COPIES = 12; // even number (keeps halves identical); bump if you ever need more width
  const loop = Array.from({ length: COPIES }).flatMap(() => seed);

  console.log("partnerCtas", partnerCtas);

  return (
    <div className="mx-auto w-full xl:w-[1371px] min-h-[420px] xl:h-[542px] px-6 sm:px-12 flex flex-col justify-center">
      {/* Heading + Subheading */}
      <div className="flex flex-col items-start gap-[20px] xl:gap-[28px] font-[400] w-full xl:w-[969px]">
        <h2
          className="font-light text-white text-[36px] leading-[44px] sm:text-[44px] sm:leading-[52px] md:text-[52px] md:leading-[62px] xl:text-[60px] xl:leading-[72px]"
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {typeof heading === "string" &&
          heading.includes("Services Partner") ? (
            <>
              {heading.split("Services Partner")[0].trim()}{" "}
              <span className="block font-light">Services Partner</span>
            </>
          ) : (
            renderField(heading)
          )}
        </h2>

        {renderField(
          subheading,
          `
            text-white whitespace-pre-line
            text-[16px] leading-[24px]
          [font-family:'Test_Söhne',sans-serif] font-[300]
            sm:text-[18px] sm:leading-[26px]
            md:text-[20px] md:leading-[30px]
            xl:text-[24px] xl:leading-[34px]
          `
        )}
      </div>

      {/* Badges row — edge-to-edge, no overflow */}
      <div className="mt-8 xl:mt-[54px]">
        <div className="-mx-[calc(50vw-50%)]">
          <div className="aws-mask relative w-screen mx-auto overflow-hidden">
            <div className="aws-badges-marquee flex items-center gap-20 will-change-transform">
              {loop.map((cta, i) => {
                const total = base.length || partners.length || 1;
                const idx = i % total;
                return (
                  <div
                    key={`cta-${i}`}
                    className="flex flex-col items-center justify-start text-center"
                  >
                    <div className="relative w-[120px] h-[120px] sm:w-[135px] sm:h-[135px] xl:w-[145px] xl:h-[145px]">
                      {/* Box frame */}
                      {boxUrl && (
                        <Image
                          src={`https:${boxUrl}`}
                          alt="Partner Box"
                          fill
                          className="object-contain pointer-events-none select-none"
                        />
                      )}

                      {/* Center logo */}
                      {logoUrl && (
                        <Image
                          src={`https:${logoUrl}`}
                          alt="AWS Logo"
                          fill
                          className="object-contain p-6 sm:p-8 xl:p-10 -translate-y-5 sm:-translate-y-7 xl:-translate-y-8 -translate-x-2 sm:-translate-x-3 xl:-translate-x-4 transform pointer-events-none select-none"
                        />
                      )}

                      {/* Partner label */}
                      {partners && (
                        <div className="absolute inset-x-0 bottom-[44px] flex justify-center px-2 mb-2">
                          <span
                            className="text-black text-[14px] leading-[15px] text-center max-w-[145px] font-bold tracking-[0.3rem]"
                            style={{ fontFamily: "TestSohne, sans-serif" }}
                          >
                            {partners[[0]]}
                          </span>
                        </div>
                      )}

                      {/* CTA caption (optional) */}
                      {cta && (
                        <div className="absolute inset-x-0 bottom-4 flex justify-end px-2 pl-8">
                          <span
                            className="text-black text-[10px] sm:text-[11px] xl:text-[12px] leading-[15px] text-right max-w-[145px] "
                            style={{ fontFamily: "TestSohne, sans-serif" }}
                          >
                            {cta}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Local styles */}
        <style jsx>{`
          /* Soft edge fade using CSS masks */
          .aws-mask {
            -webkit-mask-image: linear-gradient(
              90deg,
              rgba(0, 0, 0, 0) 0%,
              rgba(0, 0, 0, 1) 6%,
              rgba(0, 0, 0, 1) 94%,
              rgba(0, 0, 0, 0) 100%
            );
            mask-image: linear-gradient(
              90deg,
              rgba(0, 0, 0, 0) 0%,
              rgba(0, 0, 0, 1) 6%,
              rgba(0, 0, 0, 1) 94%,
              rgba(0, 0, 0, 0) 100%
            );
          }

          /* Faster, responsive speed via CSS var; no forced min-width */
          .aws-badges-marquee {
            width: max-content;
            display: inline-flex;
            --aws-speed: 100s; /* default */
            animation: awsMarqueeX var(--aws-speed) linear infinite;
          }

          @media (max-width: 768px) {
            .aws-badges-marquee {
              --aws-speed: 30s;
            }
          }
          @media (min-width: 1536px) {
            .aws-badges-marquee {
              --aws-speed: 120s;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .aws-badges-marquee {
              animation: none;
            }
          }
        `}</style>

        {/* Global keyframes */}
        <style jsx global>{`
          @keyframes awsMarqueeX {
            from {
              transform: translate3d(0, 0, 0);
            }
            to {
              transform: translate3d(-50%, 0, 0);
            }
          }
        `}</style>
      </div>
    </div>
  );
}
