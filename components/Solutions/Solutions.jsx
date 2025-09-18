'use client'

import Image from "next/image"
import StickyCards from "../Shared/StickyCards"
import HorizontalCardRail from "../Shared/HorizontalCardRail"
import HorizontalCardRailDark from "../Shared/HorizontalCardRailDark"
import ServiceTiersSection from "./ServiceTiersSection"
import KeyFeaturesSection from "./KeyFeaturesSection"
import Link from "next/link"
import HorizontalCardRailMobileDark from "../Shared/HorizontalCardRailMobileDark"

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

            <section className="md:h-[700px] max-md:h-content w-screen max-md:py-[90px]">
                <div className="mx-auto h-full px-8 w-full max-w-[1542px] flex flex-col items-start justify-center gap-y-[30px] max-md:gap-y-[38px] text-start text-white">
                    <div className="max-w-[970px] flex flex-col items-start justify-center gap-y-[30px] max-md:gap-y-[38px]">
                        <Image
                            width={47}
                            height={47}
                            className="max-md:w-[41px] max-md:h-[44px] object-contain"
                            src={`https:${currentData.heroSection.fields.media.fields.file.url}`}
                            alt="Solution Icon"
                        />

                        <h1 className="text-[60px] max-md:text-[28px] leading-[68px] max-md:leading-[34px] font-[300] text-balance">
                            {currentData.heroSection.fields.heading}
                        </h1>

                        <p className="max-w-[457px] text-[18px] max-md:text-[16px] leading-[26px] max-md:leading-[22px] mb-16 max-md:mb-[0] font-[500]">
                            {currentData.heroSection.fields.description}
                        </p>

                        <button className="flex items-center gap-x-[12px] text-[16px] font-[300] leading-[120%] max-md:mb-[45px]">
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
            <section className="w-screen lg:h-[720px] max-lg:h-content max-lg:py-[73px] overflow-x-clip max-lg:overflow-hidden">
                <div className="h-full mx-auto max-w-[1542px] px-8 lg:px-8 flex items-center">
                    <div className="grid max-lg:gap-[55px] lg:gap-[160px] lg:grid-cols-[38%_minmax(0,1fr)]">
                        {/* LEFT (38% of container) */}
                        <div className="space-y-[20px] lg:space-y-8 text-white">
                            <h2
                                className="text-[28px] lg:text-[40px] leading-[1.4] font-[300] break-words"
                            >
                                {currentData.whyChooseSection.fields.heading}
                            </h2>
                            <p className="text-[16px] lg:text-[20px] leading-[1.7] break-words  font-[500]">
                                {currentData.whyChooseSection.fields.description}
                                <br /><br />
                                {currentData.whyChooseSection.fields.subdescription}
                            </p>
                        </div>

                        {/* RIGHT (bleeds to screen edge) */}
                        <div className="max-lg:hidden lg:mr-[calc(50%-50vw)] min-w-0">
                            <HorizontalCardRailDark cards={currentData.whyChooseSection.fields.childItems} />
                        </div>

                        <div className="lg:hidden min-w-0">
                            <HorizontalCardRailMobileDark cards={currentData.whyChooseSection.fields.childItems} />
                        </div>
                    </div>
                </div>
            </section>

            <ServiceTiersSection currentData={currentData.serviceTiersSection} />

            <KeyFeaturesSection currentData={currentData.keyFeaturesSection} />

            <section className="bg-white lg:h-[900px] max-lg:h-[1190px] py-[70px] max-lg:py-0 lg:px-8">
                <div
                    className="relative lg:rounded-[24px] !overflow-hidden h-full mx-auto max-w-[1760px] flex items-center max-lg:items-start max-lg:py-[108px]"
                    style={{
                        backgroundImage: `url(https:${currentData?.whyOpsguruSection?.fields?.mediaMobile?.fields?.file?.url})`,
                        backgroundSize: "100%",
                        backgroundPosition: "center",
                        backgroundRepeat: 'no-repeat'
                    }}
                >
                    <Image
                        width={1920}
                        height={100}
                        className="max-lg:hidden absolute left-0 top-0 w-full h-full object-cover lg:rounded-[24px] z-[1]"
                        src={`https:${currentData.whyOpsguruSection.fields.banner.fields.file.url}`}
                        alt="LightBulb Background"
                    />

                    {/* <Image
                        width={2230}
                        height={1190}
                        className="lg:hidden absolute left-0 top-0 w-full h-full object-contain lg:rounded-[24px] z-[1]"
                        src={`https:${currentData.whyOpsguruSection.fields.mediaMobile.fields.file.url}`}
                        alt="LightBulb Background"
                    /> */}

                    <div className="flex flex-col items-start gap-y-[36px] max-lg:gap-[28px] text-white z-[2] max-w-[622px] ml-[11%]">
                        <Image
                            width={108}
                            height={108}
                            className="w-[108px] h-[108px] object-contain"
                            src={`https:${currentData.whyOpsguruSection.fields.media.fields.file.url}`}
                            alt="AWS Award Background"
                        />

                        <h2 className="text-[60px] max-lg:text-[42px] leading-[110%] font-[300]">
                            {currentData.whyOpsguruSection.fields.heading}
                        </h2>
                        <p className="text-[20px] leading-[125%] max-lg:leading-[28px] max-w-[390px] font-[500]">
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