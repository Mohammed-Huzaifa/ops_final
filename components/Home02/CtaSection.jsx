// components/Home02/CtaSection.jsx
"use client";

import Link from "next/link";

export default function CtaSection({ data }) {
  if (!data) return null;

  const { heading, heading2, ctaButton, ctaHref } = data;

  return (
    <section className="relative w-full py-24 md:py-32">
      {/* Content column: 1014px wide, centered, vertical gap ≈ 80px */}
      <div className="mx-auto max-w-[1014px] flex flex-col items-center text-center ">
        {/* Headings (60/68, weight 300, white) */}
        <h2 className="text-white font-[200] text-[60px]">
          {heading}
        </h2>
        <h3 className="text-white font-[200] text-[60px]">
          {heading2}
        </h3>

        {/* CTA pill with overlay gradient + border */}
        <Link
          href={ctaHref || "/contact"}
          className="group relative inline-flex h-[50px] w-[250px] mt-10 items-center justify-center rounded-[32px] shadow-[5px_5px_8px_rgba(0,0,0,0),0_0_0_rgba(0,0,0,0.05)_inset] transition-[transform,opacity] hover:opacity-95 active:scale-95"
          aria-label={ctaButton || "Contact"}
        >
          {/* overlay gradient & border */}
          <span className="pointer-events-none absolute inset-0 rounded-[32px] border border-[#120F3F] [background:linear-gradient(270deg,#59B3E4_0%,#120F3F_100%)] mix-blend-overlay" />
          {/* label */}
          <span className="relative text-white font-[400] tracking-[1px] text-[16px] leading-[16px]">
            {ctaButton || "CONTACT"}
          </span>
        </Link>
      </div>
    </section>
  );
}
