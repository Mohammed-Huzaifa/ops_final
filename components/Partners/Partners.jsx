'use client'

import Image from "next/image";
import HorizontalCardRail from "../Shared/HorizontalCardRail";
import StickyCards from "../Shared/StickyCards";
// import StickyCardsMobile from "../Shared/StickyCardsMobile";

export default function Partners({ currentData }) {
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
            <section className="bg-white relative md:h-screen !max-md:h-content w-screen">
                <Image
                    width={2274}
                    height={1277}
                    className="absolute w-full h-full object-cover opacity-[0.5]"
                    src={`https:${currentData.heroSection.fields.banner.fields.file.url}`}
                    alt="Points Background"
                />
                <div className="relative h-full px-8 max-w-[1120px] mx-auto pt-[66px] pb-[166px] max-md:py-[90px] flex flex-col items-center justify-center gap-y-[35px] max-md:gap-y-[38px] text-center text-black">
                    <Image
                        width={228}
                        height={80}
                        className="w-[230px] max-md:w-[150px] h-auto object-contain"
                        src={`https:${currentData.heroSection.fields.media.fields.file.url}`}
                        alt="Partner Logo"
                    />

                    <h1 className="text-[60px] max-md:text-[28px] leading-[68px] max-md:leading-[34px] font-[300] max-md:max-w-[337px]">
                        {currentData.heroSection.fields.heading}
                        <br className="md:hidden" /><span className="max-md:hidden">{' '}</span>
                        {currentData.heroSection.fields.subheading}
                        <br />
                        {currentData.heroSection.fields.description}
                        <br className="md:hidden" /><span className="max-md:hidden">{' '}</span>
                        {currentData.heroSection.fields.ctaText}
                        <br />
                        {currentData.heroSection.fields.url}
                    </h1>

                    <p className="text-[18px] leading-[26px] max-w-[534px] max-md:mt-[-16px]">
                        {currentData.heroSection.fields.subdescription}
                    </p>

                    <button className="flex items-center gap-x-[10px] text-[16px] font-[300] leading-[120%]">
                        {currentData.heroSection.fields.button}
                        <Image
                            width={14}
                            height={13}
                            className="object-contain rotate-[90deg]"
                            src={`/assets/images/arrow-right.png`}
                            alt="Arrow Down"
                        />
                    </button>
                </div>
            </section>

            <section className="relative z-10 md:min-h-screen max-md:h-content flex items-center justify-center text-white">
                <StickyCards
                    isWide={true}
                    className="max-md:hidden"
                    heading={currentData.verticalCardsSection.fields.heading /* optional */}
                    cards={currentData.verticalCardsSection.fields.childItems /* this is your array of entries with item.fields.heading */}
                />
                {/* <StickyCardsMobile
                    isWide={true}
                    className="md:hidden"
                    heading={currentData.verticalCardsSection.fields.heading}
                    cards={currentData.verticalCardsSection.fields.childItems}
                /> */}
            </section>

            <section className="w-full h-[800px] bg-white">
                <div className="h-full mx-auto max-w-[1368px] px-6 lg:px-8 flex flex-col justify-center items-center gap-y-[106px] text-center">
                    <h2 className="text-[40px] leading-[110%] font-[300] max-w-[880px]">
                        {currentData.serviceSection.fields.heading}
                    </h2>

                    <div className="w-full flex flex-wrap gap-x-[78px] gap-y-[106px] items-start">
                        {currentData.serviceSection.fields.childItems.map((item, index) => (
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
            </section>

            <section className="w-screen h-[750px] max-md:h-content bg-white overflow-x-clip">
                <div className="h-full mx-auto max-w-[1542px] px-6 lg:px-8 flex items-center">
                    <div className="grid gap-[160px] lg:grid-cols-[38%_minmax(0,1fr)]">
                        {/* LEFT (38% of container) */}
                        <div className="space-y-8">
                            <h2
                                className="text-[42px] leading-[110%] font-[300]"
                            >
                                {currentData.horizontalCardsSection.fields.heading}
                                <br />
                                {currentData.horizontalCardsSection.fields.subheading}
                            </h2>
                            <p className="text-[20px] leading-[140%]">
                                {currentData.horizontalCardsSection.fields.description}
                            </p>
                        </div>

                        {/* RIGHT (bleeds to screen edge) */}
                        <div className="lg:mr-[calc(50%-50vw)]">
                            <HorizontalCardRail cards={currentData.horizontalCardsSection.fields.childItems} />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}