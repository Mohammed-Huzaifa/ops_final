"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, useMemo } from "react";
import HorizontalCardRail from "../Shared/HorizontalCardRail";
import StickyCards from "../Shared/StickyCards";
import StickyCardsMobile from "../Shared/StickyCardsMobile";
import HorizontalCardRailMobile from "../Shared/HorizontalCardRailMobile";
import CtaSection from "../Home02/CtaSection";
import CtaSectionMobile from "../Home02/mobile/CtaSection.mobile";

export default function Partners({ currentData }) {
  // Dynamic height state for service headings
  const [headingHeight, setHeadingHeight] = useState('auto');
  const headingRefs = useRef([]);

  // Safety checks to prevent undefined errors
  if (!currentData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Loading...</h1>
          <p className="text-white/70">
            Please wait while we load the partner information.
          </p>
        </div>
      </div>
    );
  }

  const {
    heroSection = {},
    verticalCardsSection = {},
    serviceSection = {},
    horizontalCardsSection = {},
    ctaSection = {},
  } = currentData;

  const heroFields = heroSection?.fields || {};
  const verticalFields = verticalCardsSection?.fields || {};
  const serviceFields = serviceSection?.fields || {};
  const horizontalFields = horizontalCardsSection?.fields || {};
  const ctaFields = ctaSection?.fields || {};

  // Calculate max height for service headings
  useLayoutEffect(() => {
    if (headingRefs.current.length > 0) {
      const heights = headingRefs.current
        .filter(ref => ref !== null)
        .map(ref => ref.offsetHeight);
      
      if (heights.length > 0) {
        const maxHeight = Math.max(...heights);
        setHeadingHeight(`${maxHeight}px`);
      }
    }
  }, [serviceFields?.childitem]);

  return (
    <div>
      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-screen object-cover fixed z-[-1] overflow-hidden"
      >
        <source src="/assets/videos/mask.mp4" type="video/mp4" />
      </video>
      <div className="h-[100px] bg-white"></div>
      <section className="relative h-content w-screen">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover"
        >
          <source
            src="/assets/videos/OpsGuru-BigBrain_particles_v1_white_bg.mp4"
            type="video/mp4"
          />
        </video>
        <div className="relative h-full max-md:pt-[60px] px-8 max-w-[1120px] mx-auto max-md:min-h-screen pb-[156px] flex flex-col items-center justify-center md:justify-start md:pt-[66px] gap-y-[35px] max-md:gap-y-[38px] text-center text-black">
          {heroFields?.mediaItems[0].fields.file.url && (
            <Image
              width={228}
              height={80}
              className="w-[230px] max-md:w-[150px] h-auto object-contain"
              src={`https:${heroFields.mediaItems[0].fields.file.url}`}
              alt="Partner Logo"
            />
          )}

          <h1
            style={{ fontFamily: "TestSohne, sans-serif" }}
            className="text-[28px] md:text-[60px] leading-[135%] font-[200] max-md:max-w-[337px]"
          >
            {heroFields?.heading || "Partner"}
          </h1>

          {heroFields?.description && (
            <p
              style={{ fontFamily: "TestSöhne, sans-serif" }}
              className="text-[16px] font-[300] leading-[26px] max-w-[534px] max-md:mt-[-16px]"
            >
              {heroFields.description}
            </p>
          )}

          {heroFields?.ctaText && (
            <button
              style={{ fontFamily: "TestSohne, sans-serif" }}
              className="group flex items-center gap-x-[10px] text-[16px] font-[200] leading-[120%]"
              onClick={() => {
                const el = document.getElementById("partnersStickyCards");
                if (!el) return;
                const HEADER_OFFSET = 0; // adjust to your sticky header height
                const y =
                  el.getBoundingClientRect().top +
                  window.pageYOffset -
                  HEADER_OFFSET;
                window.scrollTo({ top: y, behavior: "smooth" });
              }}
            >
              {heroFields.ctaText}
              <span className="relative h-[13px] w-[14px] overflow-hidden">
                {/* Stack of two arrows slides up on hover/focus/active */}
                <span className="absolute inset-0 flex flex-col transition-transform duration-300 ease-out group-hover:-translate-y-[15px] group-focus-visible:-translate-y-[15px] group-active:-translate-y-[15px]">
                  <Image
                    width={14}
                    height={13}
                    className="object-contain rotate-[90deg] shrink-0"
                    src="/assets/images/arrow-right.png"
                    alt="Arrow Down"
                    aria-hidden="true"
                  />
                  <Image
                    width={14}
                    height={13}
                    className="object-contain rotate-[90deg] shrink-0"
                    src="/assets/images/arrow-right.png"
                    alt="Arrow Down (hover)"
                    aria-hidden="true"
                  />
                </span>
              </span>
            </button>
          )}
        </div>
      </section>

      <section
        id="partnersStickyCards"
        className="relative z-10 md:min-h-screen min-h-screen flex items-center justify-center text-white"
      >
        <StickyCards
          isWide={true}
          className="max-lg:hidden"
          heading={verticalFields?.heading}
          cards={verticalFields?.childitem || []}
        />
        <StickyCardsMobile className="lg:hidden"
          heading={verticalFields?.heading}
          cards={verticalFields?.childitem || []}
        />
      </section>

      <section className="w-full lg:h-[800px] max-lg:py-16 max-md:h-content bg-white">
        <div className="h-full mx-auto max-w-[1368px] px-8 flex flex-col justify-center items-center max-md:items-start gap-y-[106px] max-md:gap-y-[36px] text-center">
          <h2
            style={{ fontFamily: "TestSohne, sans-serif" }}
            className="text-[28px] md:text-[36px] max-md:text-start leading-[135%] font-[200] max-w-[880px]"
          >
            {serviceFields?.heading || "Services"}
          </h2>

          {serviceFields?.description && (
            <p className="max-lg:font-[300] border text-[16px] leading-[150%] md:hidden text-start">
              {serviceFields.description}
            </p>
          )}

          <div className="w-full flex max-md:flex-col flex-wrap gap-x-[78px] gap-y-[106px] max-md:gap-[38px] items-start">
            {(serviceFields?.childitem || []).map((item, index) => {
              const itemFields = item?.fields || {};
              const itemCount = (serviceFields?.childitem || []).length;
              
              // Determine column width based on item count
              let columnClass = "max-md:w-full flex max-md:flex-col gap-x-[36px] max-md:gap-[14px] items-start";
              
              if (itemCount === 1) {
                columnClass = "w-full max-w-[500px] mx-auto max-md:w-full flex max-md:flex-col gap-x-[36px] max-md:gap-[14px] items-start";
              } else if (itemCount === 3) {
                columnClass = "w-[calc(33.333%_-_52px)] max-md:w-full flex max-md:flex-col gap-x-[36px] max-md:gap-[14px] items-start";
              } else {
                // Default 2-column layout
                columnClass = "w-[calc(50%_-_39px)] max-md:w-full flex max-md:flex-col gap-x-[36px] max-md:gap-[14px] items-start";
              }
              
              return (
                <div
                  key={index}
                  className={columnClass}
                >
                  {itemFields?.media?.fields?.file?.url && (
                    <Image
                      width={50}
                      height={50}
                      className="object-contain w-[50px] max-md:w-[40px] h-[50px] max-md:h-[40px]"
                      src={`https:${itemFields.media.fields.file.url}`}
                      alt="Service Icon"
                    />
                  )}

                  <div className="items-start text-start w-full flex flex-col gap-y-[35px] max-md:gap-y-[10px]">
                    <p
                      ref={el => headingRefs.current[index] = el}
                      style={{ 
                        fontFamily: "TestSohne, sans-serif",
                        minHeight: headingHeight 
                      }}
                      className="text-[24px] max-md:text-[20px] leading-[24px] max-md:leading-[28px] font-[400]"
                    >
                      {itemFields?.heading || "Service"}
                    </p>

                    <p
                      style={{ fontFamily: "TestSöhne, sans-serif" }}
                      className="max-lg:font-[300] text-[16px] max-md:text-[16px] leading-[150%]"
                    >
                      {itemFields?.description || ""}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {horizontalFields?.heading && (
        <section className="w-full bg-white overflow-x-clip max-lg:overflow-hidden max-lg:py-10 lg:h-[750px]">
          <div className="h-full mx-auto max-w-[1542px] px-8 lg:px-8 flex">
            <div className="grid items-center lg:grid-cols-[38%_minmax(0,1fr)] w-full max-lg:gap-[22px] lg:gap-[160px] min-w-0">
              <div className="space-y-5 lg:space-y-8 max-w-[620px]">
                {/* Heading → font-light */}
                <h2
                  style={{ fontFamily: "TestSohne, sans-serif" }}
                  className="font-[200] leading-[135%] text-[28px] lg:text-[42px] break-words"
                >
                  {horizontalFields?.heading || "Our Services"}
                  <br />
                  {horizontalFields?.subheading || ""}
                </h2>
                <p className="max-lg:font-[300] text-[16px] lg:text-[20px] leading-[1.4] break-words">
                  {horizontalFields?.description || ""}
                </p>
              </div>

              <div className="max-lg:hidden lg:mr-[calc(50%-50vw)] min-w-0">
                <HorizontalCardRail cards={horizontalFields?.childitem || []} />
              </div>

              <div className="lg:hidden min-w-0">
                <HorizontalCardRailMobile
                  cards={horizontalFields?.childitem || []}
                />
              </div>
            </div>
          </div>
        </section>
      )}
      <div className="relative z-10 w-full min-h-[82vh] flex items-center justify-center">
        <div className="hidden md:block">
          <CtaSection data={ctaFields} />
        </div>
        <div className="block md:hidden">
          <CtaSectionMobile data={ctaFields} />
        </div>
      </div>
    </div>
  );
}
