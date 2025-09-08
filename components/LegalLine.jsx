import Link from "next/link";
import React from "react";

export default function LegalLine({ locale, data }) {
    return (
        <div className="w-full z-[99] bg-[#217598] text-white px-8 py-12 flex space-x-8 lg:space-x-[64px] justify-center items-start lg:items-center">
            <div className="text-[12px] font-bold lg:font-normal max-w-[122px] lg:max-w-full leading-[21px]">
                {data.heading}
            </div>

            <div className="flex flex-col lg:flex-row space-y-[18px] lg:space-y-0 lg:space-x-4">
                {data.childItems.map((item, index) => (
                    <React.Fragment
                        key={index}
                    >
                        <Link
                            href={`${item.fields.url}`}
                            className="text-[12px] underline leading-[12px]"
                        >
                            {item.fields.heading}
                        </Link>

                        <div className={`max-lg:hidden h-[14px] w-[1px] bg-white ${index === 2 && 'hidden'}`}></div>
                    </React.Fragment>
                ))}
            </div>
        </div>
    )
}