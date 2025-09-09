"use client";

import Link from "next/link";

/**
 * Mobile version of CtaSection.
 * Fields (same as desktop): heading, heading2, ctaButton, ctaHref
 */
export default function CtaSectionMobile({ data }) {
  if (!data) return null;

  const { heading, heading2, ctaButton, ctaHref } = data;
  const label = ctaButton || "CONTACT";
  const href = ctaHref || "/contact";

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

        {/* Button — 250x50, r-32, gradient fill, 0.5px white border */}
        {/* Transparent button with GRADIENT BORDER (center stays transparent) */}
        <Link
            href={href}
            aria-label={label}
            className="
                relative inline-flex items-center justify-center
                w-[250px] h-[50px] rounded-[32px]
                bg-transparent border border-white/70
                active:scale-95 transition-transform
                overflow-hidden
            "
            >
            {/* translucent gradient overlay (keeps background transparent) */}
            <span
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                background:
                    "linear-gradient(137deg, rgba(89, 179, 228, 1) 0%, rgba(18, 15, 63, 1) 80%)",
                opacity: 0.22,              // <-- tweak this number if you want more/less tint
                }}
            />

            <span
                className="relative z-[1] tracking-[1px] text-[15px] leading-[16px] font-[400] text-white"
                style={{ fontFamily: "Test Söhne, sans-serif" }}
            >
                {label}
            </span>
        </Link>


      </div>
    </section>
  );
}
