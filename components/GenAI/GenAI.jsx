"use client"

import Image from "next/image"
import React from "react"
import HorizontalCardRail from "../Shared/HorizontalCardRail"
import StickyCards from "../Shared/StickyCards"
import StickyCardsMobile from "../Shared/StickyCardsMobile"
import HorizontalCardRailMobile from "../Shared/HorizontalCardRailMobile"
import CtaSection from "../Home02/CtaSection"
import CtaSectionMobile from "../Home02/mobile/CtaSection.mobile"

export default function GenAIPage({
    currentData
}) {

    return (
        <div style={{ fontFamily: "TestSohne, sans-serif" }}>
            <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-screen object-cover fixed z-[-1]"
            >
                <source src="/assets/videos/OpsGuru-BigBrain_full-loop_v1.mp4" type="video/mp4" />
            </video>
            <div className="h-[135px]"></div>
            <section className="h-content w-screen mb-[220px] max-md:mb-[140px] max-md:py-[90px]">
                <div className="md:pt-[98px] mx-auto h-full px-8 w-full max-w-[1542px] flex flex-col items-start justify-center gap-y-[30px] text-start text-white">
                    <div className="max-w-[970px] flex flex-col items-start justify-center gap-y-[30px]">
                        <Image
                            width={52}
                            height={52}
                            className="object-contain max-md:w-[41px] max-md:h-[44px]"
                            src={`https:${currentData.heroSection.fields.media.fields.file.url}`}
                            alt="GenAI Icon"
                        />

                        {/* Heading → font-light */}
                        <h1 className="text-[60px] max-md:text-[28px] leading-[68px] max-md:leading-[34px] font-[200] text-balance">
                            {currentData.heroSection.fields.heading}
                        </h1>

                        {/* Subheading/description → font-medium */}
                        <p className="max-w-[886px] text-[18px] max-md:text-[16px] leading-[26px] max-md:leading-[22px] mb-16 max-md:mb-[38px] font-[300] [font-family:'Test_Söhne',sans-serif]">
                            {currentData.heroSection.fields.description}
                            <br /><br />
                            {currentData.heroSection.fields.subdescription}
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                const el = document.getElementById("genAiStickyCards");
                                if (!el) return;
                                const HEADER_OFFSET = 0; // px
                                const y = el.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET;
                                window.scrollTo({ top: y, behavior: "smooth" });
                            }}
                            className="group flex items-center gap-x-[12px] text-[16px] font-[300] leading-[120%]"
                        >
                            {currentData.heroSection.fields.button}

                            {/* Vertical arrow swap (enters from top) */}
                            <span className="relative inline-block h-[13px] w-[14px] overflow-hidden">
                                <span className="absolute inset-0 flex flex-col translate-y-[-13px] transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 group-active:translate-y-0 motion-reduce:transition-none motion-reduce:transform-none">
                                    {/* TOP (enters) */}
                                    <Image
                                        width={14}
                                        height={13}
                                        className="object-contain rotate-[90deg] shrink-0"
                                        src="/assets/images/arrow-right-white.png"
                                        alt=""
                                        aria-hidden="true"
                                    />
                                    {/* BOTTOM (initially visible) */}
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

            <section id="genAiStickyCards" className="relative z-10 min-h-[700px] flex items-center justify-center text-white">
                <StickyCards
                    className="max-lg:hidden"
                    heading={currentData.transformingWayWorkSection.fields.heading /* optional */}
                    cards={currentData.transformingWayWorkSection.fields.childItems /* this is your array of entries with item.fields.heading */}
                />
                <StickyCardsMobile
                    className="lg:hidden"
                    data={currentData.transformingWayWorkSection.fields}
                />
            </section>

            <section className="w-screen lg:h-[1165px] max-lg:h-content max-lg:py-[60px] bg-white">
                <div className="h-full items-center justify-center max-lg:items-start mx-auto max-w-[1542px] px-8 lg:px-8 flex flex-col">
                    {/* Heading → font-light */}
                    <h2
                        className="text-[#120F3F] mb-[30px] max-lg:mb-[14px] text-[40px] max-lg:text-[24px] leading-[56px] max-lg:leading-[30px] max-lg:max-w-[280px] font-light"
                    >
                        {currentData.servicesSection.fields.heading}
                    </h2>

                    {/* Subheading → font-medium */}
                    <p className="font-medium mb-[54px] max-lg:mb-0 text-[20px] max-lg:text-[16px] leading-[140%] text-center max-lg:text-start max-lg:text-[#120F3F]">
                        {currentData.servicesSection.fields.description}
                    </p>

                    <div className="w-full flex max-lg:flex-col items-start gap-x-[98px]">
                        {currentData.servicesSection.fields.childItems.map((item, index) => (
                            <div
                                key={index}
                                className="w-1/3 max-lg:w-full flex flex-col items-start"
                            >
                                <Image
                                    width={430}
                                    height={430}
                                    className="mt-8 max-lg:mt-6 mb-16 max-lg:mb-[10px] w-full h-auto object-contain rounded-[24px]"
                                    src={`https:${item.fields.media.fields.file.url}`}
                                    alt={item.fields.heading}
                                />

                                {/* Heading → font-light */}
                                <p className="text-[32px] max-lg:text-[18px] leading-[46px] max-lg:text-[28px] font-light mb-[30px] max-lg:mb-2">
                                    {item.fields.heading}
                                </p>

                                {/* Subheading → font-medium */}
                                <p className="font-medium text-[20px] max-lg:text-[16px] leading-[34px] max-lg:leading-[22px]">
                                    {item.fields.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-screen lg:h-[750px] max-lg:py-[73px] bg-white overflow-x-clip max-md:overflow-hidden">
                <div className="h-full mx-auto max-w-[1542px] px-8 lg:px-8 flex items-center">
                    <div className="grid items-center lg:grid-cols-[38%_minmax(0,1fr)] w-full max-lg:gap-[22px] lg:gap-[160px] min-w-0">
                        <div className="space-y-6 lg:space-y-8 max-w-[620px]">
                            {/* Heading → font-light */}
                            <h2
                                className="text-[28px] lg:text-[40px] leading-[1.2] font-light break-words"
                            >
                                {currentData.deploymentAcceleratorsSection.fields.heading}
                                <br />
                                {currentData.deploymentAcceleratorsSection.fields.subheading}
                            </h2>
                            {/* Subheading → font-medium */}
                            <p className="font-medium text-[16px] lg:text-[20px] leading-[1.4] break-words">
                                {currentData.deploymentAcceleratorsSection.fields.description}
                            </p>
                        </div>

                        <div className="max-lg:hidden lg:mr-[calc(50%-50vw)] min-w-0">
                            <HorizontalCardRail cards={currentData.deploymentAcceleratorsSection.fields.childItems} />
                        </div>

                        <div className="lg:hidden min-w-0">
                            <HorizontalCardRailMobile cards={currentData.deploymentAcceleratorsSection.fields.childItems} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-screen md:h-[710px] max-md:h-content max-md:py-[73px] max-md:pb-[96px] max-md:overflow-hidden bg-white">
                <div className="h-full mx-auto max-w-[1542px] px-8 lg:px-8 pt-[100px] max-md:pt-0 flex flex-col items-center max-md:items-start justify-start">
                    {/* Heading → font-light */}
                    <h3
                        className="text-[#120F3F] max-md:w-[254px] text-[60px] max-md:text-[28px] leading-[56px] max-md:leading-[34px] mb-12 max-md:mb-5 font-light"
                    >
                        {currentData.awsServicesSection.fields.heading}
                    </h3>

                    {/* Subheading → font-medium */}
                    <p className="font-medium text-[20px] max-md:text-[16px] leading-[140%] mb-[124px] max-md:mb-[45px]">
                        {currentData.awsServicesSection.fields.description}
                    </p>

                    <div className="flex items-center gap-x-[60px] justify-between max-md:overflow-scroll no-scrollbar max-md:w-screen max-md:translate-x-[-32px] max-md:pl-8">
                        {currentData.awsServicesSection.fields.childItems.map((item, index) => (
                            <Image
                                key={index}
                                width={166}
                                height={145}
                                src={`https:${item.fields.media.fields.file.url}`}
                                alt="Amazon Icon"
                                className={`object-contain h-[145px] max-md:h-[84px] w-[166px] max-md:w-[114px] max-h-[145px] max-md:max-h-[84px] ${index === currentData.awsServicesSection.fields.childItems.length - 1 && 'mr-8'}`}
                            />
                        ))}
                    </div>
                </div>
            </section>
            <section className="relative z-10 min-h-[82vh] flex items-center justify-center text-white">
                <div className="hidden md:block">
                <CtaSection data={currentData.ctaSection?.fields} />
                </div>
                <div className="block md:hidden">
                <CtaSectionMobile data={currentData.ctaSection?.fields} />
                </div>
            </section>
        </div>
    )
}
