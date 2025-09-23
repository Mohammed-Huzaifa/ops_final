"use client";

import { useRef, useState, useLayoutEffect, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ContactModal from "./ContactModal";

/** Centered, shared mega panel — one box for all menus (desktop) */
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

export default function Header({ data }) {
  if (!data) return null;

  const { logo, menu, button, ctaText, url } = (data && data.fields) || {};

  const pathname = usePathname();
  // ❷ update helper to accept locale and build localized hrefs
  // Unified href builder (no locale segments). Handles external urls, relative urls, and slugs.
  const hrefFor = (label, f = {}) => {
    const ll = (label || "").trim().toLowerCase();
    const url = f?.url || f?.href || "";
    const slug = f?.slug || f?.pageSlug || f?.path || "";
    if (url) {
      // Absolute external
      if (/^https?:\/\//.test(url)) return url;
      // Relative provided
      return url.startsWith("/") ? url : `/${url}`;
    }
    // Section path inference (Solutions, AI, Industries, Partners)
    const section = ll.includes("solution")
      ? "solutions"
      : ll === "ai"
      ? "ai"
      : ll.includes("industr")
      ? "industries"
      : ll.includes("partner")
      ? "partners"
      : ll;
    if (slug) return `/${section}/${slug}`;

    // Top-level pages
    if (ll === "insights") return "/insights";
    if (ll === "about") return "/about-us";
    if (ll === "contact") return "/contact";

    return "#";
  };

  // Popular search (Contentful -> Menu Item named exactly "Popular search")
  // Popular search (Contentful -> Menu Item with heading "Popular search")
  const popularSearchItem = (menu || []).find(
    (m) => (m?.fields?.heading || "").trim().toLowerCase() === "popular search"
  );
  const popularSearchLinks = popularSearchItem?.fields?.links || [];

  // navbar height → used to position the panel exactly under it
  const headerRef = useRef(null);
  const [headerH, setHeaderH] = useState(88);
  useLayoutEffect(() => {
    if (headerRef.current) setHeaderH(headerRef.current.offsetHeight || 88);
  }, []);

  // DESKTOP hover panel
  const [activeIndex, setActiveIndex] = useState(null);
  const [isOpen, setIsOpen] = useState(true);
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

  // NEW: ref to the search panel + outside-click / Escape close
  const searchPanelRef = useRef(null);
  useEffect(() => {
    if (!isSearchOpen) return;
    const onDocClick = (e) => {
      if (searchPanelRef.current && searchPanelRef.current.contains(e.target))
        return;
      if (
        e.target &&
        e.target.closest &&
        e.target.closest("[data-search-toggle]")
      )
        return;
      setIsSearchOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setIsSearchOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [isSearchOpen]);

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
      const next = [
        t,
        ...prev.filter((x) => x.toLowerCase() !== t.toLowerCase()),
      ].slice(0, 8);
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

  // Contact modal state
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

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
            h-[135px] px-0 md:px-8 xl:px-[135px]
            grid grid-cols-[1fr_auto_1fr] items-center gap-x-6 md:gap-x-8 lg:gap-x-10
            bg-[#0A0A0A]/30 backdrop-blur-lg
          "
        >
          {/* LEFT — logo */}
          <div className="flex items-center shrink-0 justify-self-start min-w-[180px] md:min-w-[200px] lg:min-w-[220px] xl:min-w-[240px]">
            {logo?.fields?.file?.url && (
              <Link href="/" aria-label="Home">
                <img
                  src={`https:${logo.fields.file.url}`}
                  alt="OpsGuru"
                  className="block w-auto h-[32px] md:h-[34px] lg:h-[36px] xl:h-[38px] 2xl:h-[40px] select-none"
                  draggable="false"
                />
              </Link>
            )}
          </div>

          {/* CENTER — DESKTOP nav */}
          <nav className="hidden md:flex items-center justify-self-center gap-2 text-white">
            {(menu || []).map((item, i) => {
              const f = item?.fields || {};
              const label = (f.heading || "").trim();

              // Hide the "Popular search" pseudo-item
              if (label.toLowerCase() === "popular search") return null;

              const hasLinks = (f.links || []).length > 0;
              const noDropdown = ["insights", "about"].includes(
                label.toLowerCase()
              );
              const active = isOpen && activeIndex === i;

              // PLAIN LINK: insights / about — make them real links + show gradient underline on hover
              if (noDropdown) {
                return (
                  <div key={i} className="relative group/nav">
                    <Link
                      href={hrefFor(label, f)}
                      className="
              relative inline-flex items-center justify-center
              h-[53px] min-w-[138px] px-5 gap-2 rounded-[12px]
              text-[16px] leading-[20px] tracking-[0.16px] font-light
              text-white/90 hover:text-white transition bg-transparent
            "
                    >
                      <span className="whitespace-nowrap">{label}</span>

                      {/* blue gradient underline (hover) */}
                      <span
                        className="
                pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[6px]
                h-[1px] w-[150px] rounded-full origin-left
                transition-transform duration-1000 ease-out
                scale-x-0 group-hover/nav:scale-x-100
              "
                        style={{
                          background:
                            "linear-gradient(268deg,#CBDDE6 1.48%, #78B8D3 98.53%)",
                        }}
                      />
                    </Link>
                  </div>
                );
              }

              // DROPDOWNS (unchanged behavior), but keep underline for hover/active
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
            ${
              active
                ? "text-white bg-white/0"
                : "text-white/90 hover:text-white hover:bg-white/5"
            }
            transition
          `}
                  >
                    <span className="whitespace-nowrap">{label}</span>

                    {hasLinks && (
                      <svg
                        width="15"
                        height="8"
                        viewBox="0 0 15 8"
                        aria-hidden="true"
                        className="transition-transform duration-1000 ease-out group-hover/nav:[transform:rotateX(180deg)]"
                      >
                        <defs>
                          <linearGradient
                            id={`navChevronGrad-${i}`}
                            x1="15"
                            y1="4"
                            x2="0"
                            y2="4"
                          >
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

                    {/* blue gradient underline (active OR hover) */}
                    <span
                      className={`
              pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[6px]
              h-[1px] w-[150px] rounded-full origin-left
              transition-transform duration-1000 ease-out
              ${
                active ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"
              }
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
          <div className="hidden md:flex items-center justify-end gap-6 justify-self-end min-w-[180px] md:min-w-[200px] lg:min-w-[220px] xl:min-w-[240px]">
            <button
              type="button"
              aria-label="Open search"
              data-search-toggle
              onClick={() => {
                setIsSearchOpen((v) => !v); // toggle open/close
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

            <button
              onClick={() => setIsContactModalOpen(true)}
              aria-label={ctaText || "Contact"}
              className="
                group relative inline-flex
                h-[50px] w-[250px] items-center justify-center
                rounded-[32px]
                transition-[transform,opacity,border-color]
                hover:opacity-150 active:scale-95
                border-[0.5px] border-white bg-transparent
              "
              style={{ fontFamily: "TestSohne, sans-serif" }}
            >
              {/* soft gradient wash */}
              <span
                className="pointer-events-none absolute inset-0 rounded-[32px]"
                style={{
                  background:
                    "linear-gradient(137deg, rgba(89,179,228,1) 100%, rgba(18,15,63,1) 100%)",
                  opacity: 0.1,
                }}
              />
              <span className="relative text-white tracking-[1px] text-[16px]">
                {ctaText || "CONTACT"}
              </span>
            </button>
          </div>

          {/* MOBILE: hamburger */}
          <div className="md:hidden flex items-center gap-3 justify-self-end pr-2">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="h-9 w-9 flex items-center justify-center text-white/90"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </header>

        {/* SEARCH PANEL — smaller centered pills, max 4 items, transparent */}
        {/* SEARCH PANEL — transparent, under the navbar, with Popular search from Contentful */}
        {isSearchOpen && (
          <div
            ref={searchPanelRef}
            className="
    fixed inset-x-0 z-[120] overflow-hidden
    rounded-none border-0
    bg-[#0B0B0B]/95 shadow-[0_24px_80px_rgba(0,0,0,0.55)]
  "
            style={{
              width: "100vw",
              height: `${PANEL_H}px`,
              top: `${headerH}px`,
              // remove maxWidth
              // maxWidth: "calc(100vw - 64px)",
            }}
            role="dialog"
            aria-label="Search"
            onKeyDown={(e) => {
              if (e.key === "Escape") setIsSearchOpen(false);
            }}
          >
            <div className="h-full w-full px-10 py-8 flex flex-col gap-4">
              {/* search input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const t = (query || "").trim();
                  if (t) addToHistory(t);
                }}
              >
                <div className="relative mx-auto w-full max-w-[560px]">
                  <input
                    ref={searchInputRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search content"
                    className="
              w-full h-[38px] border pr-4 rounded-full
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

              {/* label */}
              <div className="mx-auto w-full max-w-[560px] text-white/55 text-[11px] tracking-[0.12em] uppercase px-1">
                SEARCH RESULTS
              </div>

              {/* Popular search (chips sourced from Contentful “Popular search” item) */}
              {popularSearchLinks.length > 0 && (
                <div className="mx-auto w-full max-w-[560px] flex items-center gap-2 flex-wrap">
                  <span className="text-white/55 text-[11px] tracking-[0.12em] uppercase">
                    Popular search
                  </span>

                  {popularSearchLinks.map((l, i) => {
                    const lf = l?.fields || {};
                    const label =
                      lf.heading || lf.internalTitle || lf.title || ""; // be forgiving about the field name
                    if (!label) return null;
                    return (
                      <button
                        key={`${label}-${i}`}
                        type="button"
                        onClick={() => {
                          setQuery(label);
                          addToHistory(label);
                        }}
                        className="
                  h-[26px] px-3 rounded-full
                  bg-white/10 hover:bg-white/15
                  text-white/85 text-[12px]
                  transition
                "
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* recent/history (fallback to DEFAULT_SUGGESTIONS) */}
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
            fixed inset-x-0 z-[120] overflow-hidden
            rounded-none border-0
            bg-[#0B0B0B]/95 shadow-[0_24px_80px_rgba(0,0,0,0.55)]
          "
            style={{
              width: "100vw",
              height: `${PANEL_H}px`,
              top: `${headerH}px`,
              // remove maxWidth
              // maxWidth: "calc(100vw - 64px)",
            }}
            onMouseEnter={clearClose}
            onMouseLeave={scheduleClose}
            role="menu"
            aria-label={`${label} menu`}
          >
            {/* AI — two equal columns with full-height center divider */}
            {isAI ? (
              <div className="h-full w-full p-6 flex flex-col gap-6 max-w-[1500px] mx-auto">
                {(subheading || label) && (
                  <div className="text-white/90 text-[24px] leading-[18px] mt-4 font-[300]">
                    {subheading || label}
                  </div>
                )}
                <div className="w-full h-full flex items-center">
                  <div className="flex items-center justify-center gap-10 h-full w-full">
                    {/* left card */}
                    {links[0] ? (
                      <Link
                        href={links[0]?.fields?.url || "#"}
                        className="flex items-start gap-4 w-[520px] min-h-[116px] transform-gpu transition-transform duration-500 ease-out hover:translate-y-[-4px]"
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
                          <div className="text-white text-[20px] leading-[30px] font-[400] w-[241px]">
                            {links[0]?.fields?.heading || ""}
                          </div>
                          {typeof links[0]?.fields?.description ===
                            "string" && (
                            <p className="text-white/85 text-[16px] leading-[24px] font-[300] [font-family:'Test_Söhne',sans-serif] w-[488px]">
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
                        className="flex items-start gap-4 w-[520px] min-h-[116px] mr-50 transform-gpu transition-transform duration-500 ease-out hover:translate-y-[-4px]"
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
                          <div className="text-white text-[20px] leading-[30px] font-[400]  w-[241px]">
                            {links[1]?.fields?.heading || ""}
                          </div>
                          {typeof links[1]?.fields?.description ===
                            "string" && (
                            <p className="text-white/85 text-[16px] leading-[24px] font-[300] [font-family:'Test_Söhne',sans-serif] w-[488px]">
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
              </div>
            ) : isPartners ? (
              /* PARTNERS — logos only + right copy with divider */
              <div className="h-full w-full p-6 flex flex-col gap-6 max-w-[1500px] mx-auto">
                <div className="text-white/90 text-[24px] leading-[18px] mt-4 font-[400]">
                  {label}
                </div>
                <div className="w-full h-full flex items-center">
                  <div className="flex items-center gap-10 mt-0 w-full">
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
                                href={hrefFor(
                                  typeof sectionLabel !== "undefined"
                                    ? sectionLabel
                                    : label,
                                  lf
                                )}
                                className="w-[297px] h-[60px] rounded-md flex items-center justify-center transform-gpu transition-transform duration-500 ease-out hover:translate-y-[-4px]"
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
                      <p className="w-[384px] text-white text-[16px] leading-[24px] mr-10 font-light [font-family:'Test_Söhne',sans-serif]">
                        {subheading}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : isIndustries ? (
              /* INDUSTRIES — 3 columns/5 rows */
              <div className="h-full w-full p-6 flex flex-col gap-6 max-w-[1500px] mx-auto">
                <div className="text-white/90 text-[24px] leading-[18px] mt-4 font-[300] flex gap-x-8">
                  <h2 className="font-[300]">{label}</h2>
                  <div className="flex items-start gap-8">
                    {subheading ? (
                      <p className="w-[412px] text-white/90 text-[16px] leading-[24px] font-[300] [font-family:'Test_Söhne',sans-serif]">
                        {subheading}
                      </p>
                    ) : null}
                  </div>
                </div>
                <div className="w-full h-full flex items-center">
                  <div className="flex gap-10 w-full">
                    <div className="flex-[0_0_1052px] flex flex-col overflow-hidden">
                      <div className="flex items-start gap-[70px]">
                         {splitIntoCols(links, 3, 5).map((col, cIdx) => (
                           <div key={cIdx} className="flex flex-col gap-6 w-full">
                             {col.map((l, j) => {
                               const lf = l?.fields || {};
                               return (
                                 <div key={j} className="group/industry">
                                   <Link
                                     href={hrefFor(
                                       typeof sectionLabel !== "undefined"
                                         ? sectionLabel
                                         : label,
                                       lf
                                     )}
                                     className="relative inline-block text-white/90 hover:text-white text-[20px] leading-[30px] font-[300] [font-family:'Test_Söhne',sans-serif]"
                                   >
                                     {lf.heading || "—"}
                                     
                                     {/* blue gradient underline (hover) */}
                                     <span
                                       className="
                                         pointer-events-none absolute left-0 bottom-[-2px]
                                         h-[1px] w-full rounded-full origin-left
                                         transition-transform duration-1000 ease-out
                                         scale-x-0 group-hover/industry:scale-x-100
                                       "
                                       style={{
                                         background:
                                           "linear-gradient(268deg,#CBDDE6 1.48%, #78B8D3 98.53%)",
                                       }}
                                     />
                                   </Link>
                                 </div>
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
                          loading="lazy"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* default / solutions — 4 columns with gentle hover zoom */
              <div className="h-full w-full p-6 flex flex-col gap-6 max-w-[1500px] mx-auto">
                <div className="text-white/90 text-[24px] leading-[18px] mt-4 font-[300]">
                  {label}
                </div>
                <div className="w-full h-full flex items-center">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {links.map((l, i) => {
                      const lf = l?.fields || {};
                      const iconUrl =
                        lf.icon?.fields?.file?.url &&
                        `https:${lf.icon.fields.file.url}`;

                      const subText =
                        typeof lf.subheading === "string"
                          ? lf.subheading
                          : lf.subheading?.content
                              ?.map((b) =>
                                (b?.content || [])
                                  .map((s) => s?.value || "")
                                  .join("")
                              )
                              .join(" ")
                              .trim();

                      return (
                        <Link
                          key={i}
                          href={hrefFor(
                            typeof sectionLabel !== "undefined"
                              ? sectionLabel
                              : label,
                            lf
                          )}
                          className={`${
                            i > 0 ? "relative md:pl-10" : ""
                          } block group`}
                        >
                          {/* short, brighter divider between columns */}
                          {i > 0 && (
                            <span
                              aria-hidden="true"
                              className="hidden md:block absolute left-0 h-full w-[2px] bg-white/30 rounded-full"
                            />
                          )}

                          <div className="flex items-start gap-6 transform-gpu transition-transform duration-500 ease-out group-hover:translate-y-[-4px]">
                            {iconUrl ? (
                              <img
                                src={iconUrl}
                                alt=""
                                className={`min-w-[30px] h-[30px] object-contain mt:[2px] ${
                                  isSolutions
                                    ? "grayscale brightness-0 invert"
                                    : ""
                                }`}
                                loading="lazy"
                              />
                            ) : (
                              <span className="w-[40px] h-[40px] inline-block" />
                            )}

                            <div className="flex flex-col gap-3 md:max-w-[320px]">
                              <div className="text-white text-[24px] leading-[32px] font-[300]">
                                {lf.heading || "Untitled"}
                              </div>

                              {subText && (
                                <p className="text-white/80 text-[15px] leading-[23px] font-[500]">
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
              </div>
            )}
          </div>
        )}

        {/* ===== MOBILE DRAWER (dark) ===== */}
        {mobileOpen && (
          <div className="md:hidden fixed inset-0 z-[9999] bg-black/40">
            <div className="absolute inset-0 rounded-none bg-[#0A0A0A] text-white overflow-hidden flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
              {/* Top bar */}
              <div className="flex items-center justify-between px-5 pt-4 pb-2">
                <div className="flex items-center gap-2">
                  {logo?.fields?.file?.url ? (
                    <Link href="/" aria-label="Home">
                      <img
                        src={`https:${logo.fields.file.url}`}
                        alt="OpsGuru"
                        className="h-[30px] w-auto grayscale brightness-0 invert"
                      />
                    </Link>
                  ) : (
                    <span
                      className="text-[16px] font-semibold"
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                    >
                      opsguru
                    </span>
                  )}
                </div>
                <button
                  aria-label="Close"
                  onClick={() => setMobileOpen(false)}
                  className="h-9 w-9 flex items-center justify-center text-white/90"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M17.8852 0.73046L19.3674 2.21263L11.2141 10.3659L19.3674 18.5178L17.8852 20L9.73193 11.8481L1.58001 20L0.0978443 18.5178L17.8852 0.73046ZM1.57592 0.730461L7.4691 6.62228L5.98693 8.10581L0.0937492 2.21263L1.57592 0.730461Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>

              {/* Scrollable content */}
              <div className="flex-1 overflow-y-auto">
                <div className="mx-auto w-full max-w-[340px] px-1 pt-6 pb-2 space-y-8 mt-20">
                  {(menu || [])
                    .filter(
                      (m) =>
                        (m?.fields?.heading || m?.label || "")
                          .trim()
                          .toLowerCase() !== "popular search"
                    )
                    .map((item, idx) => {
                      const f = item?.fields || {};
                      const sectionLabel = (f.heading || "").trim();
                      const lks = f.links || [];
                      const mOpen = mobileActive === idx;

                      const sectionIsAI =
                        sectionLabel.toLowerCase() === "ai" ||
                        sectionLabel.toLowerCase().includes("gen ai");
                      const sectionIsSolutions = sectionLabel
                        .toLowerCase()
                        .includes("solution");
                      const sectionIsIndustries = sectionLabel
                        .toLowerCase()
                        .includes("industr");
                      const sectionIsPartners = sectionLabel
                        .toLowerCase()
                        .includes("partner");

                      // Make "About" and "Insights" non-expandable (no arrow, no dropdown)
                      const isNonDropdown = /^(about|insights)\b/i.test(
                        sectionLabel
                      );

                      return (
                        <div key={idx}>
                          {isNonDropdown ? (
                            <Link
                              href={hrefFor(
                                typeof sectionLabel !== "undefined"
                                  ? sectionLabel
                                  : label,
                                f
                              )}
                              onClick={() => setMobileOpen(false)}
                              className="block text-white/90 pl-2 pr-1 py-2"
                              style={{ fontFamily: "TestSohne, sans-serif" }}
                            >
                              <span className="text-[16px] leading-[22px]">
                                {sectionLabel}
                              </span>
                            </Link>
                          ) : (
                            <>
                              {/* Section button */}
                              <button
                                type="button"
                                onClick={() =>
                                  setMobileActive(mOpen ? null : idx)
                                }
                                className="group w-full flex items-center justify-between text-white pl-2 pr-2"
                                style={{ fontFamily: "TestSohne, sans-serif" }}
                              >
                                <span className="text-[17px] leading-[22px] font-medium tracking-[0.01em]">
                                  {sectionLabel}
                                </span>
                                <svg
                                  width="14"
                                  height="8"
                                  viewBox="0 0 15 8"
                                  className={`ml-3 transition-transform ${
                                    mOpen ? "rotate-180" : ""
                                  }`}
                                  aria-hidden="true"
                                >
                                  <defs>
                                    <linearGradient
                                      id={`mChevron-dark-${idx}`}
                                      x1="15"
                                      y1="4"
                                      x2="0"
                                      y2="4"
                                    >
                                      <stop offset="0" stopColor="#CBDDE6" />
                                      <stop offset="1" stopColor="#78B8D3" />
                                    </linearGradient>
                                  </defs>
                                  <path
                                    d="M1 1.25L7.5 6.75L14 1.25"
                                    fill="none"
                                    stroke={`url(#mChevron-dark-${idx})`}
                                    strokeWidth="1.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </button>

                              {/* Dropdown body */}
                              {!mOpen ? null : (
                                <div className="mt-5 pl-2">
                                  {sectionIsSolutions || sectionIsAI ? (
                                    // SOLUTIONS / AI — tighter to screenshot: bigger font, comfy spacing
                                    <div className="space-y-[6px]">
                                      {lks.map((l, i) => {
                                        const lf = l?.fields || {};
                                        const iconUrl =
                                          lf.icon?.fields?.file?.url ||
                                          lf.logo?.fields?.file?.url ||
                                          "";
                                        return (
                                          <Link
                                            key={i}
                                            href={hrefFor(
                                              typeof sectionLabel !==
                                                "undefined"
                                                ? sectionLabel
                                                : label,
                                              lf
                                            )}
                                            onClick={() => setMobileOpen(false)}
                                            className="flex items-center gap-3 py-[10px] pl-[1px]"
                                          >
                                            {iconUrl ? (
                                              <img
                                                src={`https:${iconUrl}`}
                                                alt=""
                                                className="w-[22px] h-[22px] object-contain"
                                                loading="lazy"
                                              />
                                            ) : (
                                              <span className="w-[22px] h-[22px]" />
                                            )}
                                            <span
                                              className="text-[16px] leading-[22px] text-white/95"
                                              style={{
                                                fontFamily:
                                                  "TestSohne, sans-serif",
                                              }}
                                            >
                                              {lf.heading || "—"}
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
                                          <Link
                                            key={i}
                                            href={hrefFor(
                                              typeof sectionLabel !==
                                                "undefined"
                                                ? sectionLabel
                                                : label,
                                              lf
                                            )}
                                            className="text-[14px] leading-[20px] text-white/85"
                                            style={{
                                              fontFamily:
                                                "TestSohne, sans-serif",
                                            }}
                                          >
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
                                            l?.fields?.icon?.fields?.file
                                              ?.url ||
                                            l?.fields?.logo?.fields?.file?.url
                                        )
                                        .map((l, i) => {
                                          const lf = l?.fields || {};
                                          const iconUrl =
                                            lf.icon?.fields?.file?.url ||
                                            lf.logo?.fields?.file?.url ||
                                            "";
                                          return (
                                            <Link
                                              key={i}
                                              href={hrefFor(
                                                typeof sectionLabel !==
                                                  "undefined"
                                                  ? sectionLabel
                                                  : label,
                                                lf
                                              )}
                                              onClick={() =>
                                                setMobileOpen(false)
                                              }
                                              className="flex items-center"
                                            >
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
                                          <Link
                                            key={i}
                                            href={hrefFor(
                                              typeof sectionLabel !==
                                                "undefined"
                                                ? sectionLabel
                                                : label,
                                              lf
                                            )}
                                            className="text-[14px] text-white/90"
                                            style={{
                                              fontFamily:
                                                "TestSohne, sans-serif",
                                            }}
                                          >
                                            {lf.heading || "—"}
                                          </Link>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      );
                    })}

                  {/* Search (optional shortcut) */}
                  {mobileActive === null && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsSearchOpen(true);
                        setMobileOpen(false);
                      }}
                      className="flex items-center gap-2 text-white/90 pl-2"
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 19 19"
                        fill="none"
                      >
                        <path
                          d="M14.393 14.42L17.473 17.5M9.5 16C12.538 16 15 13.538 15 10.5C15 7.462 12.538 5 9.5 5C6.462 5 4 7.462 4 10.5C4 13.538 6.462 16 9.5 16Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span
                        className="text-[14px]"
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      >
                        Search
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {/* Sticky footer contact */}
              <div className="sticky bottom-0 z-[1] bg-[#0A0A0A] px-5 pt-5 pb-7">
                <div className="mx-auto w-full max-w-[340px]">
                  <button 
                    onClick={() => {
                      setIsContactModalOpen(true);
                      setMobileOpen(false);
                    }}
                    className="block w-full"
                  >
                    <span
                      className="block mx-auto rounded-full h-[44px] w-[220px] bg-[linear-gradient(268deg,#0F0F44_6.31%,#2E9ED1_97.61%)] text-white text-[13px] tracking-[0.04em] flex items-center justify-center"
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                    >
                      {ctaText || "CONTACT"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Contact Modal */}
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
    </>
  );
}
