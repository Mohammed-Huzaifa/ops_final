import Image from "next/image";
import Link from "next/link";

export default function SolutionsMenu({ data }) {
    return (
        <div
            className="h-[700px]"
            style={{
                background: 'rgba(255, 255, 255, 0.90)',
                backdropFilter: 'blur(5px)'
            }}
        >
            <div className="max-w-[1448px] px-8 mx-auto flex flex-col items-start justify-center space-y-[56px] pt-[56px]">
                <div className="text-[32px] text-[#217598] font-[300]">
                    {data.heading}
                </div>

                <div className="w-full flex items-center space-x-8">
                    {data.childItems.map((item, index) => (
                        <Link
                            key={index}
                            href={item.fields.url}
                            className="group w-1/4 bg-white p-[28px] rounded-[15px] flex flex-col items-start justify-between h-[456px] duration-300 hover:translate-y-[-12px]"
                            style={{
                                boxShadow: '0px 4.565px 14.608px -2.739px rgba(0, 0, 0, 0.10)'
                            }}
                        >
                            <div className="flex flex-col space-y-4 items-start">
                                <Image
                                    src={`https:${item.fields.icon.fields.file.url}`}
                                    alt={item.fields.heading}
                                    width={64}
                                    height={46}
                                    className="w-auto object-contain h-[46px]"
                                />

                                <div className="text-[30px] text-[#141414] leading-[36px] font-[300]">
                                    {item.fields.heading}
                                </div>

                                <div className="text-[16px] text-[#141414] leading-[140%]">
                                    {item.fields.description}
                                </div>
                            </div>

                            <button className="self-end flex gap-x-2 items-center">
                                {item.fields.ctaText}
                                <img
                                    src="/assets/images/arrowRight.png"
                                    className="invert-[100%] w-[16px] h-[14px] duration-300 group-hover:scale-x-[1.25] origin-left"
                                />
                            </button>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}