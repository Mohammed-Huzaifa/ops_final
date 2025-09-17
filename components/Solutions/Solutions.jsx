'use client'

import Image from "next/image"
import StickyCards from "../Shared/StickyCards"
import HorizontalCardRail from "../Shared/HorizontalCardRail"
import HorizontalCardRailDark from "../Shared/HorizontalCardRailDark"
import ServiceTiersSection from "./ServiceTiersSection"
import KeyFeaturesSection from "./KeyFeaturesSection"
import Link from "next/link"

export default function Solutions({ currentData }) {
    console.log("SOLUTION PAGE", currentData)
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

            <section className=" h-[700px] w-screen">
                <div className="mx-auto h-full px-8 w-full max-w-[1542px] flex flex-col items-start justify-center gap-y-[30px] text-start text-white">
                    <div className="max-w-[970px] flex flex-col items-start justify-center gap-y-[30px]">
                        <Image
                            width={47}
                            height={47}
                            className="object-contain"
                            src={`https:${currentData.heroSection.fields.media.fields.file.url}`}
                            alt="Solution Icon"
                        />

                        <h1 className="text-[60px] leading-[68px] font-[300] text-balance">
                            {currentData.heroSection.fields.heading}
                        </h1>

                        <p className="max-w-[457px] text-[18px] leading-[26px] mb-16 font-[500]">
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
            <section className="w-screen h-[720px] overflow-x-clip">
                <div className="h-full mx-auto max-w-[1542px] px-6 lg:px-8 flex items-center">
                    <div className="grid gap-[160px] lg:grid-cols-[38%_minmax(0,1fr)]">
                        {/* LEFT (38% of container) */}
                        <div className="space-y-8 text-white">
                            <h2
                                className="text-[40px] leading-[140%] font-[300]"
                            >
                                {currentData.whyChooseSection.fields.heading}
                            </h2>
                            <p className="text-[20px] leading-[170%] font-[500]">
                                {currentData.whyChooseSection.fields.description}
                                <br /><br />
                                {currentData.whyChooseSection.fields.subdescription}
                            </p>
                        </div>

                        {/* RIGHT (bleeds to screen edge) */}
                        <div className="lg:mr-[calc(50%-50vw)]">
                            <HorizontalCardRailDark cards={currentData.whyChooseSection.fields.childItems} />
                        </div>
                    </div>
                </div>
            </section>

            <ServiceTiersSection currentData={currentData.serviceTiersSection} />

            <KeyFeaturesSection currentData={currentData.keyFeaturesSection} />

            <section className="bg-white h-[900px] py-[70px] px-8">
                <div className="relative rounded-[24px] !overflow-hidden h-full mx-auto max-w-[1760px] flex items-center">
                    <Image
                        width={1920}
                        height={100}
                        className="absolute left-0 top-0 w-full h-full object-cover rounded-[24px] z-[1]"
                        src={`https:${currentData.whyOpsguruSection.fields.banner.fields.file.url}`}
                        alt="LightBulb Background"
                    />

                    <div className="flex flex-col items-start gap-y-[36px] text-white z-[2] max-w-[622px] ml-[11%]">
                        <Image
                            width={108}
                            height={108}
                            className="w-[108px] h-[108px] object-contain"
                            src={`https:${currentData.whyOpsguruSection.fields.media.fields.file.url}`}
                            alt="AWS Award Background"
                        />

                        <h2 className="text-[60px] leading-[110%] font-[300]">
                            {currentData.whyOpsguruSection.fields.heading}
                        </h2>

                        <p className="text-[20px] leading-[125%] max-w-[390px] font-[500]">
                            {currentData.whyOpsguruSection.fields.description}
                            <br /><br />
                            {currentData.whyOpsguruSection.fields.subdescription}
                        </p>

                        <Link
                            className="flex items-center gap-x-[12px] text-[16px] font-[300] leading-[120%]"
                            href={currentData.whyOpsguruSection.fields.url}
                        >
                            {currentData.whyOpsguruSection.fields.button}
                            <Image
                                width={14}
                                height={13}
                                className="object-contain"
                                src={`/assets/images/arrow-right-white.png`}
                                alt="Arrow Right"
                            />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}