"use client";

import Image from "next/image";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function AWSMobile({ awsData }) {
  if (!awsData) return null;

  const {
    heading,
    description,
    childitem = [],
  } = awsData;

  const renderField = (field) => {
    if (!field) return null;
    if (typeof field === "string") return field;
    if (typeof field === "object" && field.nodeType) {
      return documentToReactComponents(field);
    }
    return null;
  };

  return (
    <section className="relative w-full text-white px-6 py-10">
      {/* copy blocks */}
      <div className="mx-auto max-w-[340px] flex flex-col items-start gap-[20px]">
        <h2
          className="text-[28px] leading-[34px] font-light  w-full"
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {renderField(heading)}
        </h2>
        <div
          className="text-[16px] leading-[28px] text-white w-full font-[300] [font-family:'Test_Söhne',sans-serif]"
        >
          {renderField(description)}
        </div>
      </div>

      {/* BADGE CAROUSEL — EDGE TO EDGE */}
      {Array.isArray(childitem) && childitem.length > 0 && (
        <div className="relative mt-8 w-screen -mx-6 overflow-x-hidden">
          {/* fixed-height viewport so absolute track won't overflow layout */}
          <div className="relative w-full h-[150px]">
            {/* absolute track (prevents page width overflow) */}
            <div className="aws-mobile-badges-marquee absolute left-0 top-0 flex items-center gap-6 sm:gap-8 xl:gap-[76.59px]">
              {[...Array(1)]
                .flatMap(() => childitem)
                .map((item, i) => {
                  const baseLen = childitem.length;
                  const j = i % baseLen;
                  const currentItem = childitem[j];
                  const imageUrl = currentItem?.fields?.media?.fields?.file?.url;
                  
                  return (
                    <div
                      key={`m-card-${i}`}
                      className="flex flex-col items-center justify-start text-center shrink-0"
                    >
                      <div className="relative w-[120px] h-[120px] sm:w-[135px] sm:h-[135px] xl:w-[145px] xl:h-[145px]">
                        {/* Card image */}
                        {imageUrl && (
                          <Image
                            src={`https:${imageUrl}`}
                            alt={currentItem?.fields?.media?.fields?.title || "AWS Card"}
                            fill
                            className="object-contain pointer-events-none select-none"
                            priority={i < 2}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* scoped styles (no multiline strings) */}
          <style jsx>{`
            @keyframes awsMobileMarqueeX {
              from {
                transform: translateX(0);
              }
              to {
                transform: translateX(-50%);
              }
            }
            .aws-mobile-badges-marquee {
              will-change: transform;
              animation: awsMobileMarqueeX 10s linear infinite;
            }
            .aws-mobile-badges-marquee:hover {
              animation-play-state: paused;
            }
          `}</style>
        </div>
      )}
    </section>
  );
}
