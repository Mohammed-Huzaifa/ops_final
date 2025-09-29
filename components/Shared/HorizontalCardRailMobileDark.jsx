import Image from "next/image";
import { useRef, useState, useEffect } from "react";

export default function HorizontalCardRailMobileDark({ cards }) {
  const scrollRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  // infinite carousel state
  const originalLength = cards.length;
  const loopedCards = [...cards, ...cards, ...cards]; // Triple the cards for seamless loop

  const nudge = (dir) => {
    if (!scrollRef.current || isTransitioning) return;
    const container = scrollRef.current;
    const cardWidth = container.firstChild?.offsetWidth || 250; // fallback
    
    setIsTransitioning(true);
    container.scrollBy({
      left: dir * (cardWidth + 26), // add gap spacing
      behavior: "smooth",
    });
    
    // Allow next click after scroll animation completes
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500); // Match typical scroll animation duration
  };

  // Handle infinite scroll transitions
  const handleInfiniteScroll = () => {
    const el = scrollRef.current;
    if (!el || isTransitioning) return;

    const cardWidth = el.firstChild?.offsetWidth || 250;
    const gap = 26;
    const totalWidth = originalLength * (cardWidth + gap);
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

  // Initialize scroll position
  useEffect(() => {
    const el = scrollRef.current;
    if (el && originalLength > 0) {
      const cardWidth = el.firstChild?.offsetWidth || 250;
      const gap = 26;
      el.style.scrollBehavior = 'auto';
      el.scrollLeft = originalLength * (cardWidth + gap);
      // Re-enable smooth scrolling after initialization
      setTimeout(() => {
        el.style.scrollBehavior = 'smooth';
      }, 50);
    }
    
    // Debounced scroll handler for smoother performance
    let scrollTimeout;
    const debouncedScrollHandler = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(handleInfiniteScroll, 10);
    };
    
    el?.addEventListener("scroll", debouncedScrollHandler, { passive: true });
    return () => {
      el?.removeEventListener("scroll", debouncedScrollHandler);
      clearTimeout(scrollTimeout);
    };
  }, [originalLength]);

  return (
    <>
      <div
        ref={scrollRef}
        className="text-white max-lg:mb-[22px] flex items-center gap-x-[26px] justify-between w-full max-lg:w-screen max-lg:translate-x-[-32px] overflow-scroll no-scrollbar"
      >
        {loopedCards.map((item, index) => (
          <div
            style={{
              border: "1px solid rgba(255, 255, 255, 0.02)",
              background: "rgba(0, 0, 0, 0.50)",
              /* LIGHT GLASS */
              boxShadow: "5px 5px 8px 0 rgba(0, 0, 0, 0.05) inset",
            }}
            className={`relative flex flex-col items-start gap-[22px] max-lg:gap-[22px] w-1/4 min-w-1/4 max-lg:min-w-[250px] aspect-square p-[29px] h-full max-lg:p-[30px] rounded-[24px] border border-[1px] border-[#000] ${
              index === 0 && "max-lg:ml-8"
            } ${index === cards.length - 1 && "max-lg:mr-8"}`}
            key={index}
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
          >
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
            
            <div className="text-[18px] leading-[28px] relative z-10">
              {item.fields.heading}
            </div>
            <div className="font-[300] text-[16px] leading-[22px] relative z-10 [font-family:'Test_Söhne',sans-serif]">
              {item.fields.description}
            </div>
            
            {/* Hover gradient overlay */}
            <div
              className="absolute inset-0 rounded-[24px] pointer-events-none transition-opacity duration-300"
              style={{
                background: "linear-gradient(-45deg, #120F3F 0%, #59B3E4 45%, #120F3F 100%)",
                zIndex: 1,
                opacity: hoveredCard === index ? 0.3 : 0,
              }}
            />
          </div>
        ))}
      </div>
      <div className="lg:hidden flex items-center gap-6">
        <button
          type="button"
          onClick={() => nudge(-1)}
          className="rounded-[5px] inline-flex h-10 w-10 items-center justify-center"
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
          className="rounded-[5px] inline-flex h-10 w-10 items-center justify-center"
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
    </>
  );
}
