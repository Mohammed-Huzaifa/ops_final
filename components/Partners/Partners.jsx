'use client'

import Image from "next/image";
import HorizontalCardRail from "../Shared/HorizontalCardRail";
import StickyCards from "../Shared/StickyCards";
import StickyCardsMobile from "../Shared/StickyCardsMobile";
import HorizontalCardRailMobile from "../Shared/HorizontalCardRailMobile";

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
            <div className="h-[135px] bg-white"></div>
            <section className="relative h-content w-screen">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute w-full h-full object-cover"
                >
                    <source src="/assets/videos/OpsGuru-BigBrain_particles_v1_white_bg.mp4" type="video/mp4" />
                </video>
                <div className="relative h-full px-8 max-w-[1120px] mx-auto pt-[66px] pb-[156px] max-md:py-[90px] flex flex-col items-center justify-center md:justify-start md:pt-[66px] gap-y-[35px] max-md:gap-y-[38px] text-center text-black">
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

                    <button
                        className="group flex items-center gap-x-[10px] text-[16px] font-[300] leading-[120%]"
                        onClick={() => {
                            const el = document.getElementById("partnersStickyCards");
                            if (!el) return;
                            const HEADER_OFFSET = 0; // adjust to your sticky header height
                            const y = el.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET;
                            window.scrollTo({ top: y, behavior: "smooth" });
                        }}
                    >
                        {currentData.heroSection.fields.button}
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
                </div>
            </section>

            <section id="partnersStickyCards" className="relative z-10 md:min-h-screen min-h-screen flex items-center justify-center text-white">
                <StickyCards
                    isWide={true}
                    className="max-lg:hidden"
                    heading={currentData.verticalCardsSection.fields.heading /* optional */}
                    cards={currentData.verticalCardsSection.fields.childItems /* this is your array of entries with item.fields.heading */}
                />
                <StickyCardsMobile
                    className="lg:hidden"
                    data={currentData.verticalCardsSection.fields}
                />
            </section>

            <section className="w-full lg:h-[800px] max-lg:py-16 max-md:h-content bg-white">
                <div className="h-full mx-auto max-w-[1368px] px-6 lg:px-8 flex flex-col justify-center items-center max-md:items-start gap-y-[106px] max-md:gap-y-[36px] text-center">
                    <h2 className="text-[40px] max-md:text-[28px] max-md:text-start leading-[110%] font-[300] max-w-[880px]">
                        {currentData.serviceSection.fields.heading}
                    </h2>

                    <p className="max-lg:font-[300] text-[16px] leading-[22px] md:hidden text-start">
                        {currentData.serviceSection.fields.description}
                    </p>

                    <div className="w-full flex max-md:flex-col flex-wrap gap-x-[78px] gap-y-[106px] max-md:gap-[38px] items-start">
                        {currentData.serviceSection.fields.childItems.map((item, index) => (
                            <div
                                key={index}
                                className="w-[calc(50%_-_39px)] max-md:w-full flex max-md:flex-col gap-x-[36px] max-md:gap-[14px] items-start"
                            >
                                <Image
                                    width={50}
                                    height={50}
                                    className="object-contain w-[50px] max-md:w-[40px] h-[50px] max-md:h-[40px]"
                                    src={`https:${item.fields.media.fields.file.url}`}
                                    alt="Service Icon"
                                />

                                <div className="items-start text-start w-full flex flex-col gap-y-[35px] max-md:gap-y-[10px]">
                                    <p className="text-[24px] max-md:text-[20px] leading-[100%] max-md:leading-[28px] font-[600]">
                                        {item.fields.heading}
                                    </p>

                                    <p className="max-lg:font-[300] text-[20px] max-md:text-[16px] leading-[140%]">
                                        {item.fields.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full bg-white overflow-x-clip max-lg:overflow-hidden max-lg:py-10 lg:h-[750px]">
                <div className="h-full mx-auto max-w-[1542px] px-6 lg:px-8 flex">
                    <div className="grid items-center lg:grid-cols-[38%_minmax(0,1fr)] w-full max-lg:gap-[22px] lg:gap-[160px] min-w-0">
                        {/* LEFT (38% on lg+) */}
                        <div className="space-y-5 lg:space-y-8 max-w-[620px]">
                            <h2 className="font-light leading-[1.1] text-[28px] lg:text-[42px] break-words">
                                {currentData.horizontalCardsSection.fields.heading}
                                <br />
                                {currentData.horizontalCardsSection.fields.subheading}
                            </h2>
                            <p className="max-lg:font-[300] text-[16px] lg:text-[20px] leading-[1.4] break-words">
                                {currentData.horizontalCardsSection.fields.description}
                            </p>
                        </div>

                        {/* RIGHT (bleeds to screen edge on lg+) */}
                        <div className="max-lg:hidden lg:mr-[calc(50%-50vw)] min-w-0">
                            <HorizontalCardRail
                                cards={currentData.horizontalCardsSection.fields.childItems}
                            />
                        </div>

                        <div className="lg:hidden min-w-0">
                            <HorizontalCardRailMobile
                                cards={currentData.horizontalCardsSection.fields.childItems}
                            />
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}