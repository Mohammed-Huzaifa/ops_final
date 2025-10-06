"use client";

import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import Image from "next/image";

export default function AWS({ awsData }) {
  if (!awsData) return null;

  const {
    heading,
    description,
    childitem = [],
  } = awsData;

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
     - If childitem is empty, still render by repeating a single seed item
  */
  const base = childitem || [];
  const seed = base.length ? base : [null];
  const COPIES = 12; // even number (keeps halves identical); bump if you ever need more width
  const loop = Array.from({ length: COPIES }).flatMap(() => seed);

  return (
    <div className="mx-auto w-full xl:w-[1371px] min-h-[420px] xl:h-[542px] px-6 sm:px-12 flex flex-col justify-center">
      {/* Heading + Subheading */}
      <div className="flex flex-col items-start gap-[20px] xl:gap-[28px] font-[400] w-full xl:w-[969px]">
        <h2
          className="font-light text-white text-[60px] leading-[135%]"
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
          description,
          `
            text-white whitespace-pre-line
            text-[16px] leading-[24px]
            [font-family:'Test_Söhne',sans-serif] font-[300]
            text-[20px] leading-[150%]
          `
        )}
      </div>

      {/* Badges row — edge-to-edge, no overflow */}
      <div className="mt-8 xl:mt-[54px]">
        <div className="-mx-[calc(50vw-50%)]">
          <div className="aws-mask relative w-screen mx-auto overflow-hidden">
            <div className="aws-badges-marquee flex items-center gap-20 will-change-transform">
              {loop.map((item, i) => {
                const total = base.length || 1;
                const idx = i % total;
                const currentItem = base[idx];
                const imageUrl = currentItem?.fields?.media?.fields?.file?.url;
                
                return (
                  <div
                    key={`card-${i}`}
                    className="flex flex-col items-center justify-start text-center"
                  >
                    <div className="relative w-[120px] h-[120px] sm:w-[135px] sm:h-[135px] xl:w-[145px] xl:h-[145px]">
                      {/* Card image */}
                      {imageUrl && (
                        <Image
                          src={`https:${imageUrl}`}
                          alt={currentItem?.fields?.media?.fields?.title || "AWS Card"}
                          fill
                          className="object-contain pointer-events-none select-none"
                        />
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
