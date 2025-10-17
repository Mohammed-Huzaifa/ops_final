"use client";

import Image from "next/image";
import React from "react";
import HorizontalCardRail from "../Shared/HorizontalCardRail";
import StickyCards from "../Shared/StickyCards";
import AISolutionsSection from "./AISolutions";
import StickyCardsMobile from "../Shared/StickyCardsMobile";
import { useCountry } from "../../contexts/CountryContext";
import CtaSection from "../Home02/CtaSection";
import CtaSectionMobile from "../Home02/mobile/CtaSection.mobile";

// Function to convert YouTube URL to embed URL
function getYouTubeEmbedUrl(url) {
  if (!url) return null;

  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/watch\?.*v=([^&\n?#]+)/,
    /youtube\.com\/shorts\/([^&\n?#]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
  }

  return null;
}

// Function to check if URL is a YouTube Short
function isYouTubeShort(url) {
  if (!url) return false;
  return /youtube\.com\/shorts\//.test(url);
}

export default function AgenticAIPage({ currentData }) {
  const { country } = useCountry();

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
      <div className="h-[135px]"></div>
      <section className="h-content w-screen mb-[150px] max-md:mb-[140px]">
        <div className="mx-auto h-full px-8 w-full max-w-[1542px] flex flex-col items-start justify-center md:justify-start md:pt-[100px] gap-y-[30px] text-start text-white">
          <div className="max-w-[970px] flex flex-col items-start justify-center gap-y-[30px] max-md:gap-y-[38px]">
            <Image
              width={52}
              height={52}
              className="max-md:w-[41px] max-md:h-[44px] object-contain"
              src={`https:${currentData.heroSection.fields.media.fields.file.url}`}
              alt="AgenticAI Icon"
            />

            {/* Heading → font-light */}
            <h1
              style={{ fontFamily: "TestSohne, sans-serif" }}
              className="text-[60px] max-md:text-[28px] leading-[135%] max-md:leading-[34px] font-[200] text-balance"
            >
              {currentData.heroSection.fields.heading}
            </h1>

            {/* Subheading → font-medium */}
            <p className="max-w-[886px] text-[16px] max-md:text-[16px] leading-[26px] max-md:leading-[22px] mb-[50px] max-md:mb-[38px] font-[300]">
              {currentData.heroSection.fields.description}
            </p>

            <button
              type="button"
              onClick={() => {
                const el = document.getElementById("agenticAiStickyCards");
                if (!el) return;
                const HEADER_OFFSET = 0; // px
                const y =
                  el.getBoundingClientRect().top +
                  window.pageYOffset -
                  HEADER_OFFSET;
                window.scrollTo({ top: y, behavior: "smooth" });
              }}
              className="group flex items-center gap-x-[12px] text-[16px] font-[200] leading-[120%]"
              style={{ fontFamily: "TestSohne, sans-serif" }}
            >
              {currentData.heroSection.fields.button}

              <span className="relative inline-block h-[13px] w-[14px] overflow-hidden">
                <span className="absolute inset-0 flex flex-col translate-y-[-13px] transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 group-active:translate-y-0 motion-reduce:transition-none motion-reduce:transform-none">
                  <Image
                    width={14}
                    height={13}
                    className="object-contain rotate-[90deg] shrink-0"
                    src="/assets/images/arrow-right-white.png"
                    alt=""
                    aria-hidden="true"
                  />
                  <Image
                    width={14}
                    height={13}
                    className="object-contain rotate-[90deg] shrink-0"
                    src="/assets/images/arrow-right-white.png"
                    alt=""
                    aria-hidden="true"
                  />
                </span>
              </span>
            </button>
          </div>
        </div>
      </section>

      <section
        id="agenticAiStickyCards"
        className="relative z-10 min-h-[700px] flex items-center justify-center text-white"
      >
        <StickyCards
          isWide={true}
          className="max-lg:hidden"
          description={currentData.ourApproachSection.fields.description}
          heading={currentData.ourApproachSection.fields.heading}
          cards={currentData.ourApproachSection.fields.childItems}
        />
        <StickyCardsMobile
          className="lg:hidden"
          description={currentData.ourApproachSection.fields.description}
          heading={currentData.ourApproachSection.fields.heading}
          cards={currentData.ourApproachSection.fields.childItems}
        />
      </section>

      <AISolutionsSection
        locale={country}
        currentData={currentData.aiSolutionsSection}
      />

      <section className="w-full md:h-[600px] max-md:h-content max-md:py-[60px] bg-white">
        <div className="h-full mx-auto max-w-[1368px] px-8 lg:px-8 flex flex-col justify-center items-center max-md:items-start gap-y-[106px] max-md:gap-y-[36px] text-center max-md:text-start">
          <div>
            {/* Heading → font-light */}
            <h2
              style={{ fontFamily: "TestSohne, sans-serif" }}
              className="text-[#120F3F] text-[36px] max-md:text-[28px] leading-[135%] font-[200] max-w-[880px] mb-[30px] max-md:mb-[20px] color-[#120F3F]"
            >
              {currentData.whyChooseSection.fields.heading}
            </h2>

            {/* Subheading → font-medium */}
            <p className="text-[16px] md:text-[20px] font-[300] leading-[150%] max-md:leading-[22px]">
              {currentData.whyChooseSection.fields.description}
            </p>
          </div>

          <div className="w-full flex max-md:flex-col flex-wrap gap-x-[78px] gap-y-[106px] max-md:gap-[36px] items-start">
            {currentData.whyChooseSection.fields.childItems.map(
              (item, index) => (
                <div
                  key={index}
                  className="w-[calc(50%_-_39px)] max-md:w-full flex max-md:flex-col gap-x-[36px] items-start"
                >
                  <Image
                    width={50}
                    height={50}
                    className="object-contain w-[50px] max-md:w-[40px] h-[50px] max-md:h-[40px] max-md:mb-[14px]"
                    src={`https:${item.fields.media.fields.file.url}`}
                    alt="Service Icon"
                  />

                  <div className="items-start text-start w-full flex flex-col gap-y-[35px] max-md:gap-y-[10px]">
                    {/* Heading → font-light */}
                    <p
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                      className="text-[24px] max-md:text-[20px] leading-[28px] font-[400]"
                    >
                      {item.fields.heading}
                    </p>

                    {/* Subheading → font-medium */}
                    <p className="font-[300] text-[16px] max-md:text-[16px] leading-[150%]">
                      {item.fields.description}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section className="w-full lg:h-[600px] max-lg:content max-lg:py-[50px] bg-white">
        <div className="h-full mx-auto max-w-[1542px] px-8 lg:px-8 flex flex-col justify-center items-center max-lg:items-start text-center max-lg:text-start">
          {/* Heading → font-light */}
          <h2
            style={{ fontFamily: "TestSohne, sans-serif" }}
            className="text-[#120F3F] text-[36px] max-lg:text-[28px] leading-[135%] max-lg:leading-[34px] font-light max-w-[880px] mb-[30px] max-lg:mb-5 color-[#120F3F]"
          >
            {currentData.successSection.fields.heading}
          </h2>

          {/* Subheading → font-medium */}
          <p className="font-[300] text-[20px] max-lg:text-[16px] leading-[34px] max-lg:leading-[22px] mb-[60px] max-lg:mb-10">
            {currentData.successSection.fields.description}
          </p>

          <div className="w-full flex max-lg:flex-col items-stretch justify-between gap-[64px] max-lg:gap-[38px]">
            {currentData.successSection.fields.childItems.map((item, index) => (
              <div
                key={index}
                className="w-1/3 max-lg:w-full flex flex-col items-start h-full"
              >
                <span
                  className="relative px-[18px] max-lg:px-[15px] py-[6px] max-lg:py-[4px] text-[16px] leading-[30px] max-lg:leading-[25px] mb-[26px] max-lg:mb-[18px]"
                  style={{
                    borderRadius: "26px",
                    border: "1.273px solid #F2F2F2",
                    background: "rgba(0, 0, 0, 0.00)",
                    boxShadow:
                      "0 5.091px 10.183px 0 rgba(0, 0, 0, 0.03), 6.364px 6.364px 10.183px 0 rgba(0, 0, 0, 0.05) inset",
                  }}
                >
                  <span className="!z-[2]">{item.fields.subheading}</span>
                </span>

                {/* Heading → font-light */}
                <div
                  style={{ fontFamily: "TestSohne, sans-serif" }}
                  className="text-[20px] md:text-[28px] font-[400] md:font-[200] leading-[135%] text-left text-[#141414] md:mb-[36px] min-h-[77px] max-lg:min-h-[40px]"
                >
                  {item.fields.heading}
                </div>

                {/* Subheading → font-medium */}
                <p className="font-[300] text-left text-[16px] leading-[150%] flex-grow mt-auto">
                  {item.fields.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      {currentData.videoSection && (
        <section className="w-screen lg:px-[20%] max-md:h-auto py-16 bg-white overflow-x-clip">
          <div className="md:h-full max-md:h-auto items-center mx-auto max-w-[1542px] px-8 lg:px-8 flex flex-col justify-center gap-y-[54px] max-md:gap-y-[36px]">
            {/* Display videos - handle single video (both) or two videos (first desktop, second mobile) */}
            <div className="w-full flex flex-col gap-[54px] max-md:gap-[36px]">
              {currentData.videoSection
                .slice(0, 2)
                .map((videoEntry, index) => {
                  const video = videoEntry.fields;
                  const hasTwoVideos = currentData.videoSection.length >= 2;
                  const isDesktopVideo = index === 0;
                  const isMobileVideo = index === 1;
                  
                  // If only one video, show on both desktop and mobile
                  // If two videos, first for desktop, second for mobile
                  const visibilityClass = hasTwoVideos 
                    ? (isDesktopVideo ? 'max-md:hidden' : 'md:hidden')
                    : '';
                  
                  return (
                    <div 
                      key={videoEntry.sys.id || index} 
                      className={`w-full ${visibilityClass}`}
                    >
                      {/* Check if heading is a YouTube URL */}
                      {video?.heading && getYouTubeEmbedUrl(video.heading) ? (
                        <div className="w-full">
                          <div
                            className="relative w-full"
                            style={{ 
                              paddingBottom: isYouTubeShort(video.heading) ? "177.78%" : "56.25%" 
                            }}
                          >
                            <iframe
                              src={getYouTubeEmbedUrl(video.heading)}
                              title="YouTube video"
                              frameBorder="0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="absolute top-0 left-0 w-full h-full rounded-[2rem]"
                            />
                          </div>
                        </div>
                      ) : (
                        <h3 className="text-[#120F3F] text-[36px] max-md:text-[28px] leading-[135%] max-md:leading-[34px] font-[300]">
                          {video?.heading || `Video ${index + 1}`}
                        </h3>
                      )}
                      
                      {/* Video description */}
                      {video?.description && (
                        <p className="text-[18px] leading-[150%] font-[300] mt-4 text-center">
                          {video.description}
                        </p>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section className="relative z-10 min-h-[82vh] flex items-center justify-center text-white">
        <div className="hidden md:block">
          <CtaSection data={currentData.ctaSection?.fields} />
        </div>
        <div className="block md:hidden">
          <CtaSectionMobile data={currentData.ctaSection?.fields} />
        </div>
      </section>
    </div>
  );
}
