import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion";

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
            className="text-black  bg-white px-8 relative"
            style={{ height: `${(currentData?.fields?.childitem?.length || 1) * 100}vh` }}
        >
            {/* sticky viewport */}
            <div
                className="w-full max-w-[1542px] mx-auto sticky top-0 flex items-center justify-center"
                style={{ height: "100vh" }}
            >
                {/* grow on tall screens, min 740px */}
                <div
                    className="flex max-lg:flex-col items-center space-x-[116px] max-lg:space-x-0 w-full"
                    style={{ height: "max(540px, 65vh)" }}   // <= key line
                >
                    {/* LEFT */}
                    <div className="w-[40%] max-lg:w-full flex h-full flex-col max-w-[625px] justify-center">
                        <div className="text-[24px] max-lg:text-[20px] leading-[30px] max-lg:leading-[28px] font-[600] max-lg:mb-[12px] font-[600]">
                            {currentData?.fields?.heading || ''}
                        </div>
                        <p
                            className="text-[40px] max-lg:text-[24px] leading-[56px] max-lg:leading-[30px]  font-[300]"
                            style={{
                                background: 'linear-gradient(270deg, #59B3E4 0%, #120F3F 100%)',
                                backgroundClip: 'text',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backdropFilter: 'blur(10px)'
                            }}
                        >
                            {currentData?.fields?.description || ''}
                        </p>
                    </div>

                    {/* RIGHT */}
                    <div className="w-[60%] max-lg:w-full flex h-full flex-col justify-center">
                        {(currentData?.fields?.childitem || []).map((item, index) => {
                            const isActive = index === activeIndex
                            return (
                                <motion.div
                                    key={index}
                                    layout
                                    initial={false}
                                    animate={{ height: isActive ? 270 : 92 }}
                                    transition={{ duration: 1, ease: "easeInOut" }}
                                    style={{
                                        overflow: "hidden",
                                    }}
                                    className="w-full flex"
                                >
                                    <div className="w-full">
                                        <motion.p
                                            className={`mb-[10px] w-full  ${isActive ? 'h-[5px] max-lg:h-[3px]' : 'h-[2px] max-lg:h-[2px]'}`}
                                            style={{
                                                background: isActive ? 'linear-gradient(270deg, #59B3E4 0%, #43388D 100%)' : 'black'
                                            }}
                                            transition={{ duration: 0.3 }}
                                        />
                                        <p className="font-[300] max-lg:font-[400] text-[32px] max-lg:text-[18px] leading-[36px] max-lg:leading-[28px]">{item.fields.heading}</p>
                                        <AnimatePresence>
                                            {isActive && (
                                                <motion.p
                                                    className="mt-5 max-lg:font-[500] text-[18px] max-lg:text-[16px] leading-[26px] max-lg:leading-[22px] font-[500]"
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 10 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    {item.fields.description}
                                                </motion.p>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>

    )
}