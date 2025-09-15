"use client";

import { useRef, useState, useLayoutEffect, useEffect } from "react";
import Link from "next/link";

/** Centered, shared mega panel — one box for all menus (desktop) */
const PANEL_W = 1420;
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

export default function Header({ data }) {
  if (!data) return null;

  const { logo, menu, button, ctaText, url } = (data && data.fields) || {};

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
            bg-[#0A0A0A]/30 backdrop-blur-lg
          "
        >
          {/* LEFT — logo */}
          <div className="flex items-center">
            {logo?.fields?.file?.url && (
              <img
                src={`https:${logo.fields.file.url}`}
                alt="OpsGuru"
                className="h-[30px] w-auto"
              />
            )}
          </div>

          {/* CENTER — DESKTOP nav */}
          <nav className="hidden md:flex items-center gap-2 text-white" style={{ fontFamily: "TestSohne, sans-serif" }}>
            {(menu || []).map((item, i) => {
              const f = item?.fields || {};
              const hasLinks = (f.links || []).length > 0;
              const active = isOpen && activeIndex === i;
              return (
                <div
                  key={i}
                  className="relative group/nav"
                  onMouseEnter={() => openMenu(i)}
                  onMouseLeave={scheduleClose}
                >
                  <button
                    type="button"
                    className={`
                      relative inline-flex items-center justify-center
                      h-[53px] min-w-[138px] px-5 gap-2 rounded-[12px]
                      text-[16px] leading-[20px] tracking-[0.16px] font-light
                      ${active ? "text-white bg:white/0" : "text-white/90 hover:text-white hover:bg-white/5"}
                      transition
                    `}
                  >
                    <span className="whitespace-nowrap">{f.heading || ""}</span>
                    {hasLinks && (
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
                    <span
                      className={`
                        pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[6px]
                        h-[1px] w-[150px] rounded-full origin-left
                        transition-transform duration-300 ease-out
                        ${active ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"}
                      `}
                      style={{
                        background:
                          "linear-gradient(268deg,#CBDDE6 1.48%, #78B8D3 98.53%)",
                      }}
                    />
                  </button>
                </div>
              );
            })}
          </nav>

          {/* RIGHT — DESKTOP: search + contact */}
          <div className="hidden md:flex items-center justify-end gap-6">
            <button
              type="button"
              aria-label="Open search"
              onClick={() => {
                setIsSearchOpen(true);
                setIsOpen(false);
              }}
              className="flex items-center justify-center text-white transition"
            >
              <svg width="32" height="32" viewBox="0 0 19 19" fill="none">
                <path
                  d="M14.393 14.42L17.473 17.5M9.5 16C12.538 16 15 13.538 15 10.5C15 7.462 12.538 5 9.5 5C6.462 5 4 7.462 4 10.5C4 13.538 6.462 16 9.5 16Z"
                  stroke="#fff"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <Link href={url || "#"} className="inline-block">
              <span className="inline-block p-[1px] rounded-[32px] bg-[linear-gradient(270deg,#59B3E4_0%,#1C3F8F_100%)]">
                <span
                  className="
                    inline-flex items-center justify-center
                    h-[50px] w-[250px]
                    rounded-[32px]
                    bg-[linear-gradient(270deg,#2B3E8C_0%,#7ED2FF_100%)]
                    shadow-[0_8px_24px_rgba(94,192,255,0.25),_inset_5px_5px_8px_rgba(0,0,0,0.05)]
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
              className="h-9 w-9 flex items-center justify-center rounded-xl bg-[#1E1E1E] text-white/90"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </header>

        {/* SEARCH PANEL — smaller centered pills, max 4 items, transparent */}
        {isSearchOpen && (
          <div
            className="
              fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[120] overflow-hidden
              rounded-2xl border border-white/10
              bg-[#0B0B0B]/95 shadow-[0_24px_80px_rgba(0,0,0,0.55)]
            "
            style={{
              width: `${PANEL_W}px`,
              height: `${PANEL_H}px`,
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
              {/* top search bar — shorter & centered */}
              <form onSubmit={handleSubmit}>
                <div className="relative mx-auto w-full max-w-[560px]">
                  <input
                    ref={searchInputRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search content"
                    className="
                      w-full h-[38px] pl-10 pr-4 rounded-full
                      bg-white/10 text-white placeholder:text-white/55
                      outline-none ring-1 ring-white/10 focus:ring-white/20
                      [font-family:'Test_Söhne',sans-serif] text-[14px]
                    "
                  />
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 opacity-80">
                    <svg width="14" height="14" viewBox="0 0 19 19" fill="none">
                      <path
                        d="M14.393 14.42L17.473 17.5M9.5 16C12.538 16 15 13.538 15 10.5C15 7.462 12.538 5 9.5 5C6.462 5 4 7.462 4 10.5C4 13.538 6.462 16 9.5 16Z"
                        stroke="#fff"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </form>

              {/* label — aligned with column */}
              <div className="mx-auto w-full max-w-[560px] text-white/55 text-[11px] tracking-[0.12em] uppercase px-1">
                SEARCH RESULTS
              </div>

              {/* filter pill — smaller & centered */}
              <div className="flex items-center justify-center">
                <div className="relative h-[32px] px-8 rounded-full bg-white/10 text-white/90 flex items-center gap-4">
                  <span className="absolute left-3">
                    <svg width="12" height="12" viewBox="0 0 19 19" fill="none">
                      <path
                        d="M14.393 14.42L17.473 17.5M9.5 16C12.538 16 15 13.538 15 10.5C15 7.462 12.538 5 9.5 5C6.462 5 4 7.462 4 10.5C4 13.538 6.462 16 9.5 16Z"
                        stroke="#fff"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="[font-family:'Test_Söhne',sans-serif] text-[13px] pl-3">All</span>
                  <button
                    type="button"
                    onClick={() => {
                      clearQuery();
                      setHistory([]);
                    }}
                    className="text-white/70 hover:text-white"
                    aria-label="Clear"
                  >
                    ×
                  </button>
                </div>
              </div>

              {/* history — max 4 items, aligned with column */}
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
                      className="group flex items-center gap-3 py-1.5 text-white/85 hover:text-white [font-family:'Test_Söhne',sans-serif] text-[14px]"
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

        {/* CENTERED DESKTOP MEGA PANEL — menus (hidden while search is open) */}
        {isOpen && !isSearchOpen && (links?.length || 0) > 0 && (
          <div
            className="
              fixed left-1/2 -translate-x-1/2 z-[120] overflow-hidden
              rounded-2xl border border-white/10
              bg-[#0B0B0B]/95 shadow-[0_24px_80px_rgba(0,0,0,0.55)]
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
            {/* AI — two equal columns with full-height center divider */}
            {isAI ? (
              <div className="h-full w-full px-10 py-8 flex flex-col gap-6">
                {(subheading || label) && (
                  <div className="text-white text-[24px] leading-[30px] font-semibold [font-family:'Test_Söhne_Breit',sans-serif]">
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
                          className="w-[42px] h-[42px] grayscale brightness-0 invert"
                          loading="lazy"
                        />
                      ) : (
                        <span className="w-[42px] h-[42px]" />
                      )}
                      <div className="flex flex-col gap-2">
                        <div className="text-white text-[20px] leading-[30px] font-semibold [font-family:'Test_Söhne_Breit',sans-serif] w-[241px]">
                          {links[0]?.fields?.heading || ""}
                        </div>
                        {typeof links[0]?.fields?.description === "string" && (
                          <p className="text-white/85 text-[16px] leading-[24px] font-normal [font-family:'Test_Söhne',sans-serif] w-[488px]">
                            {links[0].fields.description}
                          </p>
                        )}
                      </div>
                    </Link>
                  ) : (
                    <div className="w-[520px]" />
                  )}

                  {/* center divider */}
                  <div className="shrink-0 h-[193px] w-[0.7px] bg-white/90" />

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
                          className="w-[42px] h-[42px] grayscale brightness-0 invert"
                          loading="lazy"
                        />
                      ) : (
                        <span className="w-[42px] h-[42px]" />
                      )}
                      <div className="flex flex-col gap-2">
                        <div className="text-white text-[20px] leading-[30px] font-semibold [font-family:'Test_Söhne_Breit',sans-serif] w-[241px]">
                          {links[1]?.fields?.heading || ""}
                        </div>
                        {typeof links[1]?.fields?.description === "string" && (
                          <p className="text-white/85 text-[16px] leading-[24px] font-normal [font-family:'Test_Söhne',sans-serif] w-[488px]">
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
              /* PARTNERS — logos only + right copy with divider */
              <div className="h-full w-full px-8 py-6 flex flex-col gap-6">
                <div className="text-white text-[24px] leading-[30px] font-semibold [font-family:'Test_Söhne_Breit',sans-serif]">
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
                                  className="w-[128px] h-[45px] object-contain filter grayscale brightness-0 invert opacity-95"
                                  loading="lazy"
                                />
                              ) : null}
                            </Link>
                          );
                        })}
                    </div>
                  </div>
                  <div className="h-[193px] w-[0.7px] bg-white/90" />
                  {subheading ? (
                    <p className="w-[384px] text-white text-[16px] leading-[24px] font-light [font-family:'Test_Söhne',sans-serif]">
                      {subheading}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : isIndustries ? (
              /* INDUSTRIES — 3 columns/5 rows */
              <div className="h-full w-full px-8 py-6 flex gap-10">
                <div className="flex-[0_0_952px] flex flex-col gap-[85px] overflow-hidden">
                  <div className="flex items-start gap-8 mt-10">
                    <div className="text-white text-[24px] leading-[30px] font-semibold [font-family:'Test_Söhne_Breit',sans-serif]">
                      {label}
                    </div>
                    {subheading ? (
                      <p className="w-[412px] text-white/90 text-[16px] leading-[24px] font-light [font-family:'Test_Söhne',sans-serif]">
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
                              className="text-white/90 hover:text-white text-[16px] leading-[30px] [font-family:'Test_Söhne',sans-serif]"
                            >
                              {lf.heading || "—"}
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
                      className="absolute right-0 top-1/2 -translate-y-1/2 w-[380px] h-auto object-contain"
                      loading="lazy"
                    />
                  )}
                </div>

              </div>
            ) : (
              /* default / solutions — 4 columns with gentle hover zoom */
              <div className="h-full w-full p-6 flex flex-col gap-6">
                <div className="text-white/90 text-[24px] leading-[18px] font-bold [font-family:'Test_Söhne_Breit',sans-serif] mt-4">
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
                            ?.map(b => (b?.content || []).map(s => s?.value || "").join(""))
                            .join(" ")
                            .trim();

                    return (
                      <Link
                        key={i}
                        href={lf.url || "#"}
                        className={`${i > 0 ? "md:border-l md:border-white/10 md:pl-10" : ""} group/item block`}
                      >
                        <div className="flex items-start gap-6 mt-32 transform-gpu transition-transform duration-500 ease-out group-hover/item:scale-[1.06]">
                          {iconUrl ? (
                            <img
                              src={iconUrl}
                              alt=""
                              className={`w-[40px] h-[40px] mt-[2px] ${isSolutions ? "grayscale brightness-0 invert" : ""}`}
                              loading="lazy"
                            />
                          ) : (
                            <span className="w-[40px] h-[40px] inline-block" />
                          )}

                          <div className="flex flex-col gap-3 md:max-w-[320px]">
                            <div className="text-white text-[24px] leading-[32px] font-semibold [font-family:'Test_Söhne_Breit',sans-serif]">
                              {lf.heading || "Untitled"}
                            </div>

                            {subText && (
                              <p className="text-white/80 text-[15px] leading-[23px]">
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
          <div className="md:hidden fixed inset-0 z-[9999] bg-black/60">
            <div className="absolute inset-x-2 top-2 bottom-2 rounded-[28px] bg-[#121212] text-white overflow-hidden flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
              {/* Header */}
              <div className="flex items-center justify-between px-5 pt-4 pb-2">
                <div className="flex items-center gap-2">
                  {logo?.fields?.file?.url ? (
                    <img
                      src={`https:${logo.fields.file.url}`}
                      alt="OpsGuru"
                      className="h-[20px] w-auto"
                    />
                  ) : (
                    <span className="text-[16px] font-semibold tracking-wide">opsguru</span>
                  )}
                </div>
                <button
                  aria-label="Close"
                  onClick={() => setMobileOpen(false)}
                  className="h-9 w-9 flex items-center justify-center text-white/90"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                  </svg>
                </button>
              </div>

              {/* Scrollable */}
              <div className="flex-1 overflow-y-auto">
                <div className="mx-auto w-full max-w=[340px] px-1 pt-6 pb-2 space-y-9 mt-20">
                  {(menu || []).map((item, idx) => {
                    const f = item?.fields || {};
                    const sectionLabel = (f.heading || "").trim();
                    const lks = f.links || [];
                    const mOpen = mobileActive === idx;

                    const sectionIsAI = sectionLabel.toLowerCase() === "ai" || sectionLabel.toLowerCase().includes("gen ai");
                    const sectionIsSolutions = sectionLabel.toLowerCase().includes("solution");
                    const sectionIsIndustries = sectionLabel.toLowerCase().includes("industr");
                    const sectionIsPartners = sectionLabel.toLowerCase().includes("partner");

                    if (mobileActive !== null && idx !== mobileActive && idx !== mobileActive + 1) {
                      return null;
                    }

                    return (
                      <div key={idx}>
                        <button
                          type="button"
                          onClick={() => toggleMobileSection(idx)}
                          className="group w-full flex items-center gap-2 text-white/90 pl-2 pr-1"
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
                              <div className="space-y-5">
                                {lks.map((l, i) => {
                                  const lf = l?.fields || {};
                                  const iconUrl =
                                    lf.icon?.fields?.file?.url || lf.logo?.fields?.file?.url || "";
                                  return (
                                    <Link key={i} href={lf.url || "#"} className="flex items-center gap-3">
                                      {iconUrl ? (
                                        <img
                                          src={`https:${iconUrl}`}
                                          alt=""
                                          className="w-[22px] h-[22px] object-contain grayscale brightness-0 invert"
                                          loading="lazy"
                                        />
                                      ) : (
                                        <span className="w-[22px] h-[22px]" />
                                      )}
                                      <span className="text-[14px] text-white/90" style={{ fontFamily: "TestSohne, sans-serif" }}>{lf.heading || "—"}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                            ) : sectionIsIndustries ? (
                              <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                                {lks.slice(0, 15).map((l, i) => {
                                  const lf = l?.fields || {};
                                  return (
                                    <Link key={i} href={lf.url || "#"} className="text-[13px] text-white/85">
                                      {lf.heading || "—"}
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
                                            className="w-[120px] h-[42px] object-contain filter grayscale brightness-0 invert opacity-95"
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
                                    <Link key={i} href={lf.url || "#"} className="text-[14px] text-white/85">
                                      {lf.heading || "—"}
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

                  {/* Search item — stays in the list */}
                  {mobileActive === null && (
                    <button
                      type="button"
                      onClick={() => { setIsSearchOpen(true); setMobileOpen(false); }}
                      className="flex items-center gap-2 text-white/85 pl-2"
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
              <div className="sticky bottom-0 z-[1] bg-[#121212]/92 backdrop-blur supports-[backdrop-filter]:backdrop-blur px-5 pt-5 pb-7">
                <div className="mx-auto w-full max-w-[340px]">
                  <Link href={url || "#"} className="block">
                    <span
                      className="
                        block mx-auto rounded-full
                        h-[44px] w-[220px]
                        bg-[linear-gradient(270deg,#2B3E8C_0%,#7ED2FF_100%)]
                        text-white text-[13px] tracking-[0.04em]
                        shadow-[0_12px_24px_rgba(94,192,255,0.20)]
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
