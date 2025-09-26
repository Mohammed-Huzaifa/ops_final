// components/Home02/CtaSection.jsx
"use client";

import { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import ContactModal from "../ContactModal";


export default function CtaSection({ data }) {
  if (!data) return null;

  const { heading, heading2, ctaButton, contactForm } = data;
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Force line break after "to"
  const headingWithBreak = heading ? heading.replace(/(to)\s/i, "$1<br /> ") : "";

  return (
    <section className="relative w-full py-20 md:py-24 lg:py-32">
      <div className="mx-auto max-w-[1014px] px-6 flex flex-col items-center text-center">
        {/* Headings (keep desktop the same, scale down below lg) */}
        <h2
          className="
            text-white font-[200]
            text-[36px] leading-[135%]
            sm:text-[44px] sm:leading-[52px]
            md:text-[52px] md:leading-[60px]
            lg:text-[40px] lg:leading-[135%]
          "
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(headingWithBreak) }}
          style={{ fontFamily: "TestSohne, sans-serif" }}
        />

        {/* CTA pill — original style by default; hover shows corner-gradient from BR → TL */}
        <button
          onClick={() => setIsContactModalOpen(true)}
          aria-label={ctaButton || "Contact"}
          className="group relative inline-flex mt-8 lg:mt-10 h-[46px] w-[220px] lg:h-[50px] lg:w-[250px] items-center justify-center rounded-[32px] overflow-hidden transition-[transform,opacity] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 border-[0.5px] border-white"
        >
          {/* Base gradient — keep original subtle wash */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[32px]"
            style={{
              background: "linear-gradient(137deg, rgba(89,179,228,1) 0%, rgba(18,15,63,1) 100%)",
              opacity: 0.10,
            }}
          />
          {/* Hover: compressed smooth gradient — white/blue to 0% by 50% */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[32px] opacity-0 group-hover:opacity-100 motion-safe:group-hover:animate-cornerFill"
            style={{
              background: "linear-gradient(to left, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 2%, rgba(220,235,255,0.85) 4%, rgba(200,225,250,0.8) 6%, rgba(180,215,245,0.75) 8%, rgba(160,205,240,0.7) 10%, rgba(140,195,235,0.65) 12%, rgba(120,185,230,0.6) 15%, rgba(100,175,225,0.55) 18%, rgba(85,165,220,0.5) 22%, rgba(70,155,215,0.45) 26%, rgba(60,145,210,0.4) 30%, rgba(50,135,205,0.35) 34%, rgba(45,125,200,0.3) 38%, rgba(40,115,195,0.25) 42%, rgba(35,105,190,0.2) 46%, rgba(30,95,185,0.15) 50%, rgba(28,85,180,0.1) 54%, rgba(26,75,175,0.06) 58%, rgba(24,65,170,0.03) 62%, rgba(22,55,165,0.01) 66%, rgba(20,45,160,0) 70%)",
            }}
          />

          {/* Label */}
          <span
            className="relative z-[1] text-white font-[200] tracking-[1px] text-[15px] leading-[16px] lg:text-[16px]"
            // style={{ fontFamily: "TestSohne, sans-serif" }}
          >
            {ctaButton || "CONTACT"}
          </span>
        </button>

        <ContactModal
          isOpen={isContactModalOpen}
          onClose={() => setIsContactModalOpen(false)}
          contactData={{
            fields: contactForm.fields
          }}
        />
      </div>
    </section>
  );
}

