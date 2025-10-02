"use client";

import { useRef, useState, useLayoutEffect, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import ContactModal from "./ContactModal";
import { motion, AnimatePresence } from "framer-motion";

/** Centered, shared mega panel — one box for all menus (desktop) */
const PANEL_W = 2288;
const PANEL_H = 500;

/** Animation variants */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

/** Helpers */
function splitIntoCols(items = [], cols = 3, rowsPerCol = 5) {
  const out = Array.from({ length: cols }, () => []);
  const max = Math.min(items.length, cols * rowsPerCol);
  for (let i = 0; i < max; i++) out[Math.floor(i / rowsPerCol)].push(items[i]);
  return out;
}

export default function Header({ data }) {
  console.log('header data', data);
  if (!data) return null;

  const { logo, logoDark, menu, button, ctaText, url, ctaForm } = (data && data.fields) || {};

  const pathname = usePathname();
  const router = useRouter();

  // Theme detection based on current route
  const isLightTheme = pathname.startsWith('/insights') || 
                       pathname.startsWith('/partners') || 
                       pathname.startsWith('/industries');

  // Dynamic image sources based on theme
  const getImageSrc = (imageName) => {
    const imageMap = {
      chevron: {
        light: '/assets/images/og-chevron.svg',
        dark: '/assets/images/og-chevron.svg'
      },
      hamburger: {
        light: '/assets/images/og-hamburger.svg', 
        dark: '/assets/images/og-hamburger.svg'
      },
      logo: {
        light: logoDark?.fields?.file?.url ? `https:${logoDark.fields.file.url}` : '',
        dark: logo.fields?.file?.url ? `https:${logo.fields.file.url}` : ''
      }
    };

    return imageMap[imageName]?.[isLightTheme ? 'light' : 'dark'] || 
           imageMap[imageName]?.dark || '';
  };

  // Theme-based styling classes
  const getThemeClasses = () => {
    if (isLightTheme) {
      return {
        background: 'bg-white/60',
        submenuBackground: 'bg-white/90',
        text: 'text-black',
        textSecondary: 'text-black',
        textHover: 'hover:text-black',
        buttonText: 'text-black',
        buttonBorder: 'border-black',
        panelBg: 'bg-white/95',
        panelText: 'text-black',
        panelTextSecondary: 'text-black',
        inputBg: 'bg-black/20',
        inputText: 'text-black',
        inputBorder: 'border-black/30',
        focusRing: 'focus:ring-black/50',
        searchStroke: '#000'
      };
    } else {
      return {
        background: 'bg-[#0A0A0A]/30',
        submenuBackground: 'bg-[#0A0A0A]/90',
        text: 'text-white',
        textSecondary: 'text-white/90',
        textHover: 'hover:text-white',
        buttonText: 'text-white',
        buttonBorder: 'border-white',
        panelBg: 'bg-[#0B0B0B]/95',
        panelText: 'text-white',
        panelTextSecondary: 'text-white/90',
        inputBg: 'bg-white/30',
        inputText: 'text-white',
        inputBorder: 'border-white/30',
        focusRing: 'focus:ring-white/50',
        searchStroke: '#fff'
      };
    }
  };

  const themeClasses = getThemeClasses();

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
    setIsSearchOpen(false);
  };

  const scheduleClose = () => {
    clearClose();
    closeT.current = setTimeout(() => {
      setIsOpen(false);
      setActiveIndex(null);
    }, 120);
  };

  // SEARCH panel state (desktop + mobile trigger)
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [history, setHistory] = useState([]);
  const searchInputRef = useRef(null);

  // Search panel + outside-click / Escape close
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

  // hydrate history from localStorage (max 4 items)
  useEffect(() => {
    try {
      const raw = localStorage.getItem("og:searchHistory");
      if (raw) {
        const parsed = JSON.parse(raw);
        setHistory(Array.isArray(parsed) ? parsed.slice(0, 4) : []);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "og:searchHistory",
        JSON.stringify(history.slice(0, 4))
      );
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
      ].slice(0, 4);
      return next;
    });
  };

  const handleSearchSubmit = (searchTerm) => {
    const term = searchTerm.trim();
    if (!term) return;

    addToHistory(term);
    setIsSearchOpen(false);
    setQuery("");

    // Navigate to insights with search query
    const params = new URLSearchParams();
    params.set("q", term);
    router.push(`/insights?${params.toString()}`);
  };

  // Close all submenus when navigating to a new page
  const closeAllMenus = () => {
    setIsOpen(false);
    setActiveIndex(null);
    setIsSearchOpen(false);
    setMobileOpen(false);
    setMobileActive(null);
  };

  const handlePopularSearchClick = (label) => {
    if (!label) return;

    setIsSearchOpen(false);

    // Navigate to insights with tag filter using the label directly
    const params = new URLSearchParams();
    params.set("tag", label);
    router.push(`/insights?${params.toString()}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearchSubmit(query);
  };

  // MOBILE drawer state
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileActive, setMobileActive] = useState(null);
  const toggleMobileSection = (idx) => {
    setMobileActive((cur) => (cur === idx ? null : idx));
  };

  // Disable Lenis smooth scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add('lenis-disabled');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.classList.remove('lenis-disabled');
      document.body.style.overflow = '';
    }

    return () => {
      document.body.classList.remove('lenis-disabled');
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Contact modal state
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  // Hovered partner description (desktop Partners submenu)
  const [hoveredPartnerDesc, setHoveredPartnerDesc] = useState(null);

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
      <style dangerouslySetInnerHTML={{
        __html: `
          #search-input {
            font-family: 'TestSohne', sans-serif !important;
            font-weight: 500 !important;
          }
          #search-input::placeholder {
            font-family: 'TestSohne', sans-serif !important;
            font-weight: 400 !important;
            color: ${isLightTheme ? '#666666' : '#A7A4A4'} !important;
          }
          .group:hover .hover-gradient {
            opacity: 0.3 !important;
          }
        `
      }} />
      <div style={{ fontFamily: "TestSohne, sans-serif" }}>
        {/* HEADER BAR */}
        <header
          ref={headerRef}
          className={`
            fixed inset-x-0 top-0 z-[100]
            h-[100px] px-8 xl:px-[135px] gap-4
            flex items-center justify-center
            ${themeClasses.background} backdrop-blur-lg
            transition-colors duration-300
          `}
        >
          <div className="w-full max-w-[1920px] gap-x-4 flex items-center justify-between">
          {/* LEFT — logo */}
          <div className="flex items-center shrink-0 min-w-[150px] lg:min-w-[110px] xl:min-w-[130px] ">
            {logo?.fields?.file?.url && (
              <Link href="/" aria-label="Home">
                <img
                  src={getImageSrc('logo')}
                  alt="OpsGuru"
                  className="block h-[32px] md:h-[34px] lg:h-[36px] xl:h-[38px] 2xl:h-[40px] select-none w-full max-w-[110px] object-contain transition-all duration-300"
                  draggable="false"
                />
              </Link>
            )}
          </div>

          {/* CENTER — DESKTOP nav */}
          <nav className={`hidden lg:flex items-center justify-evenly gap-2 ${themeClasses.text} flex-1 max-w-[888px]`}>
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
                      onClick={closeAllMenus}
                      className={`
                        relative inline-flex items-center justify-center
                        h-[53px] min-w-[100px] gap-2 rounded-[12px]
                        lg:text-[16px] leading-[150%] tracking-[0.16px] font-light
                        ${themeClasses.textSecondary} ${themeClasses.textHover} transition bg-transparent 
                      `}
                    >
                      <span className="whitespace-nowrap">{label}</span>

                      {/* blue gradient underline (hover) */}
                      <span
                        className="
                          pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[6px]
                          h-[1px] w-[100px] rounded-full origin-left
                          transition-transform duration-500 ease-out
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

              // DROPDOWNS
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
                      h-[53px] min-w-[100px] gap-2 rounded-[12px]
                      text-[16px] leading-[150%] tracking-[0.16px] font-light 
                      ${active
                        ? `${themeClasses.text} bg-white/0`
                        : `${themeClasses.textSecondary} ${themeClasses.textHover} hover:bg-white/5`
                      }
                      transition
                    `}
                  >
                    <span className="whitespace-nowrap">{label}</span>
                    {hasLinks && (
                      <img
                        src={getImageSrc('chevron')}
                        alt=""
                        width="15"
                        height="8"
                        className="transition-transform duration-500 ease-out group-hover/nav:[transform:rotateX(180deg)]"
                      />
                    )}

                    {/* blue gradient underline (active OR hover) */}
                    <span
                      className={`
                        pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[6px]
                        h-[1px] w-[100px] rounded-full origin-left
                        transition-transform duration-500 ease-out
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
          <div className="hidden lg:flex items-center gap-4 min-w-[180px] md:min-w-[200px] lg:min-w-[190px] xl:min-w-[210px] ">
            <button
              type="button"
              aria-label="Open search"
              data-search-toggle
              onClick={() => {
                setIsSearchOpen((v) => !v);
                setIsOpen(false);
              }}
              className={`flex items-center justify-center ${themeClasses.text} transition`}
            >
              <svg width="24" height="24" viewBox="0 0 19 19" fill="none">
                <path
                  d="M14.393 14.42L17.473 17.5M9.5 16C12.538 16 15 13.538 15 10.5C15 7.462 12.538 5 9.5 5C6.462 5 4 7.462 4 10.5C4 13.538 6.462 16 9.5 16Z"
                  stroke={themeClasses.searchStroke}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              onClick={() => {
                setIsContactModalOpen(true);
                closeAllMenus();
              }}
              aria-label={ctaText || "Contact"}
              className={`
                group relative inline-flex
                h-[50px] w-[230px] items-center justify-center
                rounded-[32px]
                transition-[transform,opacity]
                hover:opacity-150 active:scale-95
                bg-transparent overflow-hidden
              `}
              style={{ fontFamily: "TestSohne, sans-serif" }}
            >
              {/* Gradient border overlay */}
              <div
                className="absolute inset-0 rounded-[32px] pointer-events-none"
                style={{
                  background: 'linear-gradient(131deg, transparent 0%, #F2F2F2 12.85%, #818181 42.87%, transparent 100%)',
                  padding: '1px',
                  mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  maskComposite: 'xor',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  zIndex: 2
                }}
              />
              
              {/* Inner shadow overlay */}
              <div
                className="absolute inset-0 rounded-[32px] pointer-events-none"
                style={{
                  boxShadow: isLightTheme 
                    ? 'inset 0 2px 4px rgba(0, 0, 0, 0.1)' 
                    : 'inset 0 2px 8px rgba(255, 255, 255, 0.2)',
                  zIndex: 3
                }}
              />
              
              {/* Hover gradient overlay */}
              <div
                className="absolute inset-0 rounded-[32px] pointer-events-none hover-gradient"
                style={{
                  background: "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
                  zIndex: 1,
                  opacity: 0,
                  transition: 'opacity 0.3s ease'
                }}
              />
              
              <span className={`relative z-10 ${themeClasses.buttonText} tracking-[1px] text-[16px]`}>
                {ctaText || "CONTACT"}
              </span>
            </button>
          </div>

          {/* MOBILE: hamburger */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className={`h-9 w-9 flex items-center justify-center ${themeClasses.textSecondary}`}
            >
              <img
                src={getImageSrc('hamburger')}
                alt=""
                width="20"
                height="20"
                className={`w-5 h-5 transition-all duration-300 ${isLightTheme ? 'invert' : ''}`}
              />
            </button>
          </div>
          </div>
        </header>

        {/* SEARCH PANEL */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              ref={searchPanelRef}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={containerVariants}
              className={`
                fixed inset-x-0 z-[120] overflow-hidden
                rounded-none border-0
                ${themeClasses.submenuBackground} backdrop-blur-lg shadow-[0_24px_80px_rgba(0,0,0,0.55)]
              `}
              style={{
                width: "100vw",
                height: `${PANEL_H}px`,
                top: `${headerH}px`,
              }}
              role="dialog"
              aria-label="Search"
              onKeyDown={(e) => {
                if (e.key === "Escape") setIsSearchOpen(false);
              }}
            >
            <div className="h-full w-full px-4 lg:px-10 py-6 lg:py-8 flex flex-col gap-4">
              {/* search input */}
              <motion.form onSubmit={handleSubmit} variants={itemVariants}>
                <div className="relative mx-auto w-full max-w-[880px]">
                  <input
                    id="search-input"
                    ref={searchInputRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search content"
                    className={`
                      w-full h-[60px] lg:h-[74px] !pl-16 lg:!4 pr-4 rounded-full 
                      ${themeClasses.inputText} ${themeClasses.inputBg}
                      outline-none focus:ring-2 ${themeClasses.focusRing}
                      text-[14px] tracking-[0.15em]
                      border ${themeClasses.inputBorder}
                    `}
                    style={{
                      fontFamily: "'TestSohne', sans-serif",
                      fontWeight: 500
                    }}
                  />
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 opacity-80 p-3 lg:p-4">
                    <svg width="20" height="20" className="lg:w-6 lg:h-6" viewBox="0 0 19 19" fill="none">
                      <path
                        d="M14.393 14.42L17.473 17.5M9.5 16C12.538 16 15 13.538 15 10.5C15 7.462 12.538 5 9.5 5C6.462 5 4 7.462 4 10.5C4 13.538 6.462 16 9.5 16Z"
                        stroke={themeClasses.searchStroke}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </motion.form>

              {/* Popular search */}
              {popularSearchLinks.length > 0 && (
                <motion.div 
                  className="mx-auto w-full max-w-[880px] flex flex-col lg:flex-row lg:items-center justify-center gap-2 lg:gap-2 flex-wrap"
                  variants={itemVariants}
                >
                  <span className={`${themeClasses.panelText} [font-family:'Test_Söhne',sans-serif] text-[11px] tracking-[0.12em] text-center lg:text-left`}>
                    Popular search
                  </span>

                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    {popularSearchLinks.map((l, i) => {
                      const lf = l?.fields || {};
                      const label = lf.heading || lf.internalTitle || lf.title || "";
                      if (!label) return null;
                      return (
                        <button
                          key={`${label}-${i}`}
                          type="button"
                          onClick={() => handlePopularSearchClick(label)}
                          className={`
                            h-[26px] px-3 rounded-full
                            ${isLightTheme ? 'bg-black/10 hover:bg-black/15' : 'bg-white/10 hover:bg-white/15'}
                            ${themeClasses.panelTextSecondary} text-[12px]
                            transition
                          `}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* recent search history */}
              {history.length > 0 && (
                <motion.div 
                  className="mx-auto w-full max-w-[560px] px-2 lg:px-0"
                  variants={itemVariants}
                >
                  {history.slice(0, 4).map((term, i) => (
                    <button
                      key={`${term}-${i}`}
                      type="button"
                      onClick={() => handleSearchSubmit(term)}
                      className={`group flex items-center gap-3 py-1.5 w-full text-left ${themeClasses.panelTextSecondary} hover:${themeClasses.panelText} [font-family:'Test_Söhne',sans-serif] text-[14px]`}
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 19 19"
                        fill="none"
                        className="opacity-70 group-hover:opacity-100 flex-shrink-0"
                      >
                        <path
                          d="M14.393 14.42L17.473 17.5M9.5 16C12.538 16 15 13.538 15 10.5C15 7.462 12.538 5 9.5 5C6.462 5 4 7.462 4 10.5C4 13.538 6.462 16 9.5 16Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="truncate">{term}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* DESKTOP MEGA PANEL — menus */}
        <AnimatePresence>
          {isOpen && !isSearchOpen && (links?.length || 0) > 0 && (
            <motion.div
              key={activeIndex}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={containerVariants}
              className={`
                hidden lg:block fixed inset-x-0 z-[120] overflow-hidden
                rounded-none border-0
                ${themeClasses.submenuBackground} backdrop-blur-lg
              `}
              style={{
                width: "100vw",
                height: `${PANEL_H}px`,
                top: `${headerH}px`,
              }}
              onMouseEnter={clearClose}
              onMouseLeave={scheduleClose}
              role="menu"
              aria-label={`${label} menu`}
            >
            {/* AI — two equal columns with full-height center divider */}
            {isAI ? (
              <motion.div 
                className="h-full w-full p-4 xl:p-6 flex flex-col gap-4 xl:gap-6 max-w-[1500px] mx-auto"
                variants={containerVariants}
              >
                {(subheading || label) && (
                  <motion.div 
                    className={`${themeClasses.panelTextSecondary} text-[16px] leading-[150%] mt-4 font-[400]`}
                    variants={itemVariants}
                  >
                    {subheading || label}
                  </motion.div>
                )}
                <div className="w-full h-full flex items-center">
                  <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10 h-full w-full">
                    {/* left card */}
                    {links[0] ? (
                      <motion.div variants={itemVariants} className="w-full lg:w-1/2">
                        <Link
                          href={links[0]?.fields?.url || "#"}
                          onClick={closeAllMenus}
                          className="flex items-start gap-4 w-full min-h-[116px] transform-gpu transition-transform duration-500 ease-out hover:translate-y-[-4px]"
                        >
                          {links[0]?.fields?.icon?.fields?.file?.url ? (
                            <img
                              src={`https:${links[0].fields.icon.fields.file.url}`}
                              alt=""
                              className={`w-[42px] h-[42px] flex-shrink-0 ${isLightTheme ? 'grayscale brightness-0' : 'grayscale brightness-0 invert'}`}
                              loading="lazy"
                            />
                          ) : (
                            <span className="w-[42px] h-[42px] flex-shrink-0" />
                          )}
                          <div className="flex flex-col gap-2 flex-1 min-w-0">
                            <div className={`${themeClasses.panelText} text-[18px] leading-[150%] font-[400]`}>
                              {links[0]?.fields?.heading || ""}
                            </div>
                            {typeof links[0]?.fields?.description === "string" && (
                              <p className={`${themeClasses.panelTextSecondary} text-[14px] leading-[150%] font-[300] [font-family:'Test_Söhne',sans-serif]`}>
                                {links[0].fields.description}
                              </p>
                            )}
                          </div>
                        </Link>
                      </motion.div>
                    ) : (
                      <div className="w-full lg:w-1/2" />
                    )}

                    {/* center divider */}
                    <motion.div 
                      className={`w-full lg:w-[0.7px] h-[0.7px] lg:h-[193px] ${isLightTheme ? 'bg-black/90' : 'bg-white/90'} flex-shrink-0`}
                      variants={itemVariants}
                    />

                    {/* right card */}
                    {links[1] ? (
                      <motion.div variants={itemVariants} className="w-full lg:w-1/2">
                        <Link
                          href={links[1]?.fields?.url || "#"}
                          onClick={closeAllMenus}
                          className="flex items-start gap-4 w-full min-h-[116px] transform-gpu transition-transform duration-500 ease-out hover:translate-y-[-4px]"
                        >
                          {links[1]?.fields?.icon?.fields?.file?.url ? (
                            <img
                              src={`https:${links[1].fields.icon.fields.file.url}`}
                              alt=""
                              className={`w-[42px] h-[42px] flex-shrink-0 ${isLightTheme ? 'grayscale brightness-0' : 'grayscale brightness-0 invert'}`}
                              loading="lazy"
                            />
                          ) : (
                            <span className="w-[42px] h-[42px] flex-shrink-0" />
                          )}
                          <div className="flex flex-col gap-2 flex-1 min-w-0">
                            <div className={`${themeClasses.panelText} text-[18px] leading-[150%] font-[400]`}>
                              {links[1]?.fields?.heading || ""}
                            </div>
                            {typeof links[1]?.fields?.description === "string" && (
                              <p className={`${themeClasses.panelTextSecondary} text-[14px] leading-[150%] font-[300] [font-family:'Test_Söhne',sans-serif]`}>
                                {links[1].fields.description}
                              </p>
                            )}
                          </div>
                        </Link>
                      </motion.div>
                    ) : (
                      <div className="w-full lg:w-1/2" />
                    )}
                  </div>
                </div>
              </motion.div>
            ) : isPartners ? (
              /* PARTNERS — logos only + right copy with divider */
              <motion.div 
                className="h-full w-full p-4 xl:p-6 flex flex-col gap-4 xl:gap-6 max-w-[1500px] mx-auto"
                variants={containerVariants}
              >
                <motion.div 
                  className={`${themeClasses.panelTextSecondary} text-[16px] leading-[150%] mt-4 font-[400]`}
                  variants={itemVariants}
                >
                  {label}
                </motion.div>
                <div className="w-full h-full flex items-center">
                  <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-10 mt-0 w-full">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col lg:flex-row gap-x-4 lg:gap-x-[39px] gap-y-4 lg:gap-y-[28px] w-full">
                        {/* Split links into columns */}
                        {(() => {
                          const filteredLinks = (links || []).filter(
                            (l) =>
                              l?.fields?.icon?.fields?.file?.url ||
                              l?.fields?.logo?.fields?.file?.url
                          );
                          const linksPerColumn = Math.ceil(filteredLinks.length / 3);
                          const columns = [
                            filteredLinks.slice(0, linksPerColumn),
                            filteredLinks.slice(linksPerColumn, linksPerColumn * 2),
                            filteredLinks.slice(linksPerColumn * 2, linksPerColumn * 3)
                          ];
                          
                          return columns.map((columnLinks, colIndex) => (
                            <motion.div 
                              key={colIndex} 
                              className="flex flex-col gap-y-4 lg:gap-y-[28px] flex-1 min-w-0"
                              variants={itemVariants}
                            >
                               {columnLinks.map((l, i) => {
                                 const lf = l.fields || {};
                                 const iconUrl =
                                   lf.icon?.fields?.file?.url ||
                                   lf.logo?.fields?.file?.url ||
                                   "";
                                 // Extract plain text description for hover (string or rich text)
                                 const hoverDesc =
                                   typeof lf.description === "string"
                                     ? lf.description
                                     : (lf.description?.content || [])
                                         .map((b) =>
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
                                     onMouseEnter={() =>
                                       setHoveredPartnerDesc(hoverDesc || "")
                                     }
                                     onMouseLeave={() =>
                                       setHoveredPartnerDesc(null)
                                     }
                                     onClick={closeAllMenus}
                                     className="w-full h-[50px] lg:h-[60px] rounded-md flex items-center justify-center transform-gpu transition-transform duration-500 ease-out hover:translate-y-[-4px]"
                                   >
                                     {iconUrl ? (
                                       <img
                                         src={`https:${iconUrl}`}
                                         alt={lf.heading || "Partner"}
                                         className={`w-[100px] lg:w-[128px] h-[35px] lg:h-[35px] object-contain ${
                                           isLightTheme ? '' : 'grayscale brightness-0 invert'
                                         }`}
                                         loading="lazy"
                                       />
                                     ) : null}
                                   </Link>
                                 );
                               })}
                            </motion.div>
                          ));
                        })()}
                      </div>
                    </div>
                    <motion.div 
                      className={`w-full lg:w-[0.7px] h-[0.7px] lg:h-[193px] ${isLightTheme ? 'bg-black/90' : 'bg-white/90'} flex-shrink-0`}
                      variants={itemVariants}
                    />
                     {subheading || hoveredPartnerDesc ? (
                       <AnimatePresence mode="wait">
                         <motion.p
                           key={(() => {
                             const partnerLinksFiltered = (
                               links || []
                             ).filter(
                               (l) =>
                                 l?.fields?.icon?.fields?.file?.url ||
                                 l?.fields?.logo?.fields?.file?.url
                             );
                             const firstFields =
                               partnerLinksFiltered[0]?.fields || {};
                             const defaultPartnerDesc =
                               typeof firstFields.description === "string"
                                 ? firstFields.description
                                 : (firstFields.description?.content || [])
                                     .map((b) =>
                                       (b?.content || [])
                                         .map((s) => s?.value || "")
                                         .join("")
                                     )
                                     .join(" ")
                                     .trim();
                             return (
                               hoveredPartnerDesc ||
                               defaultPartnerDesc ||
                               subheading ||
                               "base"
                             ).slice(0, 64);
                           })()}
                           className={`w-full lg:w-[300px] xl:w-[384px] ${themeClasses.panelTextSecondary} text-[14px] leading-[150%] lg:mr-10 font-[300] [font-family:'Test_Söhne',sans-serif] flex-shrink-0`}
                           initial={{ opacity: 0, y: 6 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: -6 }}
                           transition={{ duration: 0.3, ease: "easeOut" }}
                         >
                           {(() => {
                             const partnerLinksFiltered = (
                               links || []
                             ).filter(
                               (l) =>
                                 l?.fields?.icon?.fields?.file?.url ||
                                 l?.fields?.logo?.fields?.file?.url
                             );
                             const firstFields =
                               partnerLinksFiltered[0]?.fields || {};
                             const defaultPartnerDesc =
                               typeof firstFields.description === "string"
                                 ? firstFields.description
                                 : (firstFields.description?.content || [])
                                     .map((b) =>
                                       (b?.content || [])
                                         .map((s) => s?.value || "")
                                         .join("")
                                     )
                                     .join(" ")
                                     .trim();
                             return (
                               hoveredPartnerDesc ||
                               defaultPartnerDesc ||
                               subheading
                             );
                           })()}
                         </motion.p>
                       </AnimatePresence>
                     ) : null}
                  </div>
                </div>
              </motion.div>
            ) : isIndustries ? (
              /* INDUSTRIES — 3 columns/5 rows */
              <motion.div 
                className="h-full w-full p-4 xl:p-6 flex flex-col gap-4 xl:gap-6 max-w-[1500px] mx-auto relative"
                variants={containerVariants}
              >
                <motion.div 
                  className={`${themeClasses.panelTextSecondary} text-[16px] leading-[150%] mt-4 font-[400] flex gap-x-8`}
                  variants={itemVariants}
                >
                  <h2 className="font-[400]">{label}</h2>
                  <div className="flex items-start gap-8">
                    {subheading ? (
                      <p className={`w-[412px] ${themeClasses.panelTextSecondary} text-[14px] leading-[150%] font-[300] [font-family:'Test_Söhne',sans-serif]`}>
                        {subheading}
                      </p>
                    ) : null}
                  </div>
                </motion.div>
                <div className="w-full h-full flex items-center">
                  <div className="flex gap-10 w-full">
                    <div className="flex-[0_0_1052px] flex flex-col overflow-hidden">
                      <div className="flex items-start gap-[70px] overflow-visible pb-4">
                        {splitIntoCols(links, 3, 5).map((col, cIdx) => (
                          <motion.div
                            key={cIdx}
                            className="flex flex-col gap-6 w-full"
                            variants={itemVariants}
                          >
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
                                    onClick={closeAllMenus}
                                    className={`relative inline-block ${themeClasses.panelTextSecondary} hover:${themeClasses.panelText} text-[18px] leading-[150%] font-[300] [font-family:'Test_Söhne',sans-serif]`}
                                  >
                                    {lf.heading || "—"}

                                    {/* blue gradient underline (hover) */}
                                    <span
                                      className="
                                         pointer-events-none absolute left-0 bottom-[-2px]
                                         h-[1px] w-full rounded-full origin-left
                                         transition-transform duration-500 ease-out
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
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    <div className="flex-1 hidden md:block">
                      {current?.icon?.fields?.file?.url && (
                        <motion.img
                          src={`https:${current.icon.fields.file.url}`}
                          alt={label || "Industries"}
                          className={`absolute right-[-5%] top-0 flex items-center justify-center -translate-y-1/2 w-[350px] h-[95%] object-contain object-center pointer-events-none select-none ${
                            isLightTheme ? '' : 'grayscale brightness-0 invert'
                          }`}
                          loading="lazy"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* default / solutions — 4 columns with gentle hover zoom */
              <motion.div 
                className="h-full w-full p-4 xl:p-6 flex flex-col gap-4 max-w-[1500px] mx-auto"
                variants={containerVariants}
              >
                <motion.div 
                  className={`${themeClasses.panelTextSecondary} text-[16px] leading-[150%] mt-4 font-[400]`}
                  variants={itemVariants}
                >
                  {label}
                </motion.div>
                <div className="w-full h-full flex items-center">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-6">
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
                        <motion.div
                          key={i}
                          variants={itemVariants}
                        >
                          <Link
                            href={hrefFor(
                              typeof sectionLabel !== "undefined"
                                ? sectionLabel
                                : label,
                              lf
                            )}
                            onClick={closeAllMenus}
                            className={`${
                              i > 0 ? "relative md:pl-6 xl:pl-10" : ""
                            } block group max-h-[250px]`}
                          >
                          {/* short, brighter divider between columns */}
                          {i > 0 && (
                            <span
                              aria-hidden="true"
                              className={`hidden md:block absolute left-0 h-full w-[1px] ${isLightTheme ? 'bg-black' : 'bg-white'} rounded-full`}
                            />
                          )}
                          <div className="flex items-start gap-4 lg:gap-6 transform-gpu transition-transform duration-500 ease-out group-hover:translate-y-[-4px]">
                            {iconUrl ? (
                              <img
                                src={iconUrl}
                                alt=""
                                className={`min-w-[30px] h-[30px] object-contain mt-[2px] flex-shrink-0 ${
                                  isSolutions
                                    ? (isLightTheme ? "grayscale brightness-0" : "grayscale brightness-0 invert")
                                    : ""
                                }`}
                                loading="lazy"
                              />
                            ) : (
                              <span className="w-[40px] h-[40px] inline-block flex-shrink-0" />
                            )}

                            <div className="flex flex-col gap-3 flex-1 min-w-0">
                              <div className={`${themeClasses.panelText} text-[18px] leading-[150%] font-[400]`}>
                                {lf.heading || "Untitled"}
                              </div>

                              {subText && (
                                <p className={`${themeClasses.panelTextSecondary} text-[14px] leading-[150%] font-[300] [font-family:'Test_Söhne',sans-serif]`}>
                                  {subText}
                                </p>
                              )}
                            </div>
                          </div>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* MOBILE DRAWER remains unchanged but could apply theme classes similarly */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div 
              className="lg:hidden fixed inset-0 z-[9999] bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className={`absolute inset-0 rounded-none ${themeClasses.submenuBackground} backdrop-blur-lg ${themeClasses.text} flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.45)]`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
              {/* Mobile menu content - keeping original dark theme for now */}
              <div className="flex items-center justify-between px-8 pt-8 pb-2 flex-shrink-0">
                <div className="flex items-center gap-2">
                  {logo?.fields?.file?.url ? (
                    <Link href="/" aria-label="Home">
                      <img
                        src={getImageSrc('logo')}
                        alt="OpsGuru"
                        className={`h-[30px] w-auto max-w-[110px] object-contain transition-all duration-300 ${
                          isLightTheme ? '' : 'grayscale brightness-0 invert'
                        }`}
                      />
                    </Link>
                  ) : (
                    <span className={`text-[16px] font-semibold ${themeClasses.text}`} style={{ fontFamily: "TestSohne, sans-serif" }}>
                      opsguru
                    </span>
                  )}
                </div>
                <button
                  aria-label="Close"
                  onClick={() => setMobileOpen(false)}
                  className={`h-9 w-9 flex items-center justify-center ${themeClasses.textSecondary}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M17.8852 0.73046L19.3674 2.21263L11.2141 10.3659L19.3674 18.5178L17.8852 20L9.73193 11.8481L1.58001 20L0.0978443 18.5178L17.8852 0.73046ZM1.57592 0.730461L7.4691 6.62228L5.98693 8.10581L0.0937492 2.21263L1.57592 0.730461Z" fill="currentColor"/>
                  </svg>
                </button>
              </div>
              {/* Scrollable mobile content */}
              <div className="flex-1 overflow-y-auto min-h-0" style={{ 
                WebkitOverflowScrolling: 'touch',
                overscrollBehavior: 'contain'
              }}>
                <div className="px-8 pt-6 pb-4 space-y-8">
                  {(menu || [])
                    .filter(m => (m?.fields?.heading || "").trim().toLowerCase() !== "popular search")
                    .map((item, idx) => {
                      const f = item?.fields || {};
                      const sectionLabel = (f.heading || "").trim();
                      const lks = f.links || [];
                      const mOpen = mobileActive === idx;

                      const sectionIsAI = sectionLabel.toLowerCase() === "ai" || sectionLabel.toLowerCase().includes("gen ai");
                      const sectionIsSolutions = sectionLabel.toLowerCase().includes("solution");
                      const sectionIsIndustries = sectionLabel.toLowerCase().includes("industr");
                      const sectionIsPartners = sectionLabel.toLowerCase().includes("partner");

                      const isNonDropdown = /^(about|insights)\b/i.test(sectionLabel);

                      return (
                        <div key={idx}>
                          {isNonDropdown ? (
                            <Link
                              href={hrefFor(sectionLabel, f)}
                              onClick={closeAllMenus}
                              className={`block ${themeClasses.textSecondary} pr-1 py-2`}
                              style={{ fontFamily: "TestSohne, sans-serif" }}
                            >
                              <span className="text-[16px] leading-[150%] font-[400">{sectionLabel}</span>
                            </Link>
                          ) : (
                            <>
                              {/* Section button */}
                              <button
                                type="button"
                                onClick={() => toggleMobileSection(idx)}
                                className={`group w-full flex items-center justify-between ${themeClasses.text}  pr-2`}
                                style={{ fontFamily: "TestSohne, sans-serif" }}
                              >
                                <span className="text-[16px] leading-[150%] font-[400] tracking-[0.01em]">{sectionLabel}</span>
                                <img
                                  src={getImageSrc('chevron')}
                                  alt=""
                                  width="14"
                                  height="8"
                                  className={`ml-3 transition-transform ${mOpen ? "rotate-180" : ""} ${isLightTheme ? 'invert' : ''}`}
                                />
                              </button>

                              {/* Dropdown body */}
                              <AnimatePresence>
                                {mOpen && (
                                  <motion.div 
                                    key={idx}
                                    className="mt-5  overflow-visible"
                                    initial="hidden"
                                    animate="visible"
                                    exit="hidden"
                                    variants={containerVariants}
                                  >
                                  {sectionIsSolutions || sectionIsAI ? (
                                    <motion.div 
                                      className="space-y-[6px]"
                                      variants={containerVariants}
                                    >
                                      {lks.map((l, i) => {
                                        const lf = l?.fields || {};
                                        const iconUrl = lf.icon?.fields?.file?.url || lf.logo?.fields?.file?.url || "";
                                        return (
                                          <motion.div key={i} variants={itemVariants}>
                                            <Link
                                              href={hrefFor(sectionLabel, lf)}
                                              onClick={closeAllMenus}
                                              className="flex items-center gap-3 py-[10px] pl-[1px]"
                                            >
                                            {iconUrl ? (
                                              <img
                                                src={`https:${iconUrl}`}
                                                alt=""
                                                className={`w-[22px] h-[22px] object-contain ${
                                                  sectionIsPartners ? '' : 'grayscale brightness-0 invert'
                                                }`}
                                                loading="lazy"
                                              />
                                            ) : (
                                              <span className="w-[22px] h-[22px]" />
                                            )}
                                            <span className={`text-[16px] leading-[150%] ${themeClasses.textSecondary} font-[300] [font-family:'Test_Söhne',sans-serif]`}>
                                              {lf.heading || "—"}
                                            </span>
                                            </Link>
                                          </motion.div>
                                        );
                                      })}
                                    </motion.div>
                                  ) : sectionIsIndustries ? (
                                    <motion.div 
                                      className="grid grid-cols-2 gap-x-6 gap-y-3"
                                      variants={{
                                        hidden: { opacity: 0 },
                                        visible: {
                                          opacity: 1,
                                          transition: {
                                            duration: 0.3,
                                            staggerChildren: 0.05
                                          }
                                        }
                                      }}
                                    >
                                      {lks.slice(0, 15).map((l, i) => {
                                        const lf = l?.fields || {};
                                        return (
                                          <motion.div 
                                            key={i} 
                                            variants={{
                                              hidden: { opacity: 0, y: 10 },
                                              visible: {
                                                opacity: 1,
                                                y: 0,
                                                transition: {
                                                  duration: 0.2,
                                                  ease: "easeOut"
                                                }
                                              }
                                            }}
                                          >
                                            <Link
                                              href={hrefFor(sectionLabel, lf)}
                                              onClick={closeAllMenus}
                                              className={`text-[14px] leading-[20px] ${themeClasses.textSecondary} font-[300] [font-family:'Test_Söhne',sans-serif]`}
                                            >
                                              {lf.heading || "—"}
                                            </Link>
                                          </motion.div>
                                        );
                                      })}
                                    </motion.div>
                                  ) : sectionIsPartners ? (
                                    <motion.div 
                                      className="grid grid-cols-2 gap-x-4 gap-y-6"
                                      variants={containerVariants}
                                    >
                                      {lks
                                        .filter(l => l?.fields?.icon?.fields?.file?.url || l?.fields?.logo?.fields?.file?.url)
                                        .slice(0, 8)
                                        .map((l, i) => {
                                          const lf = l?.fields || {};
                                          const iconUrl = lf.icon?.fields?.file?.url || lf.logo?.fields?.file?.url || "";
                                          return (
                                            <motion.div key={i} variants={itemVariants}>
                                              <Link
                                                href={hrefFor(sectionLabel, lf)}
                                                onClick={closeAllMenus}
                                                className="flex items-center justify-center"
                                              >
                                                {iconUrl ? (
                                                  <img
                                                    src={`https:${iconUrl}`}
                                                    alt={lf.heading || "Partner"}
                                                    className={`w-[120px] h-[45px] object-contain ${
                                                      isLightTheme ? 'opacity-95' : 'grayscale brightness-0 invert'
                                                    }`}
                                                    loading="lazy"
                                                  />
                                                ) : null}
                                              </Link>
                                            </motion.div>
                                          );
                                        })}
                                    </motion.div>
                                  ) : (
                                    <motion.div 
                                      className="space-y-3"
                                      variants={containerVariants}
                                    >
                                      {lks.map((l, i) => {
                                        const lf = l?.fields || {};
                                        return (
                                          <motion.div key={i} variants={itemVariants}>
                                            <Link
                                              href={hrefFor(sectionLabel, lf)}
                                              onClick={closeAllMenus}
                                              className={`text-[14px] ${themeClasses.textSecondary} font-[300] [font-family:'Test_Söhne',sans-serif]`}
                                            >
                                              {lf.heading || "—"}
                                            </Link>
                                          </motion.div>
                                        );
                                      })}
                                    </motion.div>
                                  )}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </>
                          )}
                        </div>
                      );
                    })}

                  {/* Search shortcut */}
                  {mobileActive === null && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsSearchOpen(true);
                        setMobileOpen(false);
                      }}
                      className={`flex items-center gap-2 ${themeClasses.textSecondary} `}
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                    >
                      <svg width="14" height="14" viewBox="0 0 19 19" fill="none">
                        <path
                          d="M14.393 14.42L17.473 17.5M9.5 16C12.538 16 15 13.538 15 10.5C15 7.462 12.538 5 9.5 5C6.462 5 4 7.462 4 10.5C4 13.538 6.462 16 9.5 16Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-[14px]">Search</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Contact footer */}
              <div className={`flex-shrink-0 ${themeClasses.submenuBackground} backdrop-blur-lg px-5 pt-5 pb-7`}>
                <div className="mx-auto w-full max-w-[340px] flex justify-center">
                  <button
                    onClick={() => {
                      setIsContactModalOpen(true);
                      closeAllMenus();
                    }}
                    className={`
                      group relative inline-flex h-[46px] w-[220px] items-center justify-center
                      rounded-[32px] overflow-hidden
                      transition-[transform,opacity]
                      active:scale-95 focus-visible:outline-none focus-visible:ring-2
                      bg-transparent
                      ${isLightTheme 
                        ? 'focus-visible:ring-black/50' 
                        : 'focus-visible:ring-white/60'
                      }
                    `}
                    style={{ fontFamily: "TestSohne, sans-serif" }}
                  >
                    {/* Gradient border overlay */}
                    <div
                      className="absolute inset-0 rounded-[32px] pointer-events-none"
                      style={{
                        background: 'linear-gradient(131deg, transparent 0%, #F2F2F2 12.85%, #818181 42.87%, transparent 100%)',
                        padding: '1px',
                        mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        maskComposite: 'xor',
                        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        zIndex: 2
                      }}
                    />
                    
                    {/* Inner shadow overlay */}
                    <div
                      className="absolute inset-0 rounded-[32px] pointer-events-none"
                      style={{
                        boxShadow: isLightTheme 
                          ? 'inset 0 2px 4px rgba(0, 0, 0, 0.1)' 
                          : 'inset 0 2px 4px rgba(255, 255, 255, 0.2)',
                        zIndex: 3
                      }}
                    />
                    
                    {/* Hover gradient overlay */}
                    <div
                      className="absolute inset-0 rounded-[32px] pointer-events-none hover-gradient"
                      style={{
                        background: "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
                        zIndex: 1,
                        opacity: 0,
                        transition: 'opacity 0.3s ease'
                      }}
                    />

                    {/* Label */}
                    <span
                      className={`relative z-10 tracking-[1px] text-[15px] leading-[16px] ${
                        isLightTheme ? themeClasses.buttonText : 'text-white font-[200]'
                      }`}
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                    >
                      {ctaText || "CONTACT"}
                    </span>
                  </button>
                </div>
              </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        contactData={{
          fields: ctaForm?.fields
        }}
      />
    </>
  );
}