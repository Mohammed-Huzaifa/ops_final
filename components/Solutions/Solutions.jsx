"use client";

import Image from "next/image";
import StickyCards from "../Shared/StickyCards";
import HorizontalCardRail from "../Shared/HorizontalCardRail";
import HorizontalCardRailDark from "../Shared/HorizontalCardRailDark";
import ServiceTiersSection from "./ServiceTiersSection";
import KeyFeaturesSection from "./KeyFeaturesSection";
import Link from "next/link";
import HorizontalCardRailMobileDark from "../Shared/HorizontalCardRailMobileDark";
import CtaSection from "../Home02/CtaSection";
import CtaSectionMobile from "../Home02/mobile/CtaSection.mobile";

// Utility function to format text with bullet points
const formatTextWithBullets = (text) => {
  if (!text) return "";

  // More specific bullet point patterns that must be at the start of a line
  const bulletPatterns = [
    /^•\s+/, // • bullet at start of line
    /^-\s+/, // - dash at start of line
    /^\*\s+/, // * asterisk at start of line
    /^\d+\.\s+/, // 1. numbered at start of line
    /^→\s+/, // → arrow at start of line
    /^▶\s+/, // ▶ triangle at start of line
  ];

  // Check if text contains actual bullet points (must be at start of lines)
  const lines = text.split("\n");
  const hasActualBullets = lines.some((line) =>
    bulletPatterns.some((pattern) => pattern.test(line.trim()))
  );

  if (!hasActualBullets) {
    return text;
  }

  // Process lines only if bullets are detected
  const formattedLines = lines.map((line, index) => {
    if (!line.trim()) return <br key={index} />;

    // Check if line starts with a bullet pattern
    for (const pattern of bulletPatterns) {
      if (pattern.test(line.trim())) {
        const cleanLine = line.replace(pattern, "").trim();
        return (
          <div key={index} className="flex items-start gap-2 mt-2">
            <span className="text-white mt-1">•</span>
            <span>{cleanLine}</span>
          </div>
        );
      }
    }

    // Regular line without bullet
    return <span key={index}>{line}</span>;
  });

  return formattedLines;
};

export default function Solutions({ currentData }) {
  console.log("SOLUTION PAGE", currentData);
  
  // Early return if no data
  if (!currentData) {
    return (
      <div style={{ fontFamily: "TestSohne, sans-serif" }}>
        <div className="h-screen flex items-center justify-center text-white">
          <p>Loading solution data...</p>
        </div>
      </div>
    );
  }

  // Safe data extraction with fallbacks
  const heroSection = currentData?.heroSection?.fields || {};
  const whyChooseSection = currentData?.whyChooseSection?.fields || {};
  const whyOpsguruSection = currentData?.whyOpsguruSection?.fields || {};
  const serviceTiersSection = currentData?.serviceTiersSection;
  const keyFeaturesSection = currentData?.keyFeaturesSection;
  const ctaSection = currentData?.ctaSection?.fields;

  return (
    <div style={{ fontFamily: "TestSohne, sans-serif" }}>
      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-screen object-cover fixed z-[-1] overflow-hidden"
      >
        <source src="/assets/videos/mask.mp4" type="video/mp4" />
      </video>
      <div className="h-[135px]"></div>

      <section className="h-content w-screen max-md:pb-[90px]">
        <div className="md:pt-[98px] md:pb-[250px] mx-auto h-full px-8 w-full max-w-[1542px] flex flex-col items-start justify-center gap-y-[30px] max-md:gap-y-[38px] text-start text-white">
          <div className="max-w-[870px] flex flex-col items-start justify-center gap-y-[30px] max-md:gap-y-[38px]">
            {heroSection?.media?.fields?.file?.url && (
              <Image
                width={47}
                height={47}
                className="max-md:w-[41px] max-md:h-[44px] object-contain"
                src={`https:${heroSection.media.fields.file.url}`}
                alt="Solution Icon"
              />
            )}

            {heroSection?.heading && (
              <h1 className="text-[60px] max-md:text-[28px] leading-[135%] max-md:leading-[34px] font-[200] text-balance">
                {heroSection.heading}
              </h1>
            )}

            {heroSection?.description && (
              <div 
              style={{ fontFamily: "TestSöhne, sans-serif" }}
              className="max-w-[457px] text-[18px] max-md:text-[16px] leading-[26px] max-md:leading-[22px] mb-16 max-md:mb-[0] font-[300]">
                {formatTextWithBullets(heroSection.description)}
              </div>
            )}
          </div>
        </div>
      </section>
      <section
        id="solutionHorizontalCards"
        className="w-full xl:h-[550px] max-xl:h-content max-xl:py-[73px] overflow-hidden"
      >
        <div className="h-full mx-auto max-w-[1542px] px-8 lg:px-8 flex items-center">
          <div className="grid max-lg:gap-[55px] lg:gap-[160px] lg:grid-cols-[38%_minmax(0,1fr)] w-full">
            {/* LEFT (38% of container) */}
            <div className="space-y-[20px] lg:space-y-8 text-white">
              {whyChooseSection?.heading && (
                <h2 className="text-[28px] lg:text-[36px] leading-[135%] font-[300] break-words">
                  {whyChooseSection.heading}
                </h2>
              )}
              {(whyChooseSection?.description || whyChooseSection?.subdescription) && (
                <div className="font-[300] text-[16px] lg:text-[18px] leading-[150%] break-words [font-family:'Test_Söhne',sans-serif]">
                  {whyChooseSection?.description && formatTextWithBullets(whyChooseSection.description)}
                  {whyChooseSection?.subdescription && formatTextWithBullets(whyChooseSection.subdescription)}
                </div>
              )}
            </div>

            {/* RIGHT (bleeds to screen edge) */}
            {whyChooseSection?.childitem && (
              <>
                <div className="max-lg:hidden lg:mr-[-8px] min-w-0 overflow-hidden">
                  <HorizontalCardRailDark
                    cards={whyChooseSection.childitem}
                  />
                </div>

                <div className="lg:hidden min-w-0 overflow-hidden">
                  <HorizontalCardRailMobileDark
                    cards={whyChooseSection.childitem}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </section>
      {serviceTiersSection && (
        <ServiceTiersSection currentData={serviceTiersSection} ctaSection={ctaSection} />
      )}

      {keyFeaturesSection && (
        <KeyFeaturesSection currentData={keyFeaturesSection} />
      )}

      {whyOpsguruSection && (
        <section className="bg-white lg:h-[900px] max-lg:h-[1350px]  max-lg:py-0 lg:px-8 lg:pb-8">
          <div className="relative lg:rounded-[24px] pt-[70px] pb-[150px] md:py-[70px] !overflow-hidden h-full mx-auto max-w-[1760px] flex items-center max-lg:items-start max-lg:py-[108px]">
            {whyOpsguruSection?.banner?.fields?.file?.url && (
              <Image
                width={1920}
                height={100}
                className="max-lg:hidden absolute left-0 top-0 w-full h-full object-cover object-[100%_50%] md:object-[80%_50%] lg:rounded-[24px] z-[1]"
                src={`https:${whyOpsguruSection.banner.fields.file.url}`}
                alt="LightBulb Background"
              />
            )}

            {whyOpsguruSection?.mediaMobile?.fields?.file?.url && (
              <Image
                width={2230}
                height={1190}
                className="lg:hidden absolute left-0 top-0 w-full h-full object-cover object-[50%_70%] lg:rounded-[24px] z-[1] min-h-[1190px]"
                src={`https:${whyOpsguruSection.mediaMobile.fields.file.url}`}
                alt="LightBulb Background"
              />
            )}

            <div className="flex flex-col p-8  items-start gap-y-[36px] max-lg:gap-[28px] text-white z-[2] max-w-[622px]  md:ml-[11%]">
              {whyOpsguruSection?.media?.fields?.file?.url && (
                <Image
                  width={108}
                  height={108}
                  className="w-[108px] h-[108px] object-contain"
                  src={`https:${whyOpsguruSection.media.fields.file.url}`}
                  alt="AWS Award Background"
                />
              )}

              {whyOpsguruSection?.heading && (
                <h2 className="text-[60px] max-lg:text-[42px] leading-[135%] font-[300]">
                  {whyOpsguruSection.heading}
                </h2>
              )}
              
              {(whyOpsguruSection?.description || whyOpsguruSection?.subdescription) && (
                <div className="text-[16px] md:text-[16px] leading-tight md:leading-[125%]  max-w-[390px] font-[300] [font-family:'Test_Söhne',sans-serif]">
                  {whyOpsguruSection?.description && formatTextWithBullets(whyOpsguruSection.description)}
                  {whyOpsguruSection?.description && whyOpsguruSection?.subdescription && (
                    <>
                      <br />
                      <br />
                    </>
                  )}
                  {whyOpsguruSection?.subdescription && formatTextWithBullets(whyOpsguruSection.subdescription)}
                </div>
              )}

              {whyOpsguruSection?.url && whyOpsguruSection?.button && (
                <Link
                  className="group flex items-center gap-x-[12px] text-[16px] font-[300] leading-[120%]"
                  href={whyOpsguruSection.url}
                >
                  {whyOpsguruSection.button}

                  {/* Horizontal arrow swap (from right) */}
                  <span className="relative inline-block h-[13px] w-[14px] overflow-hidden">
                    <span className="absolute inset-0 flex transition-transform duration-300 ease-out group-hover:-translate-x-[14px] group-focus-visible:-translate-x-[14px] group-active:-translate-x-[14px] motion-reduce:transition-none motion-reduce:transform-none">
                      <Image
                        width={14}
                        height={13}
                        className="object-contain shrink-0"
                        src="/assets/images/arrow-right-white.png"
                        alt=""
                        aria-hidden="true"
                      />
                      <Image
                        width={14}
                        height={13}
                        className="object-contain shrink-0"
                        src="/assets/images/arrow-right-white.png"
                        alt=""
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </Link>
              )}
            </div>
          </div>
        </section>
      )}
      {ctaSection && (
        <section className="relative z-10 min-h-[82vh] flex items-center justify-center text-white">
          <div className="hidden md:block">
            <CtaSection data={ctaSection} />
          </div>
          <div className="block md:hidden">
            <CtaSectionMobile data={ctaSection} />
          </div>
        </section>
      )}
    </div>
  );
}


