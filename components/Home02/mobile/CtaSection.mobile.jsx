"use client";

import { useState } from "react";
import ContactModal from "../../ContactModal";

/**
 * Mobile version of CtaSection.
 * Fields (same as desktop): heading, heading2, ctaButton, ctaHref
 */
export default function CtaSectionMobile({ data }) {
  if (!data) return null;

  const { heading, heading2, ctaButton, contactForm } = data;
  const label = ctaButton || "CONTACT";
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <section className="w-full text-white px-6 py-10">
      <div className="mx-auto max-w-[400px] flex flex-col items-center text-center gap-6">
        {/* Heading — New Mobile/H1: 28/34, weight 300, centered, blur(10px) */}
        <h2
          className="w-full text-[28px] leading-[34px] font-light text-center"
          style={{
            fontFamily: "Test Söhne Breit, sans-serif",
          }}
        >
          {heading || heading2}
        </h2>

        {/* Button — 250x50, r-32, gradient fill, 0.5px white border with hover effect */}
        <button
            onClick={() => setIsContactModalOpen(true)}
            aria-label={label}
            className="
                group relative inline-flex items-center justify-center
                w-[250px] h-[50px] rounded-[32px]
                bg-transparent border border-white/70
                active:scale-95 transition-transform
                overflow-hidden
            "
            >
            {/* Base gradient overlay */}
            <span
                aria-hidden
                className="absolute inset-0 pointer-events-none rounded-[32px]"
                style={{
                background:
                    "linear-gradient(137deg, rgba(89, 179, 228, 1) 0%, rgba(18, 15, 63, 1) 80%)",
                opacity: 0.22,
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

            <span
                
                className="relative z-[1] tracking-[1px] text-[16px] leading-[150%] font-[400] text-white"
                // style={{ fontFamily: "Test Söhne, sans-serif !important" }}
            >
                {label}
            </span>
        </button>

        <ContactModal
          isOpen={isContactModalOpen}
          onClose={() => setIsContactModalOpen(false)}
          contactData={{
            fields: contactForm?.fields
          }}
        />
      </div>
    </section>
  );
}
