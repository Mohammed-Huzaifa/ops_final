"use client";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function AISolutionsSection({ currentData, locale }) {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    // Function to update state based on window width
    const handleResize = () => {
      setMobile(window.innerWidth < 768);
    };

    // Run once on mount
    handleResize();

    // Listen for resize events
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ------- Safe pulls -------
  const heading = currentData?.fields?.heading ?? "";
  const subheading = currentData?.fields?.subheading ?? "";
  const childItems = useMemo(
    () => (currentData?.fields?.childItems ?? []).filter(Boolean),
    [currentData]
  );

  // Normalize locale -> "ca" | "us" | null
  const countryFilter = useMemo(() => {
    const lc = (locale ?? "").toLowerCase();
    if (lc.startsWith("ca")) return "ca";
    if (lc.startsWith("us") || lc.startsWith("en-us")) return "us";
    return null; // no restriction
  }, [locale]);

  // ---------- 1) Apply LOCALE filter first ----------
  const itemsByLocale = useMemo(() => {
    if (!countryFilter) return childItems;
    return childItems.filter((item) => {
      const c = (item?.fields?.country ?? "all").toLowerCase();
      if (!["ca", "us", "all"].includes(c)) return true; // treat unexpected as "all"
      return c === "all" || c === countryFilter;
    });
  }, [childItems, countryFilter]);

  // ---------- 2) Build Industries FROM locale-filtered set ----------
  const industries = useMemo(() => {
    const all = itemsByLocale.flatMap(
      (it) => it?.fields?.industriesList?.industries ?? []
    );
    const uniq = new Map();
    for (const raw of all) {
      const url = raw?.url ?? "";
      const name = raw?.heading ?? "";
      if (url && name && !uniq.has(url)) uniq.set(url, { url, heading: name });
    }
    return Array.from(uniq.values());
  }, [itemsByLocale]);

  // ------- Controlled dropdown -------
  function ControlledDropdown({
    options,
    valueUrl,
    onChange,
    defaultLabel = "All",
    width = 378,
  }) {
    const ddRef = useRef(null);
    const [open, setOpen] = useState(false);

    const normalized = useMemo(() => {
      const list = (options ?? []).filter(Boolean).map((o, i) => ({
        url: o?.url ?? `opt-${i}`,
        heading: o?.heading ?? o?.label ?? "Unnamed",
      }));
      return list.length ? list : [{ url: "all", heading: defaultLabel }];
    }, [options, defaultLabel]);

    const current = useMemo(
      () => normalized.find((o) => o.url === valueUrl) ?? normalized[0],
      [normalized, valueUrl]
    );

    useEffect(() => {
      const onClick = (e) => {
        if (!ddRef.current) return;
        if (!ddRef.current.contains(e.target)) setOpen(false);
      };
      window.addEventListener("click", onClick);
      return () => window.removeEventListener("click", onClick);
    }, []);

    return (
      <div
        style={{ maxWidth: mobile ? "100%" : width }}
        className="w-full relative"
        ref={ddRef}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`font-[200] h-[64px] max-md:h-[42px] text-left px-[15px] max-md:px-[10px] text-[24px] max-md:text-[16px] leading-[30px] max-md:leading-[20px] bg-white
                     border-b-2 border-[#ABABAB] focus:outline-none focus:border-black
                     flex items-center justify-between w-full`}
          style={{
            maxWidth: mobile ? "100%" : width,
            fontFamily: "TestSohne, sans-serif",
          }}
          aria-haspopup="listbox"
          aria-expanded={open}
        >
          <span className="truncate">{current?.heading ?? defaultLabel}</span>
          <Image
            width={21}
            height={12}
            className={`max-md:w-[14px] max-md:h-[8px] object-contain transition-transform duration-150 ${
              open ? "rotate-180" : ""
            }`}
            src="/assets/images/dropdown.png"
            alt="Arrow Down"
          />
        </button>

        {open && (
          <ul
            role="listbox"
            tabIndex={-1}
            className="absolute max-sm:w-full left-0 top-full mt-2 max-h-72 overflow-y-auto overscroll-contain
                       bg-white border border-black/10 rounded-lg shadow-lg z-10 text-left"
            style={{ width }}
            onWheelCapture={(e) => e.stopPropagation()}
            onTouchMoveCapture={(e) => e.stopPropagation()}
          >
            {normalized.map((opt) => (
              <li
                key={opt.url}
                role="option"
                aria-selected={current?.url === opt.url}
                onClick={() => {
                  setOpen(false);
                  onChange?.(opt);
                }}
                className="px-4 py-3 text-[18px] hover:bg-gray-100 cursor-pointer"
              >
                {opt.heading}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  // ------- Options (memoized) from locale-filtered set -------
  const industryOptions = useMemo(
    () => [{ url: "all", heading: "All Industries" }, ...industries],
    [industries]
  );
  const functionOptions = useMemo(
    () => [
      { url: "all", heading: "All Functions" },
      { url: "ai", heading: "AI Automation" },
      { url: "ml", heading: "Machine Learning" },
      { url: "analytics", heading: "Data Analytics" },
      { url: "support", heading: "Customer Support" },
    ],
    []
  );

  // ------- Filter state -------
  const [industryUrl, setIndustryUrl] = useState("all");
  const [functionUrl, setFunctionUrl] = useState("all"); // reserved
  const [showAll, setShowAll] = useState(false);

  // If selected industry disappears after locale change, reset to "all"
  useEffect(() => {
    if (industryUrl === "all") return;
    const exists = industries.some((i) => i.url === industryUrl);
    if (!exists) setIndustryUrl("all");
  }, [industries, industryUrl]);

  // Reset "show all" when filters/locale change
  useEffect(() => {
    setShowAll(false);
  }, [industryUrl, countryFilter]);

  // ------- Filtering (start from itemsByLocale, then industry) -------
  const filtered = useMemo(() => {
    if (industryUrl === "all") return itemsByLocale;
    return itemsByLocale.filter((item) =>
      (item?.fields?.industriesList?.industries ?? []).some(
        (t) => t?.url === industryUrl
      )
    );
  }, [itemsByLocale, industryUrl]);

  const firstCards = filtered.slice(0, mobile ? 4 : 6);
  const rest = filtered.slice(mobile ? 4 : 6);

  const sectionRef = useRef(null);
  const toggleShowAll = () => {
    if (showAll && sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setShowAll((v) => !v);
  };

  // ------- Card -------
  function StudyCaseCard({ item }) {
    const f = item?.fields ?? {};
    const pills = f?.industriesList?.industries ?? [];
    return (
      <div
        className="min-h-[353px] max-md:min-h-[252px] flex flex-col gap-[45px] bg-center justify-between rounded-[24px] p-[29px] max-md:p-5 text-left bg-white"
        style={{
          backgroundImage: "url('/assets/images/cardBg.png')",
          backgroundSize: "103% 102%",
          backgroundRepeat: "repeat-y",
        }}
      >
        <div>
          <h3
            style={{ fontFamily: "TestSohne, sans-serif" }}
            className="text-[24px] max-md:text-[15px] leading-[30px] max-md:leading-[28px] mb-[22px] max-md:mb-[12px] font-light"
          >
            {f.heading}
          </h3>
          <p className="font-[300] text-[#141414] text-[18px] max-md:text-[14px] leading-[26px] max-md:leading-[22px]">
            {f.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-2">
          {pills.map((p, i) => (
            <span
              key={(p?.url ?? "") + i}
              className="relative px-[18px] max-md:px-[9px] py-[6px] max-md:py-[2px] text-[14px] max-md:text-[10px] leading-[30px] max-md:leading-[20px]"
              style={{
                borderRadius: "26px",
                border: "1.273px solid #F2F2F2",
                whiteSpace: "nowrap",
                background: "rgba(0, 0, 0, 0.00)",
                boxShadow:
                  "0 5.091px 10.183px 0 rgba(0,0,0,0.03), 6.364px 6.364px 10.183px 0 rgba(0,0,0,0.05) inset",
              }}
            >
              <span className="!z-[2]">{p?.heading}</span>
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="w-full h-content py-[140px] max-md:py-[60px] bg-white"
    >
      <div className="h-full mx-auto max-w-[1542px] px-8 lg:px-8 flex flex-col justify-center items-center max-md:items-start text-center max-md:text-start">
        {!!heading && (
          <h2 
          
          className="mb-[30px] max-md:mb-[20px] font-light text-[36px] max-md:text-[28px] leading-[135%] max-md:w-[304px] md:text-[#120F3F]"
          style={{ fontFamily: "TestSohne, sans-serif" }}
          >
            {heading}
          </h2>
        )}
        {!!subheading && (
          <p className="font-[500] mb-[42px] max-md:mb-[22px] text-[18px] max-md:text-[16px] leading-[34px] max-md:leading-[22px]"
          style={{ fontFamily: "TestSöhne, sans-serif" }}
          >
            {subheading}
          </p>
        )}

        {/* Controls */}
        <div className="w-full mb-[78px] max-md:mb-10 flex max-md:flex-col items-center justify-center gap-[55px] max-md:gap-[22px]">
          <ControlledDropdown
            options={industryOptions}
            valueUrl={industryUrl}
            onChange={(opt) => setIndustryUrl(opt?.url ?? "all")}
            defaultLabel="All Industries"
            width={378}
          />
          <ControlledDropdown
            options={functionOptions}
            valueUrl={functionUrl}
            onChange={(opt) => setFunctionUrl(opt?.url ?? "all")}
            defaultLabel="All Functions"
            width={378}
          />
        </div>

        {/* First row */}
        <div className="grid w-full gap-[42px] max-md:gap-[14px] sm:grid-cols-2 xl:grid-cols-3">
          {firstCards.map((item) => (
            <StudyCaseCard
              key={item?.sys?.id ?? item?.fields?.heading}
              item={item}
            />
          ))}
        </div>

        {/* Extra rows (animated) */}
        <motion.div
          className="mt-[42px] max-md:mt-[14px] grid w-full gap-[42px] sm:grid-cols-2 xl:grid-cols-3 overflow-hidden"
          initial={false}
          animate={{ height: showAll ? "auto" : 0, opacity: showAll ? 1 : 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        >
          {rest.map((item, i) => (
            <motion.div
              key={item?.sys?.id ?? `${item?.fields?.heading}-${i}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.04 * i }}
            >
              <StudyCaseCard item={item} />
            </motion.div>
          ))}
        </motion.div>

        {/* Toggle button */}
        {filtered.length > 6 && (
          <button
            className="max-md:font-[300] text-[#120F3F] max-md:self-center mt-[90px] max-md:mt-[40px] flex flex-col items-center text-[24px] max-md:text-[16px] leading-[30px] max-md:leading-[20px] color-[#120F3F]"
            onClick={toggleShowAll}
          >
            {showAll ? "Hide All" : "Show All"}
            <div
              className="w-[130%] h-[2px] mt-[4px]"
              style={{
                background: "linear-gradient(270deg, #59B3E4 0%, #120F3F 100%)",
              }}
            />
          </button>
        )}
      </div>
    </section>
  );
}
