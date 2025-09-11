import Link from "next/link";
import React from "react";

export default function LegalLine({ locale, data }) {
  return (
    <div className="w-full z-[99] bg-[#FFFFFF] text-black border-t border-gray-300 px-6 py-4 flex flex-col md:flex-row justify-between items-center">
      {/* Left copyright text */}
      <div className="text-[12px] leading-[18px]">
        © Carbon60 Operating Co LTD
      </div>

      {/* Right links */}
      <div className="flex flex-wrap justify-center md:justify-end gap-4 mt-3 md:mt-0">
        {data.childItems.map((item, index) => (
          <Link
            key={index}
            href={`${item.fields.url}`}
            className="text-[12px] leading-[18px] hover:underline"
          >
            {item.fields.heading}
          </Link>
        ))}
      </div>
    </div>
  );
}
