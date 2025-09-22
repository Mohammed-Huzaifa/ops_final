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
    if (typeof field === "string") return <span className={className}>{field}</span>;
    if (typeof field === "object" && field.nodeType) {
      return <div className={className}>{documentToReactComponents(field)}</div>;
    }
    return null;
  };

  // build a long enough sequence to always exceed viewport width
  const base = partnersCardText || [];
  const loop = [...base, ...base, ...base]; // 3x for safety

  console.log('partnerCtas', partnerCtas)

  return (
    <div
      className="
        mx-auto w-full xl:w-[1371px]
        min-h-[420px] xl:h-[542px]
        px-6 sm:px-12 flex flex-col justify-center
      "
    >
      {/* Heading + Subheading */}
      <div className="flex flex-col items-start gap-[20px] xl:gap-[28px] font-[400] w-full xl:w-[969px]">
        <h2
          className="
            font-light text-white
            text-[36px] leading-[44px]
            sm:text-[44px] sm:leading-[52px]
            md:text-[52px] md:leading-[62px]
            xl:text-[60px] xl:leading-[72px]
          "
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {typeof heading === "string" && heading.includes("Services Partner") ? (
            <>
              {heading.split("Services Partner")[0].trim()}{" "}
              <span className="block">Services Partner</span>
            </>
          ) : (
            renderField(heading)
          )}
        </h2>

        {renderField(
          subheading,
          `
            font-soehne font-[500] text-[#E6E6E6] whitespace-pre-line
            text-[16px] leading-[24px]
            sm:text-[18px] sm:leading-[26px]
            md:text-[20px] md:leading-[30px]
            xl:text-[24px] xl:leading-[34px]
          `
        )}
      </div>

      {/* Badges row — edge-to-edge, no overflow, smooth edges */}
      <div className="mt-8 xl:mt-[54px]">
        {/* Full-bleed without changing page width */}
        <div className="-mx-[calc(50vw-50%)]">
          {/* Masked + clipped viewport strip */}
          <div className="aws-mask relative w-screen mx-auto overflow-hidden">
            {/* Marquee track */}
            <div className="aws-badges-marquee flex items-center gap-20 will-change-transform">
              {loop.map((cta, i) => {
                console.log('loop', loop)
                console.log('cta', cta)
                console.log('partners', partners)
                const idx = i % (base.length || 1);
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

                      {/* CTA caption */}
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

        {/* Styles are scoped */}
        <style jsx>{`
          /* Soft edge fade using CSS masks (matches any background) */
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

          /* Ensure the track always exceeds viewport width; animate seamlessly */
          @keyframes awsMarqueeX {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%); /* one full base set (we duplicated) */
            }
          }
          .aws-badges-marquee {
            width: max-content;
            min-width: 200vw; /* guarantees no "dead zone" on ultra-wide screens */
            animation: awsMarqueeX 28s linear infinite;
          }
          /* Remove this rule if you never want the loop to pause on hover */
          .aws-badges-marquee:hover {
            animation-play-state: paused;
          }
        `}</style>
      </div>
    </div>
  );
}
