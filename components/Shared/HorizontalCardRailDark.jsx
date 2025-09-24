import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function HorizontalCardRailDark({ cards }) {
  const trackRef = useRef(null); // scroll container
  const listRef = useRef(null); // <ul> to read gap
  const cardRef = useRef(null); // first card to read width

  // drag state
  const pos = useRef({ active: false, startX: 0, startScrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);

  // buttons state
  const [step, setStep] = useState(400); // px to nudge = cardWidth + gap (computed)
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  // Measure card width + gap => step
  const recomputeStep = () => {
    const card = cardRef.current;
    const list = listRef.current;
    if (!card || !list) return;
    const cardWidth = card.getBoundingClientRect().width;
    const gapStr =
      getComputedStyle(list).gap || getComputedStyle(list).columnGap || "0px";
    const gap = parseFloat(gapStr) || 0;
    setStep(Math.round(cardWidth + gap));
    updateArrows(); // sync after layout changes
  };

  // Update arrows enabled/disabled
  const updateArrows = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth - 1; // -1 guard
    setCanLeft(el.scrollLeft > 0);
    setCanRight(el.scrollLeft < maxScroll);
  };

  useEffect(() => {
    recomputeStep();
    const onResize = () => recomputeStep();
    window.addEventListener("resize", onResize);
    const el = trackRef.current;
    el?.addEventListener("scroll", updateArrows, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      el?.removeEventListener("scroll", updateArrows);
    };
  }, []);

  // Drag handlers
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const prevent = (e) => isDragging && e.preventDefault();
    el.addEventListener("dragstart", prevent);
    return () => el.removeEventListener("dragstart", prevent);
  }, [isDragging]);

  const onPointerDown = (e) => {
    const el = trackRef.current;
    if (!el) return;
    el.setPointerCapture?.(e.pointerId);
    pos.current.active = true;
    pos.current.startX = e.clientX;
    pos.current.startScrollLeft = el.scrollLeft;
    setIsDragging(true);
  };
  const onPointerMove = (e) => {
    if (!pos.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - pos.current.startX;
    el.scrollLeft = pos.current.startScrollLeft - dx;
  };
  const onPointerUp = (e) => {
    const el = trackRef.current;
    el?.releasePointerCapture?.(e.pointerId);
    pos.current.active = false;
    setIsDragging(false);
  };

  // Button actions
  const nudge = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="w-full text-white">
      {/* SCROLL CONTAINER */}
      <div
        ref={trackRef}
        className={[
          "group relative -mx-6 lg:mx-0 overflow-x-auto scroll-smooth",
          // hide scrollbars
          "[scrollbar-width:none] [-ms-overflow-style:none]",
          // let the last card fully enter viewport (bleed space + breathing room)
          "pr-6 lg:pr-[calc(50vw-50%+40px)]",
          // UX
          "touch-pan-x select-none",
          isDragging ? "cursor-grabbing" : "cursor-grab",
        ].join(" ")}
        style={{ WebkitOverflowScrolling: "touch" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <style>{`
          .group::-webkit-scrollbar{display:none}
          .card-hover:hover .hover-gradient {
            opacity: 0.3;
          }
        `}</style>

        <ul ref={listRef} className="flex snap-x snap-mandatory gap-8 mr-16">
          {cards.map((item, idx) => (
            <li
              key={idx}
              ref={idx === 0 ? cardRef : null}
              className="
                snap-start shrink-0
                w-[350px] h-[350px]
                p-[29px] rounded-[24px]
                relative
                card-hover
              "
              style={{
                background: "rgba(0, 0, 0, 0.5)",
                /* LIGHT GLASS */
                boxShadow: "5px 5px 8px 0 rgba(0, 0, 0, 0.05) inset",
                /* GRADIENT BORDER */
                // border: "1px solid rgba(0, 0, 0, 0.5)",
                position: "relative",
              }}
            >
              {/* Gradient border overlay */}
              <div
                className="absolute inset-0 rounded-[24px] pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, transparent 0%, #FFFFFF 50%, transparent 100%)",
                  padding: "1px",
                  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  maskComposite: "xor",
                  WebkitMask:
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                }}
              />
              
              <h3 className="text-[24px] leading-[30px] font-[300] relative z-10">
                {item.fields.heading}
              </h3>
              <p className="mt-[22px] text-[18px] leading-[26px] font-[300] [font-family:'Test_Söhne',sans-serif] relative z-10">
                {item.fields.description}
              </p>
              
              {/* Hover gradient overlay */}
              <div
                className="hover-gradient absolute inset-0 rounded-[24px] pointer-events-none opacity-0 transition-opacity duration-300"
                style={{
                  background: "linear-gradient(-45deg, #120F3F 0%, #59B3E4 45%, #120F3F 100%)",
                  zIndex: 1,
                }}
              />
            </li>
          ))}

          {/* End spacer: equals bleed so last card can align to right edge */}
          <li aria-hidden className="shrink-0 w-4 lg:w-[calc(50vw-50%)]" />
        </ul>
      </div>

      {/* BUTTONS */}
      <div className="mt-6 flex items-center gap-6">
        <button
          type="button"
          onClick={() => nudge(-1)}
          disabled={!canLeft}
          className="rounded-[5px] px-[9px] py-[13px] inline-flex h-[50px] w-[50px] items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Scroll left one card"
          title="Previous"
          style={{
            background: "rgba(0, 0, 0, 0.30)",
          }}
        >
          <Image
            width={26}
            height={24}
            className="object-contain"
            src={`/assets/images/arrowLeft.png`}
            alt="Arrow Left"
          />
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          disabled={!canRight}
          className=" rounded-[5px] x-[9px] py-[13px] inline-flex h-[50px] w-[50px] items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Scroll right one card"
          title="Next"
          style={{
            background: "rgba(0, 0, 0, 0.30)",
          }}
        >
          <Image
            width={26}
            height={24}
            className="object-contain"
            src={`/assets/images/arrow-right-white.png`}
            alt="Arrow Right"
          />
        </button>

        {/* Optional: show step for debugging */}
        {/* <span className="text-xs text-slate-400">step: {step}px</span> */}
      </div>
    </div>
  );
}
