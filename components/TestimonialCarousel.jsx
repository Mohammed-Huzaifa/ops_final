"use client";

import React, { useState } from "react";
import Image from "next/image";

// Testimonial Carousel Component
const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Sample testimonial data - replace with your actual data
  const testimonials = [
    {
      id: 1,
      companyLogo: "/assets/images/alida-logo.png", // Updated to match your asset structure
      quote:
        "With OpsGuru's help, we've learned a lot about just how capable AI is going to be in market research analysis. And our early experiments have given us a leg up on the competition. This shows us that this can be done in a way that produces results and is safe with our client's data.",
      author: "Joe Finneran",
      title: "Global Head of Research and Development",
      company: "Alida",
    },
    {
      id: 2,
      companyLogo: "/assets/images/TOTEC-AI-Logo-1457x1080.png", // Updated to match your asset structure
      quote:
        "Wow, can't say enough good things about working with OpsGuru. So much value, insight, and assistance in a short span of time. We really appreciate what they've shared with us about best practices, security, cost estimates, and the pathway to get from where we are to where we're aiming.",
      author: "Vanessa McAdam",
      title: "Co-Founder",
      company: "TOTEC AI Energy",
    },
    {
      id: 3,
      companyLogo: "/assets/images/company3-logo.png", // Updated to match your asset structure
      quote:
        "OpsGuru provided us, in an very efficient manner, with essential support in developing our AWS cloud services and I am highly recommending them to anyone who intends to develop AWS based applications.",
      author: "Dorion Cioraca",
      title: "Director, Systems Engineering",
      company: "SciCan",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="">
      {/* Carousel Container */}
      <div className="relative px-6 pb-6">
        {/* Text Container - Fades between items */}
        <div className="relative ">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.id}>
              <div
                className={`transition-opacity bg-white mb-4 p-8 rounded-[1rem] shadow-lg duration-500 ${
                  index === currentIndex
                    ? "opacity-100"
                    : "opacity-0 absolute inset-0"
                }`}
              >
                <Image
                src={testimonial.companyLogo}
                alt={testimonial.company}
                width={400}
                height={400}
              />
              </div>
              <div
                key={testimonial.id}
                className={`transition-opacity bg-white  p-8 rounded-[1rem] shadow-lg duration-500 ${
                  index === currentIndex
                    ? "opacity-100"
                    : "opacity-0 absolute inset-0"
                }`}
              >
                <p className="text-gray-800 text-base leading-relaxed mb-6">
                  {testimonial.quote}
                </p>

                <div className="space-y-1">
                  <div className="text-[#71ADC6] text-[20px] font-light">
                    {testimonial.title}
                  </div>
                  <div className="text-gray-800 font-semibold">
                    {testimonial.author}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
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

          {/* Progress Indicator */}
          <div className="flex-1 mx-8">
            <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
              {/* Scrollbar Track */}
              <div className="absolute inset-0 bg-gray-200 rounded-full"></div>

              {/* Scrollbar Thumb */}
              <div
                className="absolute top-0 h-full bg-[#71ADC6] rounded-full transition-all duration-300 ease-out"
                style={{
                  width: `${100 / testimonials.length}%`,
                  left: `${(currentIndex / testimonials.length) * 100}%`,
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
  );
};

export default TestimonialCarousel;
