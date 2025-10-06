import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion";

// Helper function to render description with bullet points on separate lines
const renderDescription = (description) => {
    if (!description) return null;
    
    // Check if text contains bullet points
    const hasBullets = /[•\-\*]/.test(description);
    
    if (!hasBullets) {
        return <span>{description}</span>;
    }
    
    // Split by lines first, then process each line
    const lines = description.split('\n');
    const elements = [];
    
    lines.forEach((line, index) => {
        const trimmedLine = line.trim();
        
        if (!trimmedLine) return; // Skip empty lines
        
        // Check if line starts with a bullet point
        const bulletMatch = trimmedLine.match(/^([•\-\*])\s*(.+)$/);
        
        if (bulletMatch) {
            // This is a bullet point line
            elements.push(
                <div key={`bullet-${index}`} className="mb-1 text-[14px] leading-[20px] flex items-start">
                    <span className="inline-block w-1.5 h-1.5 bg-current rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
                    <span className="flex-1">{bulletMatch[2].trim()}</span>
                </div>
            );
        } else {
            // This is regular text
            elements.push(
                <div key={`text-${index}`} className="mb-2">
                    {trimmedLine}
                </div>
            );
        }
    });
    
    return <div>{elements}</div>;
};

export default function KeyFeaturesSection({ currentData }) {
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const section = document.getElementById('benefits-scroll-section')
            if (!section) return

            const sectionTop = section.offsetTop
            const sectionHeight = section.offsetHeight
            const scrollY = window.scrollY + window.innerHeight / 2

            const relativeY = scrollY - sectionTop - 100
            const itemCount = currentData?.fields?.childitem?.length || 1
            const itemHeight = sectionHeight / itemCount
            const index = Math.min(
                Math.floor(relativeY / itemHeight),
                itemCount - 1
            )

            if (index !== activeIndex) {
                setActiveIndex(index)
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [currentData, activeIndex])

    return (
        <section
            id="benefits-scroll-section"
            className="text-black bg-white px-8 relative max-lg:!h-auto max-lg:min-h-auto pt-16"
            style={{ height: `${(currentData?.fields?.childitem?.length || 1) * 100}vh` }}
        >
            {/* sticky viewport */}
            <div
                className="w-full max-w-[1542px] mx-auto sticky top-0 flex items-center max-lg:items-start max-lg:sticky-none max-lg:relative justify-center max-lg:!h-auto"
                style={{ height: "100vh" }}
            >
                <div className="flex max-lg:flex-col items-start space-x-[116px] max-lg:space-x-0 w-full">
                    {/* LEFT */}
                    <div className="w-[40%] max-lg:w-full flex h-full flex-col max-w-[625px] justify-center">
                        <div className="text-[18px] leading-[150%] max-lg:leading-[28px] max-lg:mb-[12px] mb-8 font-[400]">
                            {currentData?.fields?.heading || ''}
                        </div>
                        <p
                            className="text-[36px] max-lg:text-[24px] leading-[135%] max-lg:leading-[30px] text-[#120F3F] font-[300] pb-8"
                            
                        >
                            {currentData?.fields?.description || ''}
                        </p>
                    </div>

                    {/* RIGHT */}
                    <div className="w-[60%] max-lg:w-full flex flex-col justify-center">
                        <div className="max-h-[90vh] max-lg:max-h-none overflow-y-auto max-lg:overflow-visible">
                            {(currentData?.fields?.childitem || []).map((item, index) => {
                                const isActive = index === activeIndex
                                const isMobile = window.innerWidth < 1024
                                const shouldShowContent = isMobile || isActive
                                
                                return (
                                <motion.div
                                    key={index}
                                    layout
                                    initial={false}
                                    animate={{ 
                                        height: shouldShowContent ? "auto" : 92,
                                        minHeight: shouldShowContent ? "auto" : 92
                                    }}
                                    transition={{ duration: 1, ease: "easeInOut" }}
                                    style={{
                                        overflow: "hidden",
                                    }}
                                    className="w-full flex"
                                >
                                    <div className="w-full">
                                        <motion.p
                                            className={`mb-[10px] w-full  ${shouldShowContent ? 'h-[5px] max-lg:h-[3px]' : 'h-[2px] max-lg:h-[2px]'}`}
                                            style={{
                                                background: shouldShowContent ? 'linear-gradient(270deg, #59B3E4 0%, #43388D 100%)' : 'black'
                                            }}
                                            transition={{ duration: 0.3 }}
                                        />
                                        <p className="font-[300] max-lg:font-[400] text-[24px] max-lg:text-[18px] leading-[135%] max-lg:leading-[28px]">{item.fields.heading}</p>
                                        <AnimatePresence>
                                            {shouldShowContent && (
                                                <motion.div
                                                    className="mt-5 max-lg:font-[500] text-[16px] max-lg:text-[16px] leading-[26px] max-lg:leading-[22px] font-[500] max-lg:pb-6"
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 10 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    {renderDescription(item.fields.description)}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </motion.div>
                            )
                        })}
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}