// components/Home02/CtaSection.jsx
"use client";

import { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import ContactModal from "../ContactModal";
import { datalist } from "framer-motion/client";

export default function CtaSection({ data }) {
  if (!data) return null;

  const { heading, heading2, ctaButton, contactForm } = data;
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  console.log("contact form", contactForm);

  // Force line break after "to"
  const headingWithBreak = heading
    ? heading.replace(/(to)\s/i, "$1<br /> ")
    : "";

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          .group:hover .hover-gradient {
            opacity: 0.3 !important;
          }
        `,
        }}
      />
      <section className="relative w-full py-20 md:py-24 lg:py-32">
        <div className="mx-auto max-w-[1014px] px-6 flex flex-col items-center text-center">
          {/* Headings (keep desktop the same, scale down below lg) */}
          <h2
            className="
            text-white font-[200]
            text-[36px] leading-[135%]
            lg:text-[36px] lg:leading-[135%]
          "
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(headingWithBreak),
            }}
            style={{ fontFamily: "TestSohne, sans-serif" }}
          />

          {/* CTA pill — matches Header contact button styling */}
          <button
            onClick={() => setIsContactModalOpen(true)}
            aria-label={ctaButton || "Contact"}
            className="group relative inline-flex mt-8 lg:mt-10 h-[46px] w-[220px] lg:h-[50px] lg:w-[250px] items-center justify-center rounded-[32px] overflow-hidden transition-[transform,opacity] hover:opacity-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 bg-transparent"
            style={{ fontFamily: "TestSohne, sans-serif" }}
          >
            {/* Gradient border overlay */}
            <div
              className="absolute inset-0 rounded-[32px] pointer-events-none"
              style={{
                background:
                  "linear-gradient(131deg, transparent 0%, #F2F2F2 12.85%, #818181 42.87%, transparent 100%)",
                padding: "1px",
                mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                maskComposite: "xor",
                WebkitMask:
                  "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                zIndex: 2,
              }}
            />

            {/* Inner shadow overlay */}
            <div
              className="absolute inset-0 rounded-[32px] pointer-events-none"
              style={{
                boxShadow: "inset 0 2px 8px rgba(255, 255, 255, 0.2)",
                zIndex: 3,
              }}
            />

            {/* Hover gradient overlay */}
            <div
              className="absolute inset-0 rounded-[32px] pointer-events-none hover-gradient"
              style={{
                background:
                  "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
                zIndex: 1,
                opacity: 0,
                transition: "opacity 0.3s ease",
              }}
            />

            {/* Label */}
            <span className="relative z-10 text-white tracking-[1px] text-[15px] leading-[16px] lg:text-[16px]">
              {ctaButton || "CONTACT"}
            </span>
          </button>

          <ContactModal
            isOpen={isContactModalOpen}
            onClose={() => setIsContactModalOpen(false)}
            contactData={{
              fields: data,
            }}
          />
        </div>
      </section>
    </>
  );
}
