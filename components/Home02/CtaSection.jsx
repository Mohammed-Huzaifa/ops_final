// components/Home02/CtaSection.jsx
"use client";

import { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import ContactModal from "../ContactModal";


export default function CtaSection({ data }) {
  if (!data) return null;

  const { heading, heading2, ctaButton, ctaHref } = data;
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Force line break after "to"
  const headingWithBreak = heading ? heading.replace(/(to)\s/i, "$1<br /> ") : "";

  return (
    <section className="relative w-full py-20 md:py-24 lg:py-32">
      <div className="mx-auto max-w-[1014px] px-6 flex flex-col items-center text-center">
        {/* Headings (keep desktop the same, scale down below lg) */}
        <h2
          className="
            text-white font-light
            text-[36px] leading-[44px]
            sm:text-[44px] sm:leading-[52px]
            md:text-[52px] md:leading-[60px]
            lg:text-[60px] lg:leading-[68px]
          "
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(headingWithBreak) }}
          style={{ fontFamily: "TestSohne, sans-serif" }}
        />

        {/* CTA pill — hover shows a 0.5px white border */}
        <button
          onClick={() => setIsContactModalOpen(true)}
          className="
            group relative inline-flex mt-8 lg:mt-10
            h-[46px] w-[220px] lg:h-[50px] lg:w-[250px]
            items-center justify-center rounded-[32px]
            transition-[transform,opacity,border-color]
            hover:opacity-150 active:scale-95
            border-[0.5px] border-transparent hover:border-white
            border-[0.5px] border-white hover:border-white
          "
          aria-label={ctaButton || "Contact"}
        >
          {/* gradient fill (unchanged) */}
          <span
            className="pointer-events-none absolute inset-0 rounded-[32px]"
            style={{
              background:
                    "linear-gradient(137deg, rgba(89, 179, 228, 1) 100%, rgba(18, 15, 63, 1) 100%)",
              opacity: 0.10,
            }}
          />
          {/* label */}
          <span className="relative text-white font-[400] tracking-[1px] text-[15px] leading-[16px] lg:text-[16px]"
          style={{ fontFamily: "TestSohne, sans-serif" }}>
            {ctaButton || "CONTACT"}
          </span>
        </button>

        <ContactModal
          isOpen={isContactModalOpen}
          onClose={() => setIsContactModalOpen(false)}
          contactData={{
            fields: {
              heading: "Get in Touch",
              firstName: "First Name",
              lastName: "Last Name",
              email: "Email",
              company: "Company",
              interestedIn: "What are you interested in?",
              message: "Message",
              description: "We'll get back to you as soon as possible.",
              button: "Send Message"
            }
          }}
        />
      </div>
    </section>
  );
}
