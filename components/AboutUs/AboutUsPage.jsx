import Image from "next/image"
import React from "react"

export default function AboutUsPage({
    currentData
}) {

    return (
        <div>
            <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover fixed z-[-1]"
            >
                <source src="/assets/videos/OpsGuru-BigBrain_full-loop_v1.mp4" type="video/mp4" />
            </video>
            <section className="h-screen w-screen">
                <div className="h-full px-8 max-w-[1025px] mx-auto flex flex-col items-center justify-center gap-y-[40px] text-center text-white">
                    <Image
                        width={64}
                        height={64}
                        src={`https:${currentData.heroSection.fields.media.fields.file.url}`}
                        alt="OpsGuru Logo"
                    />

                    <h1 className="text-[60px] font-[300] leading-[110%] text-white">
                        {currentData.heroSection.fields.heading}
                        <br />
                        {currentData.heroSection.fields.ctaText}
                        <br />
                        {currentData.heroSection.fields.url}
                    </h1>

                    <p className="text-[16px] font-[300] leading-[180%]">
                        {currentData.heroSection.fields.description}
                    </p>
                </div>
            </section>

            <section className="w-full">
                <div className="h-full px-8 py-[150px] max-w-[1274px] mx-auto flex items-center justify-between gap-x-[150px] text-center text-white">
                    <div className="flex flex-col gap-y-8 max-w-[700px] items-start">
                        <h3 className="text-[42px] font-[300] leading-[110%]">
                            {currentData.heroSection.fields.subheading}
                        </h3>

                        <p className="text-[20px] font-[400] leading-[140%] text-start">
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
            </section>
            <section className="bg-white w-full">
                <div className="px-8 max-w-[1274px] py-[100px] mx-auto flex flex-col gap-y-[96px] items-center justify-center">
                    <h2 className="text-[60px] leading-[68px] font-[300]">{currentData.ourValuesSection.fields.heading}</h2>

                    <div className="flex flex-wrap justify-between items-center gap-x-[76px] gap-y-[76px]">
                        {currentData.ourValuesSection.fields.childItems.map((item, index) => (
                            <div className="flex flex-col items-start gap-y-[35px] w-[450px]" key={index}>
                                <div className="text-[24px] leading-[30px] font-bold">
                                    {item.fields.heading}
                                </div>
                                <div className="text-[20px] leading-[36px] font-normal">
                                    {item.fields.description}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white w-full">
                <div className="px-8 max-w-[1542px] py-[90px] mx-auto flex flex-col gap-y-[86px] items-center justify-center">
                    <h2
                        style={{
                            background: 'linear-gradient(270deg, #59B3E4 0%, #120F3F 100%)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backdropFilter: 'blur(10px)'
                        }}
                        className="text-[45px] leading-[56px] font-light"
                    >
                        {currentData.whatDifferentSection.fields.heading}
                    </h2>

                    <div className="flex items-center gap-x-[26px] justify-between w-full overflow-scroll no-scrollbar">
                        {currentData.whatDifferentSection.fields.childItems.map((item, index) => (
                            <div
                                style={{
                                    boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.03), 5px 5px 8px 0 rgba(0, 0, 0, 0.05) inset'
                                }}
                                className="flex flex-col items-start gap-[22px] w-[350px] min-w-[350px] h-[350px] p-[29px] rounded-[24px] border border-[1px] border-[#000]"
                                key={index}
                            >
                                <div className="text-[24px] leading-[30px] h-[60px]">{item.fields.heading}</div>
                                <div className="text-[18px] leading-[26px]">{item.fields.description}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white w-full">
                <div className="px-8 max-w-[1465px] py-[90px] mx-auto flex flex-col items-center justify-center">
                    <h2 className="mb-[104px] text-[60px] font-[300] leading-[68px]">{currentData.ourTeamSection.fields.heading}</h2>

                    <div className="w-full flex items-center justify-between space-x-[56px] mb-[156px]">
                        <div className="w-1/2 flex flex-col gap-y-[58px]">
                            <div
                                className="text-[32px] font-[300] leading-[46px]"
                                style={{
                                    background: 'linear-gradient(270deg, #59B3E4 0%, #120F3F 100%)',
                                    backgroundClip: 'text',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backdropFilter: 'blur(10px)'
                                }}
                            >
                                {currentData.ourTeamSection.fields.childItems[0].fields.heading}
                            </div>

                            <p className="text-[20px] leading-[36px] font-normal">
                                {currentData.ourTeamSection.fields.childItems[0].fields.description}
                            </p>
                        </div>

                        <Image
                            width={700}
                            height={370}
                            src={`https:${currentData.ourTeamSection.fields.childItems[0].fields.media.fields.file.url}`}
                            alt="Our Team"
                            className="w-1/2 h-[370px] object-cover rounded-[24px]"
                        />
                    </div>

                    <div className="w-full flex items-center justify-between gap-x-[56px]">
                        <Image
                            width={650}
                            height={730}
                            src={`https:${currentData.ourTeamSection.fields.childItems[1].fields.media.fields.file.url}`}
                            alt="Our Team"
                            className="w-[calc(50%_-_28px)] h-[730px] object-cover rounded-[24px]"
                        />
                        <div className="w-1/2 flex flex-col gap-y-[66px]">
                            <div
                                className="text-[32px] font-[300] leading-[46px]"
                                style={{
                                    background: 'linear-gradient(270deg, #59B3E4 0%, #120F3F 100%)',
                                    backgroundClip: 'text',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backdropFilter: 'blur(10px)'
                                }}
                            >
                                {currentData.ourTeamSection.fields.childItems[1].fields.heading}
                            </div>

                            <p className="text-[20px] leading-[36px] font-normal">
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
        </div>
    )
}