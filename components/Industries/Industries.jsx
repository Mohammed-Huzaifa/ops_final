'use client';

import Image from "next/image";
import HorizontalCardRail from "../Shared/HorizontalCardRail";
const cards = [
    { title: 'Why AWS for Energy & Utilities?', body: 'OpsGuru leverages AWS to provide flexible and scalable infrastructure solutions tailored to the dynamic demands of the energy sector.' },
    { title: 'Scalability and Flexibility', body: 'AWS scales to handle unpredictable energy demands, from managing distributed resources to processing large datasets.' },
    { title: 'Data Analytics & ML', body: 'Use AWS analytics and machine learning to optimize energy management, predict maintenance, and enhance forecasting.' },
    { title: 'Security & Compliance', body: 'Adopt best practices to meet energy-sector security and compliance needs.' },
    { title: 'IoT & Edge', body: 'Ingest real-time telemetry from field devices for monitoring and predictive maintenance.' },
];

export default function Industries({ currentData }) {
    return (
        <div>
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

                    <p className="text-[18px] font-[300] leading-[26px]">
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
                            <p className="text-[20px] leading-[36px]">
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

                        <p className="w-[58%] text-[20px] leading-[36px]">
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

                                <p className="text-[20px] leading-[140%]">
                                    {item.fields.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-screen h-[808px] bg-white">
                <div className="h-full items-center mx-auto max-w-[1542px] px-6 lg:px-8 flex justify-between gap-x-[130px]">
                </div>
            </section>
        </div>
    )
}