'use client'

import Image from "next/image"
import React, { useRef } from "react"
import CtaSection from "../Home02/CtaSection"
import CtaSectionMobile from "../Home02/mobile/CtaSection.mobile"


export default function AboutUsPage({
    currentData
}) {
    const scrollRef = useRef(null);

    const nudge = (dir) => {
        if (!scrollRef.current) return;
        const container = scrollRef.current;
        const cardWidth = container.firstChild?.offsetWidth || 250; // fallback
        container.scrollBy({
            left: dir * (cardWidth + 26), // add gap spacing
            behavior: "smooth",
        });
    };

    return (
        <div style={{
            fontFamily: "TestSohne, sans-serif",
        }}>
            <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover fixed z-[-1]"
            >
                <source src="/assets/videos/OpsGuru-BigBrain_full-loop_v1.mp4" type="video/mp4" />
            </video>
            <section className="pt-[135px] h-screen max-md:max-h-[680px] w-screen max-md:mb-[76px]">
                <div className="h-full px-8 max-w-[1025px] mx-auto flex flex-col items-center justify-start md:pt-[66px] max-md:justify-start max-md:py-[90px] gap-y-[40px] text-center text-white">
                    <Image
                        width={64}
                        height={64}
                        src={`https:${currentData.heroSection.fields.media.fields.file.url}`}
                        alt="OpsGuru Logo"
                        className="max-md:w-[28px] max-md:h-[48px]"
                    />

                    {/* Heading → font-light */}
                    <h1 className="text-[60px] max-md:text-[28px] font-light leading-[110%] text-white">
                        {currentData.heroSection.fields.heading}
                        <br />
                        {currentData.heroSection.fields.ctaText}
                        <br />
                        {currentData.heroSection.fields.url}
                    </h1>

                    {/* Subheading → font-medium */}
                    <p className="text-[16px] font-medium leading-[180%] max-md:leading-[22px]">
                        {currentData.heroSection.fields.description}
                    </p>

                    <button
                        className="group md:hidden flex items-center gap-x-[12px] text-[16px] font-[300] leading-[120%]"
                        onClick={() => {
                            const el = document.getElementById("aboutUsHero2");
                            if (!el) return;
                            const HEADER_OFFSET = 135; // adjust to your sticky header height
                            const y = el.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET;
                            window.scrollTo({ top: y, behavior: "smooth" });
                        }}
                    >
                        {currentData.heroSection.fields.button}

                        <span className="relative h-[13px] w-[14px] overflow-hidden">
                            <span className="absolute inset-0 flex flex-col transition-transform duration-300 ease-out group-hover:-translate-y-[13px] group-focus-visible:-translate-y-[13px] group-active:-translate-y-[13px]">
                                <Image
                                    width={14}
                                    height={13}
                                    className="object-contain rotate-[90deg] shrink-0"
                                    src="/assets/images/arrow-right-white.png"
                                    alt="Arrow Down"
                                    aria-hidden="true"
                                />
                                <Image
                                    width={14}
                                    height={13}
                                    className="object-contain rotate-[90deg] shrink-0"
                                    src="/assets/images/arrow-right-white.png"
                                    alt="Arrow Down (hover)"
                                    aria-hidden="true"
                                />
                            </span>
                        </span>
                    </button>
                </div>
            </section>

            <section id="aboutUsHero2" className="w-full">
                <div className="max-md:hidden h-full px-8 py-[150px] max-md:py-[80px] max-w-[1274px] mx-auto flex items-center justify-between gap-x-[150px] text-center text-white">
                    <div className="flex flex-col gap-y-8 max-w-[700px] items-start">
                        {/* Heading → font-light */}
                        <h3 className="text-[42px] font-light leading-[110%]">
                            {currentData.heroSection.fields.subheading}
                        </h3>

                        {/* Subheading → font-medium */}
                        <p className="text-[20px] font-medium leading-[140%] text-start">
                            {currentData.heroSection.fields.subdescription}
                        </p>
                    </div>

                    <Image
                        width={250}
                        height={350}
                        src={`https:${currentData.heroSection.fields.media.fields.file.url}`}
                        alt="OpsGuru Logo"
                        className="w-[250px] h-auto"
                    />
                </div>

                <div className="md:hidden h-full px-8 py-[150px] max-md:py-[80px] max-w-[1274px] mx-auto flex items-center justify-between gap-x-[150px] text-center text-white">
                    <div className="flex flex-col gap-y-6 max-w-[700px] items-start">
                        <div className="w-full flex gap-6 justify-between">
                            {/* Heading → font-light */}
                            <h3 className="text-[28px] font-light leading-[34px] mt-[110px]">
                                {currentData.heroSection.fields.subheading}
                            </h3>
                            <Image
                                width={116}
                                height={193}
                                src={`https:${currentData.heroSection.fields.media.fields.file.url}`}
                                alt="OpsGuru Logo"
                                className="w-[116px] h-auto"
                            />
                        </div>

                        {/* Subheading → font-medium */}
                        <p className="text-[16px] font-medium leading-[140%] text-start">
                            {currentData.heroSection.fields.subdescription}
                        </p>
                    </div>
                </div>
            </section>
            <section className="bg-white w-full">
                <div className="px-8 max-w-[1274px] py-[100px] max-lg:py-[65px] mx-auto flex flex-col gap-y-[96px] max-lg:gap-y-[42px] items-center max-lg:items-start justify-center">
                    {/* Heading → font-light */}
                    <h2 className="text-[60px] max-lg:text-[28px] leading-[68px] max-lg:leading-[34px] font-light text-[#120F3F]">{currentData.ourValuesSection.fields.heading}</h2>

                    <div className="flex flex-wrap justify-between items-center gap-x-[76px] gap-y-[76px] max-lg:gap-[36px] max-lg:flex-col">
                        {currentData.ourValuesSection.fields.childItems.map((item, index) => (
                            <div className="flex flex-col items-start gap-y-[35px] max-lg:gap-[10px] w-[450px] max-lg:w-full" key={index}>
                                {/* Heading → font-light */}
                                <div className="text-[#120F3F] max-lg:text-black text-[24px] max-lg:text-[20px] leading-[30px] max-lg:leading-[28px] font-light">
                                    {item.fields.heading}
                                </div>
                                {/* Subheading → font-medium */}
                                <div className="text-[20px] font-medium max-lg:text-[16px] leading-[36px] max-lg:leading-[22px]">
                                    {item.fields.description}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white w-full">
                <div className="px-8 max-w-[1542px] py-[90px] max-xl:py-[74px] mx-auto flex flex-col gap-y-[86px] max-xl:gap-y-[0] items-center max-xl:items-start justify-center">
                    {/* Heading → font-light */}
                    <h2
                        className="text-[#120F3F] max-xl:text-black text-[45px] leading-[56px] max-xl:leading-[34px] max-xl:text-[28px] font-light max-xl:mb-[55px]"
                    >
                        {currentData.whatDifferentSection.fields.heading}
                    </h2>

                    <div ref={scrollRef} className="max-xl:mb-[22px] flex items-center gap-x-[26px] justify-between w-full max-xl:w-screen max-xl:translate-x-[-32px] overflow-scroll no-scrollbar">
                        {currentData.whatDifferentSection.fields.childItems.map((item, index) => (
                            <div
                                style={{
                                    border: '1px solid #F2F2F2',
                                    background: 'rgba(255, 255, 255, 0.30)',
                                    boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.03), 5px 5px 8px 0 rgba(0, 0, 0, 0.05) inset'
                                }}
                                className={`flex flex-col items-start gap-[22px] max-xl:gap-4 w-1/4 min-w-1/4 max-xl:min-w-[248px] aspect-square p-[29px] max-xl:p-[20px] rounded-[24px] border  ${index === 0 && 'max-xl:ml-8'} ${index === currentData.whatDifferentSection.fields.childItems.length - 1 && 'max-xl:mr-8'}`}
                                key={index}
                            >
                                {/* Heading → font-light */}
                                <div className="text-[24px] max-xl:text-[14px] leading-[30px] max-xl:leading-[28px] h-[60px] max-xl:h-[28px] font-light">{item.fields.heading}</div>
                                {/* Subheading → font-medium */}
                                <div className="text-[18px] max-xl:text-[12px] leading-[26px] max-xl:leading-[22px] font-medium">{item.fields.description}</div>
                            </div>
                        ))}
                    </div>

                    <div className="xl:hidden flex items-center gap-6">
                        <button
                            type="button"
                            onClick={() => nudge(-1)}
                            className="inline-flex h-10 w-10 items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
                            aria-label="Scroll left one card"
                            title="Previous"
                        >
                            <Image
                                width={26}
                                height={24}
                                className="object-contain"
                                src={`/assets/images/arrow-left.png`}
                                alt="Arrow Left"
                            />
                        </button>
                        <button
                            type="button"
                            onClick={() => nudge(1)}
                            className="inline-flex h-10 w-10 items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
                            aria-label="Scroll right one card"
                            title="Next"
                        >
                            <Image
                                width={26}
                                height={24}
                                className="object-contain"
                                src={`/assets/images/arrow-right.png`}
                                alt="Arrow Right"
                            />
                        </button>
                    </div>
                </div>
            </section>

            <section className="bg-white w-full">
                <div className="px-8 max-w-[1465px] py-[90px] max-md:py-[46px] mx-auto flex flex-col items-center justify-center max-md:items-start">
                    {/* Heading → font-light */}
                    <h2 className="mb-[104px] max-md:mb-[28px] text-[60px] max-md:text-[28px] font-light leading-[68px] max-md:leading-[34px]">{currentData.ourTeamSection.fields.heading}</h2>

                    <div className="w-full flex max-md:flex-col-reverse items-center justify-between space-x-[56px] max-md:space-x-0 mb-[156px] max-md:mb-[28px]">
                        <div className="w-1/2 max-md:w-full flex flex-col gap-y-[58px] max-md:gap-y-[8px]">
                            {/* Heading → font-light */}
                            <div
                                className="text-[#120F3F] max-md:text-black text-[32px] max-md:text-[18px] font-light leading-[46px] max-md:leading-[28px]"
                            >
                                {currentData.ourTeamSection.fields.childItems[0].fields.heading}
                            </div>

                            {/* Subheading → font-medium */}
                            <p className="text-[16px] max-md:text-[16px] leading-[36px] max-md:leading-[22px] font-medium">
                                {currentData.ourTeamSection.fields.childItems[0].fields.description}
                            </p>
                        </div>

                        <Image
                            width={700}
                            height={370}
                            src={`https:${currentData.ourTeamSection.fields.childItems[0].fields.media.fields.file.url}`}
                            alt="Our Team"
                            className="w-1/2 max-md:w-full h-[370px] max-md:h-auto object-cover rounded-[24px] max-md:aspect-[4/3] max-md:mb-[10px]"
                        />
                    </div>

                    <div className="w-full flex max-md:flex-col items-center justify-between gap-x-[56px]">
                        <Image
                            width={650}
                            height={730}
                            src={`https:${currentData.ourTeamSection.fields.childItems[1].fields.media.fields.file.url}`}
                            alt="Our Team"
                            className="w-[calc(50%_-_28px)] max-md:w-full max-md:aspect-[3/4] h-[730px] max-md:h-auto object-cover rounded-[24px] max-md:mb-[10px]"
                        />
                        <div className="w-1/2 max-md:w-full flex flex-col gap-y-[66px] max-md:gap-y-[10px]">
                            {/* Heading → font-light */}
                            <div
                                className="text-[#120F3F] max-md:text-black text-[32px] max-md:text-[18px] font-light leading-[46px] max-md:leading-[28px]"
                            >
                                {currentData.ourTeamSection.fields.childItems[1].fields.heading}
                            </div>

                            {/* Subheading → font-medium */}
                            <p className="text-[16px] max-md:text-[16px] leading-[36px] max-md:leading-[22px] font-medium">
                                {currentData.ourTeamSection.fields.childItems[1].fields.subheading}
                                <br /><br />
                                {currentData.ourTeamSection.fields.childItems[1].fields.description}
                                <br /><br />
                                {currentData.ourTeamSection.fields.childItems[1].fields.subdescription}
                            </p>
                        </div>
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
