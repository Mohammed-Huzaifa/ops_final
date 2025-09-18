"use client";

import { useMemo, useRef, useState, useLayoutEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

export default function ServiceTiersSection({ currentData }) {
    const items = useMemo(
        () =>
            Array.isArray(currentData?.fields?.childItems)
                ? currentData.fields.childItems
                : [],
        [currentData]
    );

    const [selectedTier, setSelectedTier] = useState(
        items[0]?.fields?.heading ?? "Essentials"
    );

    const titles = items.map((it) => it?.fields?.heading).filter(Boolean);
    const activeIndex = Math.max(0, titles.findIndex((t) => t === selectedTier));
    const activeItem = items[activeIndex];

    // --- highlight capsule measurement ---
    const railRef = useRef(null);
    const btnRefs = useRef([]);
    btnRefs.current = titles.map((_, i) => btnRefs.current[i] ?? null);
    const [capsule, setCapsule] = useState({ left: 0, width: 0 });

    const measure = () => {
        const railEl = railRef.current;
        const btnEl = btnRefs.current[activeIndex];
        if (!railEl || !btnEl) return;
        const railRect = railEl.getBoundingClientRect();
        const btnRect = btnEl.getBoundingClientRect();
        const INSET = 6; // keep glow off edges
        const left = btnRect.left - railRect.left + INSET;
        const width = Math.max(0, btnRect.width - INSET * 2);
        setCapsule({ left, width });
    };

    useLayoutEffect(() => {
        measure();
        const ro = new ResizeObserver(measure);
        if (railRef.current) ro.observe(railRef.current);
        window.addEventListener("resize", measure);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", measure);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeIndex, titles.length]);

    // --- animations ---
    const prefersReduced = useReducedMotion();

    const containerVariants = {
        hidden: { opacity: 0, y: prefersReduced ? 0 : 8 },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.28,
                ease: "easeOut",
                when: "beforeChildren",
                staggerChildren: prefersReduced ? 0 : 0.045,
            },
        },
        exit: { opacity: 0, y: prefersReduced ? 0 : -8, transition: { duration: 0.2, ease: "easeIn" } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: prefersReduced ? 0 : 8 },
        show: { opacity: 1, y: 0, transition: { duration: 0.22, ease: "easeOut" } },
    };

    return (
        <section className="py-[38px] max-md:py-16 bg-white w-screen md:h-[850px] max-md:h-content max-md:overflow-hidden">
            <div className="h-full mx-auto max-w-[1367px] px-8 lg:px-[130px] py-[60px] max-md:py-0 flex flex-col justify-between items-center">
                <div className="flex flex-col items-center w-full">
                    <h2 className="text-[40px] max-md:text-[20px] leading-[56px] max-md:leading-[28px] mb-[38px] max-md:mb-[18px] max-md:font-[600]">
                        {currentData?.fields?.heading}
                    </h2>

                    {/* Selector rail */}
                    <div className="relative w-full px-[18px]">
                        <div
                            ref={railRef}
                            className="relative mb-[78px] w-full h-[62px] rounded-[50px] overflow-visible flex items-center"
                            style={{ 
                                background: "linear-gradient(270deg, #120F3F 0%, #59B3E4 100%)"
                            }}
                        >
                        {/* Measured highlight capsule */}
                        <div
                            className="absolute top-1/2 -translate-y-1/2 h-[89px] rounded-[100px] pointer-events-none"
                            style={{
                                left: `${capsule.left - 18}px`,
                                width: `${capsule.width + 36}px`,
                                transition:
                                    "left 280ms cubic-bezier(.2,.7,.2,1), width 280ms cubic-bezier(.2,.7,.2,1)",
                                background: "rgba(255, 255, 255, 0.15)",
                                backdropFilter: "blur(1px) saturate(120%)",
                                WebkitBackdropFilter: "blur(1px) saturate(120%)",
                                border: "1px solid rgba(255, 255, 255, 0.3)",
                                boxShadow:
                                    "inset 0 12px 16px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.2), inset 0 0 16px rgba(255, 255, 255, 0.2), inset 0 0 16px rgba(0, 0, 0, 0.08), inset 0 -1px 0 rgba(0, 0, 0, 0.1)",
                            }}
                        >
                        </div>

                        {/* Labels */}
                        <div className="relative z-10 flex w-full">
                            {titles.map((title, i) => {
                                const isActive = i === activeIndex;
                                return (
                                    <button
                                        key={title}
                                        ref={(el) => (btnRefs.current[i] = el)}
                                        type="button"
                                        onClick={() => setSelectedTier(title)}
                                        className="flex-1 h-[62px] text-center text-[20px] leading-[30px] font-[600]"
                                        aria-selected={isActive}
                                    >
                                        <span
                                            className={`inline-block transition-colors duration-200 text-white`}
                                        >
                                            <span
                                                className={`inline-block transition-colors duration-200 text-white`}
                                            >
                                                {title}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        </div>
                    </div>

                    {/* Animated active tier content */}
                    <div className="w-full">
                        <AnimatePresence mode="wait">
                            {activeItem && (
                                <motion.div
                                    key={activeItem?.sys?.id ?? titles[activeIndex] ?? activeIndex}
                                    variants={containerVariants}
                                    initial="hidden"
                                    animate="show"
                                    exit="exit"
                                    className="w-full flex max-md:flex-col items-start gap-8 max-md:gap-[36px]"
                                >
                                    <motion.p
                                        variants={itemVariants}
                                        className="max-md:font-[500] text-[18px] max-md:text-[16px] leading-[26px] max-md:leading-[22px] md:max-w-[460px] max-md:max-w-full font-[500]"
                                    >
                                        {activeItem?.fields?.description ?? ""}
                                    </motion.p>

                                    <div className="flex flex-col items-start gap-[14px] max-md:gap-[10px] w-full max-md:mb-[36px]">
                                        {activeItem?.fields?.childItems?.map((subItem) => (
                                            <motion.div
                                                key={subItem?.sys?.id ?? subItem?.fields?.heading}
                                                variants={itemVariants}
                                                className="flex items-center gap-[20px]"
                                            >
                                                <img
                                                    width={38}
                                                    height={38}
                                                    className="object-contain max-md:h-[32px] max-md:w-[32px]"
                                                    src="/assets/images/check.png"
                                                    alt="Check"
                                                />
                                                <p className="text-[20px] max-md:text-[16px] leading-[135%] max-md:leading-[28px]">
                                                    {subItem?.fields?.heading}
                                                </p>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                <button
                    className="max-md:font-[300] rounded-[32px] w-[250px] h-[50px] text-[20px] text-white"
                    style={{
                        background: 'linear-gradient(270deg, #59B3E4 0%, #120F3F 100%)',
                        boxShadow: '0 4px 4px 0 rgba(0, 0, 0, 0.15) inset, 0 7.176px 16.041px 0 rgba(0, 0, 0, 0.05)'
                    }}
                >
                    {currentData?.fields.button}
                </button>
            </div>
        </section>
    );
}
