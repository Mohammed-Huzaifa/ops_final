'use client';

import Image from "next/image";
import HorizontalCardRail from "../Shared/HorizontalCardRail";
import Link from "next/link";

export default function Industries({ currentData }) {
    console.log(currentData)
    return (
        <div style={{ fontFamily: "TestSohne, sans-serif" }}>
            <section className="h-[700px] w-screen">

                <Image
                    width={2274}
                    height={1277}
                    className="w-full h-full object-cover fixed z-[-1] opacity-[0.5]"
                    src={`https:${currentData.heroSection.fields.media.fields.file.url}`}
                    alt="Points Background"
                />
                <div className="h-full px-8 max-w-[1025px] mx-auto flex flex-col items-center justify-center gap-y-[35px] text-center text-black">
                    <h1 className="text-[60px] font-[300] leading-[68px] text-black">
                        {currentData.heroSection.fields.heading}
                        <br />
                        {currentData.heroSection.fields.subheading}
                        <br />
                        {currentData.heroSection.fields.description}
                    </h1>

                    <p className="text-[18px] leading-[26px] font-[500]">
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

            <section className="w-screen h-[700px] bg-white overflow-x-clip">
                <div className="h-full mx-auto max-w-[1542px] px-6 lg:px-8 flex">
                    <div className="grid items-center gap-[160px] lg:grid-cols-[38%_minmax(0,1fr)]">
                        {/* LEFT (38% of container) */}
                        <div className="space-y-8">
                            <h2
                                className="text-[40px] leading-[56px] font-[300]"
                                style={{
                                    background: 'linear-gradient(270deg, #59B3E4 0%, #120F3F 100%)',
                                    backgroundClip: 'text',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backdropFilter: 'blur(10px)'
                                }}
                            >
                                {currentData.cardsSection.fields.heading}
                                <br />
                                {currentData.cardsSection.fields.subheading}
                            </h2>
                            <p className="text-[20px] leading-[36px] font-[500]">
                                {currentData.cardsSection.fields.description}
                            </p>
                        </div>

                        {/* RIGHT (bleeds to screen edge) */}
                        <div className="lg:mr-[calc(50%-50vw)]">
                            <HorizontalCardRail cards={currentData.cardsSection.fields.childItems} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-screen h-[790px] bg-white overflow-x-clip">
                <div className="h-full items-center mx-auto max-w-[1542px] px-6 lg:px-8 flex flex-col justify-center gap-y-[54px]">
                    <div className="w-full flex gap-[90px] items-start justify-between">
                        <h3 className="text-[40px] leading-[56px] font-[300] w-[42%]"
                            style={{
                                background: 'linear-gradient(270deg, #59B3E4 0%, #120F3F 100%)',
                                backgroundClip: 'text',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backdropFilter: 'blur(10px)'
                            }}>
                            {currentData.sections[0].fields.heading}
                        </h3>

                        <p className="w-[58%] text-[20px] leading-[36px] font-[500]">
                            {currentData.sections[0].fields.description}
                        </p>
                    </div>

                    <div className="w-full flex items-start justify-between space-x-[44px]">
                        {currentData.sections[0].fields.childItems.map((item, index) => (
                            <div className="flex flex-col items-start gap-y-[48px] w-1/3" key={index}>
                                <Image
                                    width={50}
                                    height={50}
                                    className="object-contain"
                                    src={`https:${item.fields.media.fields.file.url}`}
                                    alt={item.fields.heading}
                                />

                                <div className="text-[24px] leading-[100%] font-[600]">
                                    {item.fields.heading}
                                </div>

                                <p className="text-[20px] leading-[140%] font-[500]">
                                    {item.fields.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-screen h-[808px] bg-white">
                <div className="h-full items-center mx-auto max-w-[1542px] px-6 lg:px-8 flex justify-between gap-x-[130px]">
                    <Image
                        width={689}
                        height={663}
                        className="rounded-[24px] object-cover w-[45%] max-w-[689px] aspect-[53/51]"
                        src={`https:${currentData.sections[1].fields.media.fields.file.url}`}
                        alt={currentData.sections[1].fields.heading}
                    />

                    <div className="flex flex-col items-start gap-y-[96px]">
                        <h3 className="text-[40px] leading-[56px] font-[300]"
                            style={{
                                background: 'linear-gradient(270deg, #59B3E4 0%, #120F3F 100%)',
                                backgroundClip: 'text',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backdropFilter: 'blur(10px)'
                            }}>
                            {currentData.sections[1].fields.heading}
                        </h3>

                        <div className="text-[20px] leading-[36px] font-[500]" dangerouslySetInnerHTML={{ __html: currentData.sections[1].fields.description }} />
                    </div>
                </div>
            </section>

            <section className="w-screen h-[808px] bg-white">
                <div className="h-full mx-auto max-w-[1542px] px-6 lg:px-8 flex flex-col gap-y-[38px]">
                    <h3 className="text-[40px] leading-[56px] font-[300]">
                        {currentData.caseStudies.fields.heading}
                    </h3>
                    <Link
                        href={currentData.caseStudies.fields.url}
                        className="self-end text-[16px] font-[300] leading-[120%] flex items-center"
                    >
                        {currentData.caseStudies.fields.button}
                        <Image
                            width={24}
                            height={24}
                            className="object-contain mt-[2px] ml-2"
                            src={`/assets/images/mdi-light_arrow-up.svg`}
                            alt="Arrow Right"
                        />
                    </Link>

                    <div className="flex items-center gap-x-[40px] ">
                        {currentData.caseStudies.fields.childItems.map((item, index) => (
                            <div
                                key={index}
                                className="w-1/3 flex flex-col"
                            >
                                <div
                                    className={`rounded-[32px] overflow-hidden relative w-full flex items-center justify-center aspect-[151/85] mb-[18px]`}
                                >
                                    <Image
                                        width={469}
                                        height={264}
                                        className="absolute w-full h-full object-cover z-[0]"
                                        src={`https:${item.fields.media.fields.file.url}`}
                                        alt="Case Background"
                                    />
                                    <p
                                        className="text-[24px] leading-[44px] text-white z-[21] max-w-[80%] max-h-[80%]"
                                        style={{
                                            display: '-webkit-box',
                                            WebkitBoxOrient: 'vertical',
                                            WebkitLineClamp: 3, // number of lines
                                            overflow: 'hidden'
                                        }}
                                    >
                                        {item.fields.heading}
                                    </p>
                                </div>

                                <p
                                    className="text-[16px] leading-[30px] h-[127px] mb-[18px]"
                                    style={{
                                        display: '-webkit-box',
                                        WebkitBoxOrient: 'vertical',
                                        WebkitLineClamp: 4, // number of lines
                                        overflow: 'hidden'
                                    }}
                                >
                                    {item.fields.description}
                                </p>

                                <div className="flex flex-wrap items-center gap-[12px] mb-[18px]">
                                    {item.fields.industriesList.industries.map((item, i) => (
                                        <Link
                                            key={i}
                                            href={`/industries${item.url}`}
                                            className="w-[138px] h-[38px] leading-[38px] text-[18px] font-[300] text-center"
                                            style={{
                                                borderRadius: '20px',
                                                border: '1px solid #F2F2F2',
                                                background: 'rgba(0, 0, 0, 0.00)',
                                                /* LIGHT GLASS */
                                                boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.03), 5px 5px 8px 0 rgba(0, 0, 0, 0.05) inset'
                                            }}
                                        >
                                            {item.heading}
                                        </Link>
                                    ))}
                                </div>

                                <Link
                                    href={item.fields.url}
                                    className="flex items-center gap-x-[10px] text-[16px] leading-[120%] font-[300]"
                                >
                                    {item.fields.button}
                                    <Image
                                        width={24}
                                        height={24}
                                        className="object-contain mt-[2px] ml-1"
                                        src={`/assets/images/mdi-light_arrow-up.svg`}
                                        alt="Arrow Right"
                                    />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section >
        </div >
    )
}