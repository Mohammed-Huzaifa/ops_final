"use client";

import { useRef, useState, useLayoutEffect, useEffect } from "react";
import Link from "next/link";

/** Centered, shared mega panel – one box for all menus (desktop) */
const PANEL_W = 2288;
const PANEL_H = 500;

/** Default suggestions for the search panel */
const DEFAULT_SUGGESTIONS = [
  "Gen AI",
  "Agentic AI",
  "AI for Business",
  "Demystifying AI/Agentic",
];

/** Helpers */
function splitIntoCols(items = [], cols = 3, rowsPerCol = 5) {
  const out = Array.from({ length: cols }, () => []);
  const max = Math.min(items.length, cols * rowsPerCol);
  for (let i = 0; i < max; i++) out[Math.floor(i / rowsPerCol)].push(items[i]);
  return out;
}
function splitTwoCols15(items = []) {
  const first15 = items.slice(0, 15);
  const left = first15.slice(0, Math.ceil(first15.length / 2));
  const right = first15.slice(left.length);
  return [left, right];
}

export default function HeaderLight({ data }) {
  if (!data) return null;

  const { logo, menu, button, ctaText, url } = (data && data.fields) || {};

// Popular search (Contentful -> Menu Item named exactly "Popular search")
const popularSearchItem = (menu || []).find(
  (m) => (m?.fields?.heading || "").trim().toLowerCase() === "popular search"
);
const popularSearchLinks = (popularSearchItem?.fields?.links || [])
  .map((l) => l?.fields)
  .filter(Boolean);

  // navbar height → used to position the panel exactly under it
  const headerRef = useRef(null);
  const [headerH, setHeaderH] = useState(88);
  useLayoutEffect(() => {
    if (headerRef.current) setHeaderH(headerRef.current.offsetHeight || 88);
  }, []);

  // DESKTOP hover panel
  const [activeIndex, setActiveIndex] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const closeT = useRef(null);
  const clearClose = () => {
    if (closeT.current) {
      clearTimeout(closeT.current);
      closeT.current = null;
    }
  };
  const openMenu = (i) => {
    clearClose();
    setActiveIndex(i);
    setIsOpen(true);
    setIsSearchOpen(false); // hide search if a menu opens
  };
  const scheduleClose = () => {
    clearClose();
    closeT.current = setTimeout(() => setIsOpen(false), 120);
  };

  // SEARCH panel state (desktop + mobile trigger)
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [history, setHistory] = useState([]);
  const searchInputRef = useRef(null);

  // hydrate history from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("og:searchHistory");
      if (raw) setHistory(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("og:searchHistory", JSON.stringify(history));
    } catch {}
  }, [history]);

  // focus the input when opening
  useEffect(() => {
    if (isSearchOpen) setTimeout(() => searchInputRef.current?.focus(), 0);
  }, [isSearchOpen]);

  const addToHistory = (term) => {
    const t = term.trim();
    if (!t) return;
    setHistory((prev) => {
      const next = [t, ...prev.filter((x) => x.toLowerCase() !== t.toLowerCase())].slice(0, 8);
      return next;
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    addToHistory(query);
  };

  const clearQuery = () => setQuery("");

  // MOBILE drawer state (new)
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileActive, setMobileActive] = useState(null);
  const toggleMobileSection = (idx) => {
    setMobileActive((cur) => (cur === idx ? null : idx));
  };

  // Current DESKTOP menu
  const current =
    typeof activeIndex === "number" ? menu?.[activeIndex]?.fields : null;

  const label = current?.heading || "";
  const links = current?.links || [];
  const subheading = current?.subheading || "";

  const isSolutions = (label || "").toLowerCase().includes("solution");
  const isIndustries = (label || "").toLowerCase().includes("industr");
  const isAI = (label || "").trim().toLowerCase() === "ai";
  const isPartners = (label || "").toLowerCase().includes("partner");

  return (
    <>
      <div style={{ fontFamily: "TestSohne, sans-serif" }}>
        {/* HEADER BAR */}
        <header
          ref={headerRef}
          className="
            fixed inset-x-0 top-0 z-[100]
            h-[135px] px-4 md:px-8 xl:px-[184px]
            flex items-center justify-between
            bg-[#F2F2F2]
          "
        >
          {/* LEFT – logo */}
          <div className="flex items-center">
            {logo?.fields?.file?.url && (
              <img
                src={`https:${logo.fields.file.url}`}
                alt="OpsGuru"
                className="h-[30px] w-auto brightness-0"
              />
            )}
          </div>

          {/* CENTER – DESKTOP nav */}
          <nav className="hidden md:flex items-center gap-2 text-black">
            {(menu || []).map((item, i) => {
              const f = item?.fields || {};
              const label = (f.heading || "").trim();

              // Hide the "Popular search" menu item from the top nav
              if (label.toLowerCase() === "popular search") return null;

              const hasLinks = (f.links || []).length > 0;
              // These two are plain links (no dropdown)
              const noDropdown = ["insights", "about"].includes(label.toLowerCase());
              const active = isOpen && activeIndex === i;

              return (
                <div
                  key={i}
                  className="relative group/nav"
                  onMouseEnter={() => (noDropdown ? null : openMenu(i))}
                  onMouseLeave={noDropdown ? undefined : scheduleClose}
                >
                  <button
                    type="button"
                    className={`
                      relative inline-flex items-center justify-center
                      h-[53px] min-w-[138px] px-5 gap-2 rounded-[12px]
                      text-[16px] leading-[20px] tracking-[0.16px] font-light
                      ${active ? "text-black bg-black/0" : "text-black/90 hover:text-black hover:bg-black/5"}
                      transition
                    `}
                  >
                    <span className="whitespace-nowrap">{label}</span>

                    {/* Chevron only for real dropdowns */}
                    {hasLinks && !noDropdown && (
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

                    {/* subtle gradient underline */}
                    {!noDropdown && (
                      <span
                        className={`
                          pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[6px]
                          h-[1px] w-[150px] rounded-full origin-left
                          transition-transform duration-300 ease-out
                          ${active ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"}
                        `}
                        style={{
                          background: "linear-gradient(268deg,#CBDDE6 1.48%, #78B8D3 98.53%)",
                        }}
                      />
                    )}
                  </button>
                </div>
              );
            })}
          </nav>

          {/* RIGHT – DESKTOP: search + contact */}
          <div className="hidden md:flex items-center justify-end gap-6">
            <button
              type="button"
              aria-label="Open search"
              onClick={() => {
                setIsSearchOpen(true);
                setIsOpen(false);
              }}
              className="flex items-center justify-center text-black transition"
            >
              <svg width="32" height="32" viewBox="0 0 19 19" fill="none">
                <path
                  d="M14.393 14.42L17.473 17.5M9.5 16C12.538 16 15 13.538 15 10.5C15 7.462 12.538 5 9.5 5C6.462 5 4 7.462 4 10.5C4 13.538 6.462 16 9.5 16Z"
                  stroke="#000"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <Link href={url || "#"} className="inline-block">
              <span className="inline-block p-[1px] rounded-[32px] bg-black">
                <span
                  className="
                    inline-flex items-center justify-center
                    h-[50px] w-[250px]
                    rounded-[32px]
                    bg-black
                    text-white text-[16px] tracking-[1px]
                    transition-opacity hover:opacity-95 select-none
                  "
                  style={{ fontFamily: "TestSohne, sans-serif" }}
                >
                  {ctaText || "Contact Us"}
                </span>
              </span>
            </Link>
          </div>

          {/* MOBILE: hamburger */}
          <div className="md:hidden flex items-center gap-3">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="h-9 w-9 flex items-center justify-center rounded-xl bg-black/10 text-black"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </header>

        {/* SEARCH PANEL – smaller centered pills, max 4 items, transparent */}
        {isSearchOpen && (
          <div
          className="
            fixed left-1/2 z-[120] overflow-hidden
            rounded-2xl border border-black/10
            bg-[#F2F2F2]/95 shadow-[0_24px_80px_rgba(0,0,0,0.15)]
            -translate-x-1/2
          "
          style={{
            width: `${PANEL_W}px`,
            height: `${PANEL_H}px`,
            top: `${headerH}px`,                // <– align with other dropdowns
            maxWidth: "calc(100vw - 64px)",
            maxHeight: "calc(100vh - 64px)",
          }}
          role="dialog"
          aria-label="Search"
          onKeyDown={(e) => {
            if (e.key === "Escape") setIsSearchOpen(false);
          }}
        >
            <div className="h-full w-full px-10 py-8 flex flex-col gap-4">
  {/* Top search bar – shorter & centered */}
  <form onSubmit={handleSubmit}>
    <div className="relative mx-auto w-full max-w-[560px]">
      <input
        ref={searchInputRef}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search content"
        className="
          w-full h-[38px] pl-10 pr-4 rounded-full
          bg-black/10 text-black placeholder:text-black/55
          outline-none ring-1 ring-black/10 focus:ring-black/20
          text-[14px]
        "
      />
      <span className="absolute left-3 top-1/2 -translate-y-1/2 opacity-80">
        <svg width="14" height="14" viewBox="0 0 19 19" fill="none">
          <path
            d="M14.393 14.42L17.473 17.5M9.5 16C12.538 16 15 13.538 15 10.5C15 7.462 12.538 5 9.5 5C6.462 5 4 7.462 4 10.5C4 13.538 6.462 16 9.5 16Z"
            stroke="#000"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </div>
  </form>

  {/* Popular search row (chips) – from Contentful "Popular search" item */}
  {popularSearchLinks.length > 0 && (
    <>
      <div className="mx-auto w-full max-w-[560px] text-black/55 text-[11px] tracking-[0.12em] uppercase px-1 pt-3">
        Popular search
      </div>

      <div className="mx-auto w-full max-w-[560px] flex flex-wrap gap-2 pb-1">
        {popularSearchLinks.map((lf, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              const term = (lf.heading || "").trim();
              if (!term) return;
              setQuery(term);
              addToHistory(term);
            }}
            className="
              h-[28px] rounded-full px-3 text-[12px]
              text-black/85 bg-black/10 hover:bg-black/15
              outline-none ring-1 ring-black/10 hover:ring-black/20
              transition
            "
          >
            {lf.heading || "–"}
          </button>
        ))}
      </div>
    </>
  )}

  {/* Results label */}
  <div className="mx-auto w-full max-w-[560px] text-black/55 text-[11px] tracking-[0.12em] uppercase px-1 mt-3">
    SEARCH RESULTS
  </div>

  {/* History / default suggestions (max 4 items) */}
  <div className="mx-auto w-full max-w-[560px]">
    {(history.length ? history : DEFAULT_SUGGESTIONS)
      .slice(0, 4)
      .map((term, i) => (
        <button
          key={`${term}-${i}`}
          type="button"
          onClick={() => {
            setQuery(term);
            addToHistory(term);
          }}
          className="group flex items-center gap-3 py-1.5 text-black/85 hover:text-black text-[14px]"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 19 19"
            fill="none"
            className="opacity-70 group-hover:opacity-100"
          >
            <path
              d="M14.393 14.42L17.473 17.5M9.5 16C12.538 16 15 13.538 15 10.5C15 7.462 12.538 5 9.5 5C6.462 5 4 7.462 4 10.5C4 13.538 6.462 16 9.5 16Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{term}</span>
        </button>
      ))}
  </div>
</div>

          </div>
        )}

        {/* CENTERED DESKTOP MEGA PANEL – menus (hidden while search is open) */}
        {isOpen && !isSearchOpen && (links?.length || 0) > 0 && (
          <div
            className="
              fixed left-1/2 -translate-x-1/2 z-[120] overflow-hidden
              rounded-2xl border border-black/10
              bg-[#F2F2F2]/95 shadow-[0_24px_80px_rgba(0,0,0,0.15)]
            "
            style={{
              width: `${PANEL_W}px`,
              height: `${PANEL_H}px`,
              top: `${headerH}px`,
              maxWidth: "calc(100vw - 64px)",
            }}
            onMouseEnter={clearClose}
            onMouseLeave={scheduleClose}
            role="menu"
            aria-label={`${label} menu`}
          >
            {/* AI – two equal columns with full-height center divider */}
            {isAI ? (
              <div className="h-full w-full px-60  py-8 flex flex-col gap-6">
                {(subheading || label) && (
                  <div className="text-black text-[24px] leading-[30px] mt-10 font-semibold [font-family:'Test_Söhne_Breit',sans-serif]">
                    {subheading || label}
                  </div>
                )}
                <div className="flex items-center justify-between gap-10 h-full">
                  {/* left card */}
                  {links[0] ? (
                    <Link
                      href={links[0]?.fields?.url || "#"}
                      className="flex items-start gap-4 w-[520px] min-h-[116px]"
                    >
                      {links[0]?.fields?.icon?.fields?.file?.url ? (
                        <img
                          src={`https:${links[0].fields.icon.fields.file.url}`}
                          alt=""
                          className="w-[42px] h-[42px] object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <span className="w-[42px] h-[42px]" />
                      )}
                      <div className="flex flex-col gap-2">
                        <div className="text-black text-[20px] leading-[30px] font-semibold [font-family:'Test_Söhne_Breit',sans-serif] w-[241px]">
                          {links[0]?.fields?.heading || ""}
                        </div>
                        {typeof links[0]?.fields?.description === "string" && (
                          <p className="text-black/85 text-[16px] leading-[24px] font-normal [font-family:'Test_Söhne',sans-serif] w-[488px]">
                            {links[0].fields.description}
                          </p>
                        )}
                      </div>
                    </Link>
                  ) : (
                    <div className="w-[520px]" />
                  )}

                  {/* center divider */}
                  <div className="shrink-0 h-[193px] w-[0.7px] bg-black/90" />

                  {/* right card */}
                  {links[1] ? (
                    <Link
                      href={links[1]?.fields?.url || "#"}
                      className="flex items-start gap-4 w-[520px] min-h-[116px]"
                    >
                      {links[1]?.fields?.icon?.fields?.file?.url ? (
                        <img
                          src={`https:${links[1].fields.icon.fields.file.url}`}
                          alt=""
                          className="w-[42px] h-[42px] object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <span className="w-[42px] h-[42px]" />
                      )}
                      <div className="flex flex-col gap-2">
                        <div className="text-black text-[20px] leading-[30px] font-semibold [font-family:'Test_Söhne_Breit',sans-serif] w-[241px]">
                          {links[1]?.fields?.heading || ""}
                        </div>
                        {typeof links[1]?.fields?.description === "string" && (
                          <p className="text-black/85 text-[16px] leading-[24px] font-normal [font-family:'Test_Söhne',sans-serif] w-[488px]">
                            {links[1].fields.description}
                          </p>
                        )}
                      </div>
                    </Link>
                  ) : (
                    <div className="w-[520px]" />
                  )}
                </div>
              </div>
            ) : isPartners ? (
              /* PARTNERS – logos only + right copy with divider (original colors) */
              <div className="h-full w-full px-8 py-10 flex flex-col gap-6 ml-24">
                <div className="text-black text-[24px] leading-[30px] font-semibold [font-family:'Test_Söhne_Breit',sans-serif]">
                  {label}
                </div>
                <div className="flex items-start gap-10 mt-20">
                  <div className="flex-[0_0_auto] w-[969px] h-[264px]">
                    <div className="grid grid-cols-3 gap-x-[39px] gap-y-[28px]">
                      {(links || [])
                        .filter(
                          (l) =>
                            l?.fields?.icon?.fields?.file?.url ||
                            l?.fields?.logo?.fields?.file?.url
                        )
                        .map((l, i) => {
                          const lf = l.fields || {};
                          const iconUrl =
                            lf.icon?.fields?.file?.url ||
                            lf.logo?.fields?.file?.url ||
                            "";
                          return (
                            <Link
                              key={i}
                              href={lf.url || "#"}
                              className="w-[297px] h-[52px] rounded-md flex items-center justify-center"
                            >
                              {iconUrl ? (
                                <img
                                  src={`https:${iconUrl}`}
                                  alt={lf.heading || "Partner"}
                                  className="w-[128px] h-[45px] object-contain opacity-95"
                                  loading="lazy"
                                />
                              ) : null}
                            </Link>
                          );
                        })}
                    </div>
                  </div>
                  <div className="h-[193px] w-[0.7px] bg-black/90" />
                  {subheading ? (
                    <p className="w-[384px] text-black text-[16px] leading-[24px] mr-10 font-light [font-family:'Test_Söhne',sans-serif]">
                      {subheading}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : isIndustries ? (
              /* INDUSTRIES – 3 columns/5 rows */
              <div className="h-full w-full px-36 py-6 flex gap-10">
                <div className="flex-[0_0_952px] flex flex-col gap-[85px] overflow-hidden">
                  <div className="flex items-start gap-8 mt-10">
                    <div className="text-black text-[24px] leading-[30px] font-semibold [font-family:'Test_Söhne_Breit',sans-serif]">
                      {label}
                    </div>
                    {subheading ? (
                      <p className="w-[412px] text-black/90 text-[16px] leading-[24px] font-light [font-family:'Test_Söhne',sans-serif]">
                        {subheading}
                      </p>
                    ) : null}
                  </div>
                  <div className="flex items-start gap-[161px]">
                    {splitIntoCols(links, 3, 5).map((col, cIdx) => (
                      <div key={cIdx} className="flex flex-col gap-2">
                        {col.map((l, j) => {
                          const lf = l?.fields || {};
                          return (
                            <Link
                              key={j}
                              href={lf.url || "#"}
                              className="text-black/90 hover:text-black text-[16px] leading-[30px] [font-family:'Test_Söhne',sans-serif]"
                            >
                              {lf.heading || "–"}
                            </Link>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex-1 relative hidden md:block">
                  {current?.icon?.fields?.file?.url && (
                    <img
                      src={`https:${current.icon.fields.file.url}`}
                      alt={label || "Industries"}
                      className="absolute right-0 top-1/2 -translate-y-1/2 w-[480px] h-auto object-contain"
                      style={{ filter: 'hue-rotate(200deg) saturate(1.5) brightness(0.9)' }}
                      loading="lazy"
                    />
                  )}
                </div>

              </div>
            ) : (
              /* default / solutions – 4 columns with gentle hover zoom */
            <div className="h-full w-full p-6 flex flex-col gap-6 pl-20">
              <div className="text-black/90 text-[24px] leading-[18px] font-bold pl-20 [font-family:'Test_Söhne_Breit',sans-serif] mt-4">
                {label}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {links.map((l, i) => {
                  const lf = l?.fields || {};
                  const iconUrl = lf.icon?.fields?.file?.url && `https:${lf.icon.fields.file.url}`;

                  const subText =
                    typeof lf.subheading === "string"
                      ? lf.subheading
                      : lf.subheading?.content
                          ?.map((b) => (b?.content || []).map((s) => s?.value || "").join(""))
                          .join(" ")
                          .trim();

                  return (
                    <Link
                      key={i}
                      href={lf.url || "#"}
                      className={`${i > 0 ? "relative md:pl-10" : ""} group/item block`}
                    >
                      {/* short, brighter divider between columns */}
                      {i > 0 && (
                        <span
                          aria-hidden="true"
                          className="hidden md:block absolute left-0 top-1/2 -translate-y-1/4 h-[72px] w-[2px] bg-black/30 rounded-full"
                        />
                      )}

                      <div className="flex items-start gap-6 mt-32 transform-gpu transition-transform duration-500 ease-out group-hover/item:scale-[1.06]">
                        {iconUrl ? (
                          <img
                            src={iconUrl}
                            alt=""
                            className={`w-[40px] h-[40px] mt-[2px] ${isSolutions ? "" : ""}`}
                            loading="lazy"
                          />
                        ) : (
                          <span className="w-[40px] h-[40px] inline-block" />
                        )}

                        <div className="flex flex-col gap-3 md:max-w-[320px]">
                          <div className="text-black text-[24px] leading-[32px] font-semibold [font-family:'Test_Söhne_Breit',sans-serif]">
                            {lf.heading || "Untitled"}
                          </div>

                          {subText && (
                            <p className="text-black/80 text-[15px] leading-[23px]">
                              {subText}
                            </p>
                          )}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            )}
          </div>
        )}

        {/* ===== MOBILE DRAWER (kept) ===== */}
        {mobileOpen && (
          <div className="md:hidden fixed inset-0 z-[9999] bg-black/20">
            <div className="absolute inset-x-2 top-2 bottom-2 rounded-[28px] bg-[#F2F2F2] text-black overflow-hidden flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.20)]">
              {/* Header */}
              <div className="flex items-center justify-between px-7 pt-4 pb-2">
                <div className="flex items-center gap-2">
                  {logo?.fields?.file?.url ? (
                    <img
                      src={`https:${logo.fields.file.url}`}
                      alt="OpsGuru"
                      className="h-[20px] w-auto brightness-0"
                    />
                  ) : (
                    <span className="text-[16px] font-semibold tracking-wide">opsguru</span>
                  )}
                </div>
                <button
                  aria-label="Close"
                  onClick={() => setMobileOpen(false)}
                  className="h-9 w-9 flex items-center justify-center text-black/90"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                  </svg>
                </button>
              </div>

              {/* Scrollable */}
              <div className="flex-1 overflow-y-auto px-5">
                <div className="mx-auto w-full max-w=[340px] px-1 pt-6 pb-2 space-y-9 mt-20">
                  {(menu || []).map((item, idx) => {
                    const f = item?.fields || {};
                    const sectionLabel = (f.heading || "").trim();
                    const isNonDropdown = /^(about|insights)\b/i.test(sectionLabel);

                    const lks = f.links || [];
                    const mOpen = mobileActive === idx;

                    const sectionIsAI = sectionLabel.toLowerCase() === "ai" || sectionLabel.toLowerCase().includes("gen ai");
                    const sectionIsSolutions = sectionLabel.toLowerCase().includes("solution");
                    const sectionIsIndustries = sectionLabel.toLowerCase().includes("industr");
                    const sectionIsPartners = sectionLabel.toLowerCase().includes("partner");

                    return (
                      <div key={idx}>
                        <button
                          type="button"
                          onClick={() => toggleMobileSection(idx)}
                          className="group w-full flex items-center gap-2 text-black/90 pl-2 pr-1"
                        >
                          <span className="text-[15px]">{sectionLabel}</span>
                          <svg
                            width="14"
                            height="8"
                            viewBox="0 0 15 8"
                            className={`mt-[1px] transition ${mOpen ? "rotate-180" : ""}`}
                            aria-hidden="true"
                          >
                            <defs>
                              <linearGradient id={`mChevron-${idx}`} x1="15" y1="4" x2="0" y2="4">
                                <stop offset="0" stopColor="#CBDDE6" />
                                <stop offset="1" stopColor="#78B8D3" />
                              </linearGradient>
                            </defs>
                            <path
                              d="M1 1.25L7.5 6.75L14 1.25"
                              fill="none"
                              stroke={`url(#mChevron-${idx})`}
                              strokeWidth="1.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>

                        {mobileActive !== idx ? null : (
                          <div className="mt-4 pl-2">
                            {sectionIsSolutions || sectionIsAI ? (
                              <div className="space-y-10">
                              {lks.map((l, i) => {
                                const lf = l?.fields || {};
                                const iconUrl =
                                  lf.icon?.fields?.file?.url || lf.logo?.fields?.file?.url || "";
                                return (
                                  <Link key={i} href={lf.url || "#"} className="flex items-center gap-4 py-2 pl-1">
                                    {iconUrl ? (
                                      <img
                                        src={`https:${iconUrl}`}
                                        alt=""
                                        className="w-[24px] h-[24px] object-contain"
                                        loading="lazy"
                                      />
                                    ) : (
                                      <span className="w-[24px] h-[24px]" />
                                    )}
                                    <span
                                      className="text-black text-[16px] leading-[24px]"
                                      style={{ fontFamily: "TestSohne, sans-serif" }}
                                    >
                                      {lf.heading || "–"}
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                            ) : sectionIsIndustries ? (
                              <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                                {lks.slice(0, 15).map((l, i) => {
                                  const lf = l?.fields || {};
                                  return (
                                    <Link key={i} href={lf.url || "#"} className="text-[13px] text-black/85">
                                      {lf.heading || "–"}
                                    </Link>
                                  );
                                })}
                              </div>
                            ) : sectionIsPartners ? (
                              <div className="space-y-5">
                                {lks
                                  .filter(
                                    (l) =>
                                      l?.fields?.icon?.fields?.file?.url ||
                                      l?.fields?.logo?.fields?.file?.url
                                  )
                                  .map((l, i) => {
                                    const lf = l?.fields || {};
                                    const iconUrl =
                                      lf.icon?.fields?.file?.url ||
                                      lf.logo?.fields?.file?.url ||
                                      "";
                                    return (
                                      <Link key={i} href={lf.url || "#"} className="flex items-center">
                                        {iconUrl ? (
                                          <img
                                            src={`https:${iconUrl}`}
                                            alt={lf.heading || "Partner"}
                                            className="w-[120px] h-[42px] object-contain opacity-95"
                                            loading="lazy"
                                          />
                                        ) : null}
                                      </Link>
                                    );
                                  })}
                              </div>
                            ) : (
                              <div className="space-y-3">
                                {lks.map((l, i) => {
                                  const lf = l?.fields || {};
                                  return (
                                    <Link key={i} href={lf.url || "#"} className="text-[14px] text-black/85">
                                      {lf.heading || "–"}
                                    </Link>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Search item – stays in the list */}
                  {mobileActive === null && (
                    <button
                      type="button"
                      onClick={() => { setIsSearchOpen(true); setMobileOpen(false); }}
                      className="flex items-center gap-2 text-black/85 pl-2"
                    >
                      <svg width="14" height="14" viewBox="0 0 19 19" fill="none">
                        <path d="M14.393 14.42L17.473 17.5M9.5 16C12.538 16 15 13.538 15 10.5C15 7.462 12.538 5 9.5 5C6.462 5 4 7.462 4 10.5C4 13.538 6.462 16 9.5 16Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span className="text-[14px]">Search</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Sticky footer contact */}
              <div className="sticky bottom-0 z-[1] bg-[#F2F2F2]/92 backdrop-blur supports-[backdrop-filter]:backdrop-blur px-5 pt-5 pb-7">
                <div className="mx-auto w-full max-w-[340px]">
                  <Link href={url || "#"} className="block">
                    <span
                      className="
                        block mx-auto rounded-full
                        h-[44px] w-[220px]
                        bg-black
                        text-white text-[13px] tracking-[0.04em]
                        flex items-center justify-center
                      "
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                    >
                      {ctaText || "CONTACT"}
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}