// components/Home02/CtaSection.jsx
"use client";

import Link from "next/link";

export default function CtaSection({ data }) {
  if (!data) return null;

  const { heading, heading2, ctaButton, ctaHref } = data;

  // Force line break after "to"
  const headingWithBreak = heading
    ? heading.replace(/(to)\s/i, "$1<br /> ")
    : "";

  return (
    <section className="relative w-full py-24 md:py-32">
      <div className="mx-auto max-w-[1014px] flex flex-col items-center text-center ">
        {/* Headings */}
        <h2
          className="text-white font-light text-[60px] leading-[68px]"
          dangerouslySetInnerHTML={{ __html: headingWithBreak }}
          style={{ fontFamily: "TestSohne, sans-serif" }}
        />

        {/* CTA pill with gradient background + gradient border */}
        <Link
          href={ctaHref || "/contact"}
          className="group relative inline-flex h-[50px] w-[250px] mt-10 items-center justify-center rounded-[32px] transition-[transform,opacity] hover:opacity-150 active:scale-95"
          aria-label={ctaButton || "Contact"}
        >
          {/* overlay gradient & border */}
          <span
            className="pointer-events-none absolute inset-0 rounded-[32px]"
            style={{
              // borderImage: "linear-gradient(137deg, rgba(18,15,63,1), rgba(89,179,228,1)) 1",
              background:
                "linear-gradient(270deg, rgba(89, 179, 228, 1) 0%, rgba(18, 15, 63, 1) 100%)",
            }}
          />
          {/* label */}
          <span className="relative text-white font-[400] tracking-[1px] text-[16px] leading-[16px]">
            {ctaButton || "CONTACT"}
          </span>
        </Link>
      </div>
    </section>
  );
}
