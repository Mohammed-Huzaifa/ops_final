"use client";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function AISolutionsSection({ currentData, locale }) {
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
  function ControlledDropdown({ options, valueUrl, onChange, defaultLabel = "All", width = 378 }) {
    const ddRef = useRef(null);
    const [open, setOpen] = useState(false);

    const normalized = useMemo(() => {
      const list = (options ?? [])
        .filter(Boolean)
        .map((o, i) => ({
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
      <div className="relative" ref={ddRef}>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="h-[64px] text-left px-[15px] text-[24px] leading-[30px] bg-white
                     border-b-2 border-[#ABABAB] focus:outline-none focus:border-black
                     flex items-center justify-between"
          style={{ width }}
          aria-haspopup="listbox"
          aria-expanded={open}
        >
          <span className="truncate">{current?.heading ?? defaultLabel}</span>
          <Image
            width={21}
            height={12}
            className={`object-contain transition-transform duration-150 ${open ? "rotate-180" : ""}`}
            src="/assets/images/dropdown.png"
            alt="Arrow Down"
          />
        </button>

        {open && (
          <ul
            role="listbox"
            tabIndex={-1}
            className="absolute left-0 top-full mt-2 max-h-72 overflow-y-auto overscroll-contain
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
                onClick={() => { setOpen(false); onChange?.(opt); }}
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
  useEffect(() => { setShowAll(false); }, [industryUrl, countryFilter]);

  // ------- Filtering (start from itemsByLocale, then industry) -------
  const filtered = useMemo(() => {
    if (industryUrl === "all") return itemsByLocale;
    return itemsByLocale.filter((item) =>
      (item?.fields?.industriesList?.industries ?? []).some(
        (t) => t?.url === industryUrl
      )
    );
  }, [itemsByLocale, industryUrl]);

  const firstSix = filtered.slice(0, 6);
  const rest = filtered.slice(6);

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
        className="min-h-[353px] flex flex-col gap-[45px] bg-center justify-between rounded-[24px] p-[29px] text-left bg-white"
        style={{
          backgroundImage: "url('/assets/images/cardBg.png')",
          backgroundSize: "103% 102%",
          backgroundRepeat: "repeat-y",
        }}
      >
        <div>
          <h3 className="text-[24px] leading-[30px] mb-[22px]">{f.heading}</h3>
          <p className="text-[#141414] text-[18px] leading-[26px]">{f.description}</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-2">
          {pills.map((p, i) => (
            <span
              key={(p?.url ?? "") + i}
              className="relative px-[18px] py-[6px] text-[14px] leading-[30px]"
              style={{
                borderRadius: "26px",
                border: "1.273px solid #F2F2F2",
                whiteSpace: "nowrap",
                background: 'rgba(0, 0, 0, 0.00)',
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
    <section ref={sectionRef} className="w-full h-content py-[140px] bg-white">
      <div className="h-full mx-auto max-w-[1542px] px-6 lg:px-8 flex flex-col justify-center items-center text-center">
        {!!heading && (
          <h2 className="mb-[30px] font-[300] text-[40px] leading-[56px] text-[#120F3F]">
            {heading}
          </h2>
        )}
        {!!subheading && (
          <p className="mb-[42px] text-[20px] leading-[34px]">{subheading}</p>
        )}

        {/* Controls */}
        <div className="mb-[78px] flex items-center gap-[55px]">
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
        <div className="grid w-full gap-[42px] sm:grid-cols-2 lg:grid-cols-3">
          {firstSix.map((item) => (
            <StudyCaseCard key={item?.sys?.id ?? item?.fields?.heading} item={item} />
          ))}
        </div>

        {/* Extra rows (animated) */}
        <motion.div
          className="mt-[42px] grid w-full gap-[42px] sm:grid-cols-2 lg:grid-cols-3 overflow-hidden"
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
            className="mt-[90px] flex flex-col items-center text-[24px] leading-[30px] color-[#120F3F]"
            onClick={toggleShowAll}
          >
            {showAll ? "Hide All" : "Show All"}
            <div
              className="w-[130%] h-[2px] mt-[4px]"
              style={{ background: "linear-gradient(270deg, #59B3E4 0%, #120F3F 100%)" }}
            />
          </button>
        )}
      </div>
    </section>
  );
}
