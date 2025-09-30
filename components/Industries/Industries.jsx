"use client";

import Image from "next/image";
import HorizontalCardRail from "../Shared/HorizontalCardRail";
import Link from "next/link";
import HorizontalCardRailMobile from "../Shared/HorizontalCardRailMobile";
import { useEffect, useState } from "react";
import CtaSection from "../Home02/CtaSection";
import CtaSectionMobile from "../Home02/mobile/CtaSection.mobile";

export default function Industries({ currentData }) {
  const [smallDesktop, setSmallDesktop] = useState(false);
  const [mobile, setMobile] = useState(false);

  console.log("INDUSTRIES currentData:", currentData);

  useEffect(() => {
    const handleResize = () => {
      setSmallDesktop(window.innerWidth < 1200);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Safety check for required data structure
  if (!currentData?.hero?.fields) {
    return <div>Loading...</div>;
  }

  const heroFields = currentData.hero.fields;
  const cardsSection = currentData.cardsSection?.fields;
  const sections = currentData.sections || [];
  const caseStudies = currentData.caseStudies?.fields;
  const ctaSection = currentData.ctaSection?.fields;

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
      <div className="h-[135px] bg-white"></div>

      {/* Hero Section */}
      <section className="relative max-md:py-[90px] w-screen min-h-[75vh] flex items-center justify-center">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="max-md:mt-[-90px] absolute w-full h-full object-cover z-[-1]"
        >
          <source
            src="/assets/videos/OpsGuru-BigBrain_particles_v1_white_bg.mp4"
            type="video/mp4"
          />
        </video>
        <div className="h-full px-8 max-w-[1025px] mx-auto flex flex-col items-center justify-center md:justify-start md:pt-[46px] md:pb-[130px] gap-y-[35px] text-center text-black">
          <h1 className="text-[60px] max-md:text-[28px] font-[300] max-md:font-[400] leading-[135%] max-md:leading-[34px] max-md:w-[323px] text-black">
            {heroFields.heading || ""}
          </h1>

          <p
            style={{ fontFamily: "TestSöhne, sans-serif" }}
            className="text-[16px] leading-[150%] font-[300]"
          >
            {heroFields.subheading?.content?.[0]?.content?.[0]?.value || ""}
          </p>

          {heroFields.ctaLabel && (
            <button
              className="group flex items-center gap-x-[10px] text-[16px] font-[300] leading-[120%]"
              onClick={() => {
                const el = document.getElementById("industriesHorizontalCards");
                if (!el) return;
                const HEADER_OFFSET = 135;
                const y =
                  el.getBoundingClientRect().top +
                  window.pageYOffset -
                  HEADER_OFFSET;
                window.scrollTo({ top: y, behavior: "smooth" });
              }}
            >
              {heroFields.ctaLabel}
              <span className="relative h-[13px] w-[14px] overflow-hidden">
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

      {/* Cards Section */}
      {cardsSection && (
        <section
          id="industriesHorizontalCards"
          className="w-full xl:h-[550px] max-xl:h-content max-xl:py-[50px] bg-white overflow-x-clip max-lg:overflow-hidden"
        >
          <div className="h-full mx-auto max-w-[1542px] px-8 lg:px-8 flex">
            <div className="grid items-center lg:grid-cols-[38%_minmax(0,1fr)] w-full max-lg:gap-[22px] lg:gap-[160px] min-w-0">
              <div className="space-y-6 lg:space-y-8 max-w-[620px]">
                <h2 className="lg:text-[#120F3F] text-[28px] lg:text-[36px] leading-[135%] font-[300] break-words">
                  {cardsSection.heading || ""}
                  {cardsSection.subheading && (
                    <>
                      <br />
                      {cardsSection.subheading}
                    </>
                  )}
                </h2>

                {cardsSection.description && (
                  <p className="font-[500] text-[18px] leading-[1.4] break-words">
                    {cardsSection.description}
                  </p>
                )}
              </div>

              {cardsSection.childitem && cardsSection.childitem.length > 0 && (
                <>
                  <div className="max-lg:hidden lg:mr-[calc(50%-50vw)] min-w-0">
                    <HorizontalCardRail cards={cardsSection.childitem} />
                  </div>
                  <div className="lg:hidden min-w-0">
                    <HorizontalCardRailMobile cards={cardsSection.childitem} />
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {/* First Section - Clear Path */}
      {sections[0]?.fields && (
        <section className="w-screen md:h-[600px] max-md:h-content max-md:py-16 bg-white overflow-x-clip">
          <div className="h-full items-center mx-auto max-w-[1542px] px-8 lg:px-8 flex flex-col justify-center gap-y-[54px] max-md:gap-y-[36px]">
            <div className="w-full flex max-md:flex-col gap-[90px] max-md:gap-[20px] items-start justify-between">
              <h3 className="text-[#120F3F] text-[36px] max-md:text-[28px] leading-[135%] max-md:leading-[34px] font-[300] w-[42%] max-md:w-full">
                {sections[0].fields.heading || ""}
              </h3>

              {sections[0].fields.description && (
                <p
                  style={{ fontFamily: "TestSöhne, sans-serif" }}
                  className="font-[300] w-[58%] max-md:w-full text-[18px] leading-[150%]"
                >
                  {sections[0].fields.description}
                </p>
              )}
            </div>

            {sections[0].fields.childitem &&
              sections[0].fields.childitem.length > 0 && (
                <div className="w-full flex items-start justify-between space-x-[44px] max-md:flex-col max-md:space-x-0 max-md:gap-y-[36px]">
                  {sections[0].fields.childitem.map((item, index) => (
                    <div
                      className="flex flex-col items-start gap-y-[32px] max-md:gap-y-[10px] w-1/3 max-md:w-full"
                      key={index}
                    >
                      {item.fields?.media?.fields?.file?.url && (
                        <Image
                          width={50}
                          height={50}
                          className="object-contain max-md:mb-[4px] max-md:w-[40px] max-md:h-[40px]"
                          src={`https:${item.fields.media.fields.file.url}`}
                          alt={item.fields.heading || ""}
                        />
                      )}

                      <div className="text-[18px] md:text-[24px] leading-[135%] font-[400]">
                        {item.fields?.heading || ""}
                      </div>

                      {item.fields?.description && (
                        <p
                          style={{ fontFamily: "TestSöhne, sans-serif" }}
                          className="font-[300] text-[16px] leading-[150%]"
                        >
                          {item.fields.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
          </div>
        </section>
      )}

      {/* Second Section - Empowering Business */}
      {sections[1]?.fields && (
        <section className="w-screen lg:h-[600px] max-lg:h-content max-lg:py-16 lg:pb-16 bg-white ">
          <div className="h-full items-center mx-auto max-w-[1542px] px-8 md:px-8 flex max-md:flex-col justify-between gap-x-[130px] max-md:gap-[36px] max-lg:gap-[48px]">
            {sections[1].fields.media?.fields?.file?.url && (
              <Image
                width={689}
                height={663}
                className="rounded-[24px] object-cover w-[45%] max-w-[689px] max-md:w-full max-md:max-w-full aspect-[53/51]"
                src={`https:${sections[1].fields.media.fields.file.url}`}
                alt={sections[1].fields.heading || ""}
              />
            )}

            <div className="flex flex-col items-start gap-y-[96px] w-full md:w-1/2  max-md:gap-y-[20px] max-lg:gap-y-[36px]">
              <h3 className="text-[#120F3F] text-[36px] max-lg:text-[28px] leading-[135%] max-lg:leading-[34px] font-[300]">
                {sections[1].fields.heading || ""}
              </h3>

              {sections[1].fields.description && (
                <div
                  style={{ fontFamily: "TestSöhne, sans-serif" }}
                  className="text-[18px]  max-lg:text-[16px] leading-[150%] max-lg:leading-[22px] font-[300]"
                  dangerouslySetInnerHTML={{
                    __html: sections[1].fields.description,
                  }}
                />
              )}
            </div>
          </div>
        </section>
      )}
      {/* Case Studies Section - Only render if exists */}
      {caseStudies &&
        caseStudies.childItems &&
        caseStudies.childItems.length > 0 && (
          <section className="w-screen md:h-[808px] max-md:h-content max-lg:py-16 bg-white">
            <div className="h-full mx-auto max-w-[1542px] px-8 lg:px-8 flex flex-col gap-y-[38px] max-md:gap-[20px]">
              <h3 className="text-[36px] max-md:text-[28px] leading-[135%] max-md:leading-[34px] font-[300]">
                {caseStudies.heading || "Case Studies"}
              </h3>

              {caseStudies.description && (
                <p className="font-[300] md:hidden max-md:text-[16px] leading-[150%] mb-4">
                  {caseStudies.description}
                </p>
              )}

              {caseStudies.url && caseStudies.button && (
                <Link
                  href={caseStudies.url}
                  className="group max-md:hidden self-end text-[16px] font-[300] leading-[120%] flex items-center"
                >
                  {caseStudies.button}

                  <span className="relative ml-2 mt-[2px] h-[24px] w-[24px] overflow-hidden inline-block">
                    <span className="absolute inset-0 flex translate-x-[-24px] transition-transform duration-300 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 group-active:translate-x-0 motion-reduce:transition-none motion-reduce:transform-none">
                      <Image
                        width={24}
                        height={24}
                        className="object-contain shrink-0"
                        src="/assets/images/mdi-light_arrow-up.svg"
                        alt="Arrow Right (hover)"
                        aria-hidden="true"
                      />
                      <Image
                        width={24}
                        height={24}
                        className="object-contain shrink-0"
                        src="/assets/images/mdi-light_arrow-up.svg"
                        alt="Arrow Right"
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </Link>
              )}
              <div className="flex max-md:flex-col items-center gap-x-[40px] max-md:gap-[36px]">
                {caseStudies.childItems
                  .slice(0, smallDesktop && !mobile ? 2 : 3)
                  .map((item, index) => {
                    if (!item.fields) return null;

                    return (
                      <div
                        key={index}
                        className={`${
                          smallDesktop ? "w-1/2 max-md:w-full" : "w-1/3"
                        } flex flex-col`}
                      >
                        <div className="rounded-[32px] overflow-hidden relative w-full flex items-center justify-center aspect-[151/85] mb-[18px]">
                          {item.fields.media?.fields?.file?.url && (
                            <Image
                              width={469}
                              height={264}
                              className="absolute w-full h-full object-cover z-[0]"
                              src={`https:${item.fields.media.fields.file.url}`}
                              alt="Case Background"
                            />
                          )}

                          <p
                            className="text-[24px] max-sm:text-[18px] leading-[44px] max-sm:leading-[28px] text-white z-[21] max-w-[80%] md:max-h-[80%]"
                            style={{
                              display: !mobile && "-webkit-box",
                              WebkitBoxOrient: !mobile && "vertical",
                              WebkitLineClamp: !mobile && 3,
                              overflow: !mobile && "hidden",
                            }}
                          >
                            {item.fields.heading || ""}
                          </p>
                        </div>

                        {item.fields.description && (
                          <p
                            className="text-[16px] max-sm:text-[14px] leading-[30px] max-md:leading-[22px] md:h-[127px] mb-[18px]"
                            style={{
                              display: !mobile && "-webkit-box",
                              WebkitBoxOrient: !mobile && "vertical",
                              WebkitLineClamp: !mobile && 4,
                              overflow: !mobile && "hidden",
                            }}
                          >
                            {item.fields.description}
                          </p>
                        )}
                        <div
                          className="w-full h-[2px] mb-6"
                          style={{
                            background:
                              "linear-gradient(270deg, #59B3E4 0%, #120F3F 100%)",
                          }}
                        />

                        <div className="flex flex-wrap items-center gap-[12px] justify-between">
                          <div className="flex flex-wrap items-center gap-[12px]">
                            {item.fields.industriesList?.industries?.map(
                              (industry, i) => (
                                <Link
                                  key={i}
                                  href={`/industries${industry.url || "#"}`}
                                  className="px-[10.5px] max-md:px-[9.5px] h-[22.5px] max-md:h-[21px] leading-[22.5px] max-md:leading-[21px] text-[9px] max-md:text-[10px] font-[300] text-center"
                                  style={{
                                    borderRadius: "20px",
                                    border: "1px solid #F2F2F2",
                                    background: "rgba(0, 0, 0, 0.00)",
                                    boxShadow:
                                      "0 4px 8px 0 rgba(0, 0, 0, 0.03), 5px 5px 8px 0 rgba(0, 0, 0, 0.05) inset",
                                  }}
                                >
                                  {industry.heading || ""}
                                </Link>
                              )
                            ) || []}
                          </div>

                          {item.fields.url && (
                            <Link
                              href={item.fields.url}
                              className="group flex items-center gap-x-[8px] text-[16px] leading-[120%] font-[300]"
                            >
                              <span className="max-lg:hidden">
                                {item.fields.button || "Learn more"}
                              </span>

                              <span className="relative ml-1 mt-[2px] inline-block overflow-hidden h-[24px] w-[24px] max-sm:h-[17px] max-sm:w-[17px]">
                                <span className="absolute inset-0 flex translate-x-[-24px] max-sm:translate-x-[-17px] transition-transform duration-300 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 group-active:translate-x-0 motion-reduce:transition-none motion-reduce:transform-none">
                                  <Image
                                    width={24}
                                    height={24}
                                    className="object-contain shrink-0 max-sm:w-[17px] max-sm:h-[17px]"
                                    src="/assets/images/mdi-light_arrow-up.svg"
                                    alt=""
                                    aria-hidden="true"
                                  />
                                  <Image
                                    width={24}
                                    height={24}
                                    className="object-contain shrink-0 max-sm:w-[17px] max-sm:h-[17px]"
                                    src="/assets/images/mdi-light_arrow-up.svg"
                                    alt=""
                                    aria-hidden="true"
                                  />
                                </span>
                              </span>
                            </Link>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>

              {caseStudies.url && caseStudies.button && (
                <Link
                  href={caseStudies.url}
                  className="md:hidden mt-4 self-end text-[16px] font-[300] leading-[120%] flex items-center"
                >
                  {caseStudies.button}
                  <Image
                    width={24}
                    height={24}
                    className="object-contain mt-[2px] ml-2"
                    src={`/assets/images/mdi-light_arrow-up.svg`}
                    alt="Arrow Right"
                  />
                </Link>
              )}
            </div>
          </section>
        )}
      {/* CTA Section - Only render if exists */}
      {currentData.ctaSection?.fields && (
        <div className="relative min-h-[82vh] flex items-center justify-center z-10 w-full">
          <div className="hidden md:block">
            <CtaSection data={currentData.ctaSection?.fields} />
          </div>
          <div className="block md:hidden">
            <CtaSectionMobile data={currentData.ctaSection?.fields} />
          </div>
        </div>
      )}
    </div>
  );
}
