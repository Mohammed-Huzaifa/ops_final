import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function HorizontalCardRail({ cards }) {
  const trackRef = useRef(null); // scroll container
  const listRef = useRef(null); // <ul> to read gap
  const cardRef = useRef(null); // first card to read width

  // drag state
  const pos = useRef({ active: false, startX: 0, startScrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  // infinite carousel state
  const [isTransitioning, setIsTransitioning] = useState(false);
  const originalLength = cards.length;
  const loopedCards = [...cards, ...cards, ...cards]; // Triple the cards for seamless loop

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

  // Update arrows enabled/disabled (always enabled for infinite carousel)
  const updateArrows = () => {
    setCanLeft(true);
    setCanRight(true);
  };

  // Handle infinite scroll transitions
  const handleInfiniteScroll = () => {
    const el = trackRef.current;
    if (!el || isTransitioning) return;

    const cardWidth = step;
    const totalWidth = originalLength * cardWidth;
    const scrollLeft = el.scrollLeft;

    // If scrolled past the second set, jump to the first set
    if (scrollLeft >= totalWidth * 2) {
      setIsTransitioning(true);
      // Disable smooth scrolling temporarily
      el.style.scrollBehavior = 'auto';
      el.scrollLeft = totalWidth + (scrollLeft - totalWidth * 2);
      // Re-enable smooth scrolling after a brief delay
      setTimeout(() => {
        el.style.scrollBehavior = 'smooth';
        setIsTransitioning(false);
      }, 100);
    }
    // If scrolled before the first set, jump to the second set
    else if (scrollLeft < totalWidth) {
      setIsTransitioning(true);
      // Disable smooth scrolling temporarily
      el.style.scrollBehavior = 'auto';
      el.scrollLeft = totalWidth + scrollLeft;
      // Re-enable smooth scrolling after a brief delay
      setTimeout(() => {
        el.style.scrollBehavior = 'smooth';
        setIsTransitioning(false);
      }, 100);
    }
  };

  useEffect(() => {
    recomputeStep();
    const onResize = () => recomputeStep();
    window.addEventListener("resize", onResize);
    const el = trackRef.current;
    
    // Debounced scroll handler for smoother performance
    let scrollTimeout;
    const debouncedScrollHandler = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(handleInfiniteScroll, 10);
    };
    
    el?.addEventListener("scroll", debouncedScrollHandler, { passive: true });
    
    // Initialize scroll position to the middle set with smooth behavior
    if (el && originalLength > 0) {
      const cardWidth = step || 400;
      el.style.scrollBehavior = 'auto';
      el.scrollLeft = originalLength * cardWidth;
      // Re-enable smooth scrolling after initialization
      setTimeout(() => {
        el.style.scrollBehavior = 'smooth';
      }, 50);
    }
    
    return () => {
      window.removeEventListener("resize", onResize);
      el?.removeEventListener("scroll", debouncedScrollHandler);
      clearTimeout(scrollTimeout);
    };
  }, [originalLength, step]);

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

  // Button actions with debouncing
  const nudge = (dir) => {
    const el = trackRef.current;
    if (!el || isTransitioning) return;
    
    setIsTransitioning(true);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
    
    // Allow next click after scroll animation completes
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500); // Match typical scroll animation duration
  };

  return (
    <div className="w-full">
      <style>{`
                .card-hover:hover .hover-gradient {
                    opacity: 0.3 !important;
                }
                .hover-gradient {
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }
            `}</style>
      {/* SCROLL CONTAINER */}
      <div
        ref={trackRef}
        className={[
          "group relative -mx-6 lg:mx-0 overflow-x-auto",
          // hide scrollbars
          "[scrollbar-width:none] [-ms-overflow-style:none]",
          // let the last card fully enter viewport (bleed space + breathing room)
          "pr-6 lg:pr-[calc(50vw-50%+40px)]",
          // UX
          "touch-pan-x select-none",
          isDragging ? "cursor-grabbing" : "cursor-grab",
          isTransitioning ? "" : "scroll-smooth",
        ].join(" ")}
        style={{ WebkitOverflowScrolling: "touch" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <style>{`.group::-webkit-scrollbar{display:none}`}</style>

        <ul ref={listRef} className="flex snap-x snap-mandatory gap-8 mr-16">
          {loopedCards.map((item, idx) => (
            <li
              key={idx}
              ref={idx === 0 ? cardRef : null}
              className="
                snap-start shrink-0
                w-[350px] h-[350px]
                p-[29px] rounded-[24px]
                relative card-hover
              "
              style={{
                background: "rgba(255, 255, 255, 0.30)",
                /* LIGHT GLASS */
                boxShadow:
                  "5px 5px 8px 0 rgba(0, 0, 0, 0.05), 5px 5px 8px 0 rgba(0, 0, 0, 0.05) inset, inset 0 12px 16px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.2), inset 0 0 16px rgba(255, 255, 255, 0.2), inset 0 0 16px rgba(0, 0, 0, 0.08), inset 0 -1px 0 rgba(0, 0, 0, 0.1)",
                /* GRADIENT BORDER */
                // border: '1px solid rgba(0, 0, 0, 0.5)',
                position: "relative",
              }}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Hover gradient overlay */}
              <div
                className="absolute inset-0 rounded-[24px] pointer-events-none hover-gradient"
                style={{
                  background:
                    "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
                  zIndex: 1,
                  opacity: hoveredCard === idx ? 0.3 : 0,
                }}
              />

              {/* Gradient border overlay */}
              <div
                className="absolute inset-0 rounded-[24px] pointer-events-none"
                style={{
                  background:
                    "linear-gradient(131deg, transparent 0%, #F2F2F2 12.85%, #818181 42.87%, transparent 100%)",
                  padding: "1px",
                  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  maskComposite: "xor",
                  WebkitMask:
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  zIndex: 2,
                }}
              />
              <h3 
              style={{ fontFamily: "TestSohne, sans-serif" }}
              className="text-[24px] leading-[30px] relative z-10 font-[200]">
                {item.fields.heading}
              </h3>
              <p 
              style={{ fontFamily: "TestSöhne, sans-serif" }}
              className="mt-[22px] text-[16px] leading-[26px] font-[300] relative z-10">
                {item.fields.description}
              </p>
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
          className="inline-flex h-10 w-10 items-center justify-center"
          aria-label="Scroll left one card"
          title="Previous"
        >
          <Image
            width={26}
            height={24}
            className="object-contain"
            src={`/assets/images/arrow-left.png`}
            alt="Arrow Left"
          />
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          className="inline-flex h-10 w-10 items-center justify-center"
          aria-label="Scroll right one card"
          title="Next"
        >
          <Image
            width={26}
            height={24}
            className="object-contain"
            src={`/assets/images/arrow-right.png`}
            alt="Arrow Right"
          />
        </button>

        {/* Optional: show step for debugging */}
        {/* <span className="text-xs text-slate-400">step: {step}px</span> */}
      </div>
    </div>
  );
}
