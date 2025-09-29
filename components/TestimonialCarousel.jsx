"use client";

import React, { useState } from "react";
import Image from "next/image";

const TestimonialCarousel = ({ data }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === data.fields.childItems.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? data.fields.childItems.length - 1 : prevIndex - 1
    );
  };

  return (
    <>
      {/* ✅ Mobile Version */}
      <div className="block md:hidden mx-auto max-w-[1058px] w-full">
        <div className="relative px-6 pb-6">
          {data.fields.childItems.map((testimonial, index) => (
            <div
              key={index}
              className={`transition-opacity duration-700 ${index === currentIndex ? "opacity-100" : "opacity-0 pointer-events-none absolute inset-0 "
                }`}
            >
              <Image
                src={`https:${testimonial.fields.media.fields.file.url}`}
                alt={testimonial.fields.me}
                width={400}
                height={400}
                className={` transition-opacity bg-white mb-4 rounded-[1rem] shadow-lg mx-auto`}
              />
              <div className="bg-white p-8 rounded-[1rem] shadow-lg mb-4 max-w-[400px] mx-auto">
                <p className="text-gray-800 text-base leading-relaxed mb-6">
                  {testimonial.fields.description}
                </p>
                <div className="space-y-1">
                  <div className="text-[#71ADC6] text-[20px] font-light">
                    {testimonial.fields.heading}
                  </div>
                  <div className="text-gray-800 font-semibold">
                    {testimonial.fields.subheading}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 bg-transparent rounded-[1rem] p-4">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-[1rem] bg-white shadow-lg flex items-center justify-center hover:bg-[#DEE9EC] transition-colors"
            >
              <Image
                src="/assets/images/arrow-left.png"
                alt="Previous"
                width={24}
                height={24}
                className="w-6 h-6"
              />
            </button>

            <div className="flex-1 mx-8">
              <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="absolute inset-0 bg-gray-200 rounded-full"></div>
                <div
                  className="absolute top-0 h-full bg-[#71ADC6] rounded-full transition-all duration-300 ease-out"
                  style={{
                    width: `${100 / data.fields.childItems.length}%`,
                    left: `${(currentIndex / data.fields.childItems.length) * 100}%`,
                  }}
                ></div>
              </div>
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-[1rem] bg-white shadow-lg flex items-center justify-center hover:bg-[#DEE9EC] transition-colors"
            >
              <Image
                src="/assets/images/arrow-right.png"
                alt="Next"
                width={24}
                height={24}
                className="w-6 h-6"
              />
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Desktop Version */}
      <div className="hidden md:block mx-auto max-w-[1058px] w-full">
        <div className="relative px-6 pb-6">
          <div className="relative w-full min-h-[250px]">
            {data.fields.childItems.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 flex gap-x-[18px] transition-opacity duration-700 ${index === currentIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
              >
                {/* Left Card */}
                <Image
                  src={`https:${testimonial.fields.media.fields.file.url}`}
                  alt={testimonial.fields.me}
                  width={350}
                  height={350}
                  className={` transition-opacity bg-white rounded-[1rem] shadow-lg`}
                />

                {/* Right Card */}
                <div className="flex-1 flex flex-col min-h-[250px] justify-between bg-white p-8 rounded-[1rem] shadow-lg">
                  <p className="text-gray-800 text-[18px] leading-relaxed mb-6">
                    {testimonial.fields.description}
                  </p>
                  <div className="space-y-1">
                    <div className="text-[#217598] text-[24px] font-bold">
                      {testimonial.fields.heading}
                    </div>
                    <div className="text-[#141414]">
                      {testimonial.fields.subheading}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 bg-transparent rounded-[1rem] p-4">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-[1rem] bg-white shadow-lg flex items-center justify-center hover:bg-[#DEE9EC] transition-colors"
            >
              <Image
                src="/assets/images/arrow-left.png"
                alt="Previous"
                width={24}
                height={24}
                className="w-6 h-6"
              />
            </button>

            <div className="flex-1 mx-8">
              <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="absolute inset-0 bg-gray-200 rounded-full"></div>
                <div
                  className="absolute top-0 h-full bg-[#71ADC6] rounded-full transition-all duration-300 ease-out"
                  style={{
                    width: `${100 / data.fields.childItems.length}%`,
                    left: `${(currentIndex / data.fields.childItems.length) * 100}%`,
                  }}
                ></div>
              </div>
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-[1rem] bg-white shadow-lg flex items-center justify-center hover:bg-[#DEE9EC] transition-colors"
            >
              <Image
                src="/assets/images/arrow-right.png"
                alt="Next"
                width={24}
                height={24}
                className="w-6 h-6"
              />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default TestimonialCarousel;
