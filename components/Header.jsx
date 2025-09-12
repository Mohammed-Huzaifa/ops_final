"use client";

import Link from "next/link";

export default function Header({ data }) {
  if (!data) return null;

  const { logo, menu, button, ctaText, url } = data.fields || {};

  return (
    <header
      className="
        fixed inset-x-0 top-0 z-[100]
        h-[130px] px-8
        flex items-center justify-between
        bg-[#0A0A0A]/70 backdrop-blur-lg
        overflow-visible
      "
    >
      {/* LEFT: Logo (data extraction unchanged) */}
      <div className="flex items-center">
        {logo?.fields?.file?.url && (
          <img
            src={`https:${logo.fields.file.url}`}
            alt="OpsGuru Logo"
            className="h-[30px] w-auto"
          />
        )}
      </div>

      {/* CENTER: Menu row (animated underline) */}
      <nav
        className="
          hidden md:flex items-center
          gap-3
          text-white font-light
          [font-family:'Test_Söhne_Breit',sans-serif]
          text-[16px] leading-[20px] tracking-[0.16px]
        "
      >
        {(menu || []).map((menuItem, i) => {
          const label = menuItem?.fields?.heading || "";
          const links = menuItem?.fields?.links || [];

          return (
            <div key={i} className="relative group/nav">
              {/* Top-level button (138×53) */}
              <button
                type="button"
                className="
                  relative group inline-flex items-center justify-center
                  h-[53px] min-w-[138px] px-5 gap-2
                  rounded-[12px]
                  text-white/90 transition
                  hover:text-white hover:bg-white/5
                "
              >
                <span className="whitespace-nowrap">{label}</span>

                {/* Chevron (gradient stroke) */}
                {links.length > 0 && (
                  <svg width="15" height="8" viewBox="0 0 15 8" aria-hidden="true">
                    <defs>
                      <linearGradient id={`navChevronGrad-${i}`} x1="15" y1="4" x2="0" y2="4">
                        <stop offset="0" stopColor="#CBDDE6" />
                        <stop offset="1" stopColor="#78B8D3" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M1 1.25L7.5 6.75L14 1.25"
                      fill="none"
                      stroke={`url(#navChevronGrad-${i})`}
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}

                {/* Underline — animated left→right (150×1) */}
                <span
                  className="
                    pointer-events-none
                    absolute left-1/2 -translate-x-1/2 bottom-[6px]
                    h-px w-[150px] rounded-full
                    origin-left scale-x-0 group-hover:scale-x-100
                    transition-transform duration-300 ease-out
                  "
                  style={{
                    background:
                      "linear-gradient(268deg, #CBDDE6 1.48%, #78B8D3 98.53%)",
                  }}
                />
              </button>

              {/* FULL-WIDTH CONSTANT MEGA PANEL (100vw × 600px) */}
              {links.length > 0 && (
                <div
                  className="
                    hidden group-hover/nav:block
                    absolute left-1/2 -translate-x-1/2 top-full
                    w-[100vw] h-[600px]
                    bg-[rgba(0,0,0,0.90)]
                    z-[120] overflow-hidden
                  "
                  role="menu"
                  aria-label={`${label} mega menu`}
                >
                  {/* Inner content frame: 1488 × 393, with pt-64 / pb-143 to match 600 total */}
                  <div className="w-full h-full pt-[64px] pb-[143px]">
                    <div className="max-w-[1488px] mx-auto h-[393px] flex flex-col items-start gap-[61px]">
                      {/* Heading (24/30, 600) */}
                      <h3
                        className="
                          text-white
                          [font-family:'Test_Söhne_Breit',sans-serif]
                          text-[24px] leading-[30px] font-semibold
                        "
                      >
                        {label}
                      </h3>

                      {/* Row: 4 columns, gap 25 (icons + titles + descriptions) */}
                      <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-[25px] items-start">
                        {links.map((linkItem, j) => {
                          const f = linkItem?.fields || {};
                          const iconUrl = f.icon?.fields?.file?.url
                            ? `https:${f.icon.fields.file.url}`
                            : null;

                          return (
                            <Link
                              key={j}
                              href={f.url || "#"}
                              className={`
                                group/item block rounded-xl p-0
                                hover:bg-white/5 transition-colors
                                ${j > 0 ? "md:border-l md:border-white/10 md:pl-6" : ""}
                              `}
                            >
                              {/* Card (241×auto) with column gap 14 */}
                              <div className="w-[241px] flex flex-col items-start gap-[14px]">
                                {/* Icon (≈28.8 × 28.4) */}
                                {iconUrl ? (
                                  <img
                                    src={iconUrl}
                                    alt=""
                                    className="w-[29px] h-[28.5px]"
                                    loading="lazy"
                                  />
                                ) : (
                                  <span className="w-[29px] h-[28.5px] inline-block" />
                                )}

                                {/* Title + Description */}
                                <div className="flex flex-col items-start gap-[8px]">
                                  {/* Title (20/30, 600) */}
                                  <div
                                    className="
                                      text-white
                                      [font-family:'Test_Söhne_Breit',sans-serif]
                                      text-[20px] leading-[30px] font-semibold
                                    "
                                  >
                                    {f.heading || "Untitled"}
                                  </div>

                                  {/* Description (body copy; if plain string) */}
                                  {typeof f.description === "string" && (
                                    <p className="text-white/70 text-[13px] leading-[18px]">
                                      {f.description}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* RIGHT: icon-only search + bright CONTACT */}
      <div className="hidden md:flex items-center justify-end gap-8">
        {/* Icon-only search (50×50 button, 16×16 icon) */}
        <button
          type="button"
          aria-label="Open search"
          className="
            h-[50px] w-[50px]
            flex items-center justify-center
            rounded-[12px]
            bg-[#1E1E1E] text-white
            hover:bg-[#242424]
            transition
          "
        >
          <svg width="16" height="16" viewBox="0 0 19 19" fill="none" aria-hidden="true">
            <path
              d="M14.393 14.42L17.473 17.5M9.5 16C12.538 16 15 13.538 15 10.5C15 7.462 12.538 5 9.5 5C6.462 5 4 7.462 4 10.5C4 13.538 6.462 16 9.5 16Z"
              stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* CONTACT — bright gradient button */}
        <Link href={url || "#"} className="inline-block">
          <span
            className="
              inline-block p-[1px] rounded-[32px]
              bg-[linear-gradient(270deg,#59B3E4_0%,#1C3F8F_100%)]
            "
          >
            <span
              className="
                inline-flex items-center justify-center
                h-[50px] w-[250px]
                rounded-[32px]
                bg-[linear-gradient(270deg,#2B3E8C_0%,#7ED2FF_100%)]
                shadow-[0_8px_24px_rgba(94,192,255,0.25),_inset_5px_5px_8px_rgba(0,0,0,0.05)]
                [font-family:'Test_Söhne_Breit',sans-serif]
                text-white text-[16px] tracking-[1px] font-normal
                select-none transition-opacity hover:opacity-95
              "
            >
              {ctaText || "CONTACT"}
            </span>
          </span>
        </Link>
      </div>
    </header>
  );
}
