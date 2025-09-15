"use client";

import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import Image from "next/image";

export default function AWS({ awsData }) {
  if (!awsData) return null;

  const {
    heading,
    subheading,
    partnerCtas,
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

  return (
    <div
      className="
        mx-auto w-full xl:w-[1371px]
        min-h-[420px] xl:h-[542px]
        px-6 sm:px-12 flex flex-col justify-center
      "
    >
      {/* Heading + Subheading */}
      <div className="flex flex-col items-start gap-[20px] xl:gap-[28px] w-full xl:w-[969px]">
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
            font-soehne font-normal text-[#E6E6E6] whitespace-pre-line
            text-[16px] leading-[24px]
            sm:text-[18px] sm:leading-[26px]
            md:text-[20px] md:leading-[30px]
            xl:text-[24px] xl:leading-[34px]
          `
        )}
      </div>

      {/* Badges row (CTAs). Partner label INSIDE each badge (top). */}
      <div className="mt-8 xl:mt-[54px]">
        <div className="relative mt-10 overflow-x-hidden w-full max-w-screen">
          {/* edge fades same as Trusted Brands */}
          <div
            className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10"
            style={{
              background: "linear-gradient(to right, rgba(10,10,10,1), rgba(10,10,10,0))",
            }}
          />
          <div
            className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10"
            style={{
              background: "linear-gradient(to left, rgba(10,10,10,1), rgba(10,10,10,0))",
            }}
          />

          {/* flowing marquee track; duplicate items for seamless loop */}
          <div className="aws-badges-marquee flex items-center gap-20 hover:paused">
            {([...Array(2)].flatMap(() => partnerCtas || [])).map((cta, i) => {
              const baseLen = (partnerCtas && partnerCtas.length) || 1;
              const idx = i % baseLen;
              return (
                <div key={`cta-${i}`} className="flex flex-col items-center justify-start text-center">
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
                    {partners && partners[idx] && (
                      <div className="absolute inset-x-0 bottom-[44px] flex justify-center px-2">
                        <span
                          className="text-black text-[12px] xl:text-xl leading-[15px] text-center max-w-[145px]"
                          style={{ fontFamily: "TestSohne, sans-serif" }}
                        >
                          {partners[idx]}
                        </span>
                      </div>
                    )}

                    {/* CTA caption */}
                    {cta && (
                      <div className="absolute inset-x-0 bottom-[8px] flex justify-center px-2">
                        <span
                          className="text-black text-[10px] sm:text-[11px] xl:text-[12px] leading-[15px] text-right max-w-[145px] -translate-y-2 xl:-translate-y-3"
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

        {/* Keep styles scoped & unique to avoid conflicts; no multiline strings */}
        <style jsx>{`
          @keyframes awsMarqueeX {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }
          .aws-badges-marquee {
            width: max-content;
            animation: awsMarqueeX 28s linear infinite;
          }
          .aws-badges-marquee:hover {
            animation-play-state: paused;
          }
        `}</style>
      </div>
    </div>
  );
}
