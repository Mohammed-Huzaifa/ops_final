"use client"

import Image from "next/image"
import React from "react"
import HorizontalCardRail from "../Shared/HorizontalCardRail"
import StickyCards from "../Shared/StickyCards"
import AISolutionsSection from "./AISolutions"
import StickyCardsMobile from "../Shared/StickyCardsMobile"

export default function AgenticAIPage({
    currentData,
    locale
}) {

    return (
        <div>
            <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-screen object-cover fixed z-[-1]"
            >
                <source src="/assets/videos/OpsGuru-BigBrain_full-loop_v1.mp4" type="video/mp4" />
            </video>
            <section className=" h-[700px] w-screen mb-[220px]">
                <div className="mx-auto h-full px-8 w-full max-w-[1542px] flex flex-col items-start justify-center gap-y-[30px] text-start text-white">
                    <div className="max-w-[970px] flex flex-col items-start justify-center gap-y-[30px]">
                        <Image
                            width={52}
                            height={52}
                            className="object-contain"
                            src={`https:${currentData.heroSection.fields.media.fields.file.url}`}
                            alt="AgenticAI Icon"
                        />

                        <h1 className="text-[60px] leading-[68px] font-[300] text-balance">
                            {currentData.heroSection.fields.heading}
                        </h1>

                        <p className="max-w-[886px] text-[18px] leading-[26px] mb-[50px]">
                            {currentData.heroSection.fields.description}
                        </p>

                        <button className="flex items-center gap-x-[12px] text-[16px] font-[300] leading-[120%]">
                            {currentData.heroSection.fields.button}
                            <Image
                                width={14}
                                height={13}
                                className="object-contain rotate-[90deg]"
                                src={`/assets/images/arrow-right-white.png`}
                                alt="Arrow Down"
                            />
                        </button>
                    </div>
                </div>
            </section>

            <section className="relative z-10 min-h-[700px] flex items-center justify-center text-white">
                <StickyCards
                    isWide={true}
                    className="max-lg:hidden"
                    description={currentData.ourApproachSection.fields.description}
                    heading={currentData.ourApproachSection.fields.heading /* optional */}
                    cards={currentData.ourApproachSection.fields.childItems /* this is your array of entries with item.fields.heading */}
                />
                <StickyCardsMobile
                    className="lg:hidden"
                    data={currentData.ourApproachSection.fields}
                />
            </section>

            {/* <AISolutionsSection locale={locale} currentData={currentData.aiSolutionsSection} /> */}

            {/* <section className="w-full h-[800px] bg-white">
                <div className="h-full mx-auto max-w-[1368px] px-6 lg:px-8 flex flex-col justify-center items-center gap-y-[106px] text-center">
                    <div>
                        <h2
                            className="text-[40px] leading-[110%] font-[300] max-w-[880px] mb-[30px] color-[#120F3F]"
                        >
                            {currentData.whyChooseSection.fields.heading}
                        </h2>

                        <p className="text-[20px] leading-[34px]">
                            {currentData.whyChooseSection.fields.description}
                        </p>
                    </div>

                    <div className="w-full flex flex-wrap gap-x-[78px] gap-y-[106px] items-start">
                        {currentData.whyChooseSection.fields.childItems.map((item, index) => (
                            <div
                                key={index}
                                className="w-[calc(50%_-_39px)] flex gap-x-[36px] items-start"
                            >
                                <Image
                                    width={50}
                                    height={50}
                                    className="object-contain w-[50px] h-[50px]"
                                    src={`https:${item.fields.media.fields.file.url}`}
                                    alt="Service Icon"
                                />

                                <div className="items-start text-start w-full flex flex-col gap-y-[35px]">
                                    <p className="text-[24px] leading-[100%] font-[600]">
                                        {item.fields.heading}
                                    </p>

                                    <p className="text-[20px] leading-[140%]">
                                        {item.fields.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}

            {/* <section className="w-full h-[645px] bg-white">
                <div className="h-full mx-auto max-w-[1542px] px-6 lg:px-8 flex flex-col justify-center items-center text-center">
                    <h2
                        className="text-[40px] leading-[110%] font-[300] max-w-[880px] mb-[30px] color-[#120F3F]"
                    >
                        {currentData.successSection.fields.heading}
                    </h2>

                    <p className="text-[20px] leading-[34px] mb-[60px]">
                        {currentData.successSection.fields.description}
                    </p>

                    <div className="w-full flex items-start justify-between gap-[64px]">
                        {currentData.successSection.fields.childItems.map((item, index) => (
                            <div
                                key={index}
                                className="w-1/3 flex flex-col items-start"
                            >
                                <span
                                    className="relative px-[18px] py-[6px] text-[20px] leading-[30px] mb-[26px]"
                                    style={{
                                        borderRadius: '26px',
                                        border: '1.273px solid #F2F2F2',
                                        background: 'rgba(0, 0, 0, 0.00)',
                                        boxShadow: '0 5.091px 10.183px 0 rgba(0, 0, 0, 0.03), 6.364px 6.364px 10.183px 0 rgba(0, 0, 0, 0.05) inset'
                                    }}
                                >
                                    <span className="!z-[2]">
                                        {item.fields.subheading}
                                    </span>
                                </span>

                                <div
                                    className="text-[24px] leading-[100%] font-[600] mb-[36px]"
                                >
                                    {item.fields.heading}
                                </div>

                                <p
                                    className="text-left text-[20px] leading-[140%]"
                                >
                                    {item.fields.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}
        </div>
    )
}