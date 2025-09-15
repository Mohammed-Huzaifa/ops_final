"use client"

import Image from "next/image"
import React from "react"
import HorizontalCardRail from "../Shared/HorizontalCardRail"
import StickyCards from "../Shared/StickyCards"

export default function GenAIPage({
    currentData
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
                            alt="GenAI Icon"
                        />

                        <h1 className="text-[60px] leading-[68px] font-[300] text-balance">
                            {currentData.heroSection.fields.heading}
                        </h1>

                        <p className="max-w-[886px] text-[18px] leading-[26px] mb-16">
                            {currentData.heroSection.fields.description}
                            <br /><br />
                            {currentData.heroSection.fields.subdescription}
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
                    heading={currentData.transformingWayWorkSection.fields.heading /* optional */}
                    cards={currentData.transformingWayWorkSection.fields.childItems /* this is your array of entries with item.fields.heading */}
                />
            </section>

            <section className="w-screen h-[1165px] bg-white">
                <div className="h-full items-center justify-center mx-auto max-w-[1542px] px-6 lg:px-8 flex flex-col">
                    <h2
                        className="mb-[30px] text-[40px] leading-[56px] font-[300]"
                        style={{
                            background: 'linear-gradient(270deg, #59B3E4 0%, #120F3F 100%)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backdropFilter: 'blur(10px)'
                        }}
                    >
                        {currentData.servicesSection.fields.heading}
                    </h2>

                    <p className="mb-[54px] text-[20px] leading-[140%] text-center">
                        {currentData.servicesSection.fields.description}
                    </p>

                    <div className="w-full flex items-start gap-x-[98px]">
                        {currentData.servicesSection.fields.childItems.map((item, index) => (
                            <div
                                key={index}
                                className="w-1/3 flex flex-col items-start"
                            >
                                <Image
                                    width={430}
                                    height={430}
                                    className="mt-8 mb-16 w-full h-auto object-contain rounded-[24px]"
                                    src={`https:${item.fields.media.fields.file.url}`}
                                    alt={item.fields.heading}
                                />

                                <p className="text-[32px] leading-[46px] font-[300] mb-[30px]">
                                    {item.fields.heading}
                                </p>

                                <p className="text-[20px] leading-[34px]">
                                    {item.fields.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-screen h-[750px] bg-white overflow-x-clip">
                <div className="h-full mx-auto max-w-[1542px] px-6 lg:px-8 flex items-center">
                    <div className="grid gap-[160px] lg:grid-cols-[38%_minmax(0,1fr)]">
                        {/* LEFT (38% of container) */}
                        <div className="space-y-8">
                            <h2
                                className="text-[42px] leading-[110%] font-[300]"
                            >
                                {currentData.deploymentAcceleratorsSection.fields.heading}
                                <br />
                                {currentData.deploymentAcceleratorsSection.fields.subheading}
                            </h2>
                            <p className="text-[20px] leading-[140%]">
                                {currentData.deploymentAcceleratorsSection.fields.description}
                            </p>
                        </div>

                        {/* RIGHT (bleeds to screen edge) */}
                        <div className="lg:mr-[calc(50%-50vw)]">
                            <HorizontalCardRail cards={currentData.deploymentAcceleratorsSection.fields.childItems} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-screen h-[710px] bg-white">
                <div className="h-full mx-auto max-w-[1542px] px-6 lg:px-8 pt-[100px] flex flex-col items-center justify-start">
                    <h3
                        className="text-[60px] leading-[56px] mb-12 font-[300]"
                        style={{
                            background: 'linear-gradient(270deg, #59B3E4 0%, #120F3F 100%)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backdropFilter: 'blur(10px)'
                        }}
                    >
                        {currentData.awsServicesSection.fields.heading}
                    </h3>

                    <p className="text-[20px] leading-[140%] mb-[124px]">
                        {currentData.awsServicesSection.fields.description}
                    </p>

                    <div className="flex items-center gap-x-[60px] justify-between">
                        {currentData.awsServicesSection.fields.childItems.map((item, index) => (
                            <Image
                                key={index}
                                width={166}
                                height={145}
                                src={`https:${item.fields.media.fields.file.url}`}
                                alt={item.fields.media.fields.file.title}
                                className="object-contain h-[145px] w-[166px] max-h-[145px]"
                            />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}