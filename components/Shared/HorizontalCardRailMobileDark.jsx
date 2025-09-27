import Image from "next/image";
import { useRef, useState } from "react";

export default function HorizontalCardRailMobileDark({ cards }) {
  const scrollRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const nudge = (dir) => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const cardWidth = container.firstChild?.offsetWidth || 250; // fallback
    container.scrollBy({
      left: dir * (cardWidth + 26), // add gap spacing
      behavior: "smooth",
    });
  };

  return (
    <>
      <div
        ref={scrollRef}
        className="text-white max-lg:mb-[22px] flex items-center gap-x-[26px] justify-between w-full max-lg:w-screen max-lg:translate-x-[-32px] overflow-scroll no-scrollbar"
      >
        {cards.map((item, index) => (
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
          // disabled={!canLeft}
          className="rounded-[5px] inline-flex h-10 w-10 items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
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
          // disabled={!canRight}
          className="rounded-[5px] inline-flex h-10 w-10 items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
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
