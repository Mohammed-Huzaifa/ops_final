import Link from "next/link";
import React from "react";

export default function LegalLine({ locale, data }) {
  return (
    <div className="w-full z-[99] bg-[#FFFFFF] text-black border-t border-gray-300 px-6 py-4">
      {/* MOBILE layout */}
      <div className="flex flex-col md:hidden">
        {/* Top copyright */}
        <div className="text-[12px] leading-[18px] mb-3">
          © Carbon60 Operating Co LTD
        </div>

        {/* Links stacked, aligned left */}
        <div className="grid grid-cols-3 gap-x-6 gap-y-2">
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

      {/* DESKTOP layout (unchanged) */}
      <div className="hidden md:flex flex-row justify-between items-center">
        {/* Left copyright text */}
        <div className="text-[12px] leading-[18px]">
          © Carbon60 Operating Co LTD
        </div>

        {/* Right links */}
        <div className="flex flex-wrap justify-end gap-4">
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
    </div>
  );
}
