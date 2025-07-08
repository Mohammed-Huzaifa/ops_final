import Image from "next/image";
import Link from "next/link";

export default function IndustriesMenu({ data }) {
    return (
        <div
            className="relative h-[600px]"
            style={{
                background: 'rgba(255, 255, 255, 0.90)',
                backdropFilter: 'blur(5px)'
            }}
        >

            <Image
                src={`https:${data.banner.fields.file.url}`}
                alt={"OpsGuru Logo"}
                width={1100}
                height={800}
                className="absolute right-0 w-1/2 h-full"
            />

            <div
                className="absolute top-[50%] right-[18%] translate-y-[-50%] w-[40%] max-w-[568px] flex flex-col gap-y-6 p-[50px] rounded-[16px]"
                style={{
                    background: 'rgba(255, 255, 255, 0.50)',
                    boxShadow: '2px 2px 0.5px -2px rgba(255, 255, 255, 0.50) inset, -2px -2px 0.5px -2px rgba(255, 255, 255, 0.50) inset, 0px 0px 8px 0px rgba(160, 160, 160, 0.50) inset, 0px 2px 8px 2px rgba(0, 0, 0, 0.10)',
                    backdropFilter: 'blur(11px)'
                }}
            >
                <div className="text-[32px] font-[300] leading-[120%] text-[#217598]">
                    {data.description}
                </div>

                <div className="text-[16px] text-[#000] mb-8 max-w-[390px]">
                    {data.subdescription}
                </div>
            </div>

            <div className="max-w-[1448px] px-8 mx-auto flex flex-col items-start justify-center pt-[56px]">
                <div className="text-[32px] text-[#217598] font-[300] mb-4">
                    {data.heading}
                </div>

                <div className="text-[16px] text-[#000] mb-8 max-w-[390px]">
                    {data.subheading}
                </div>

                <div className="flex items-start space-x-[92px]">
                    <div className='w-1/2 flex flex-col gap-y-4'>
                        {data.childItems.slice(0, 8).map((item, index) => (
                            <Link
                                href={`${item.fields.url}`}
                                key={index}
                                className='group text-[18px] flex items-center gap-x-2'
                            >
                                {item.fields.heading}
                                <img
                                    src="/assets/images/arrowRight.png"
                                    className="invert-[100%] w-[16px] h-[14px] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 duration-300 origin-left"
                                />
                            </Link>
                        ))}
                    </div>
                    <div className='w-1/2 flex flex-col gap-y-4'>
                        {data.childItems.slice(8, data.childItems.length).map((item, index) => (
                            <Link
                                href={`${item.fields.url}`}
                                key={index}
                                className='group text-[18px] flex items-center gap-x-2'
                            >
                                {item.fields.heading}
                                <img
                                    src="/assets/images/arrowRight.png"
                                    className="invert-[100%] w-[16px] h-[14px] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 duration-300 origin-left"
                                />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div >
    )
}