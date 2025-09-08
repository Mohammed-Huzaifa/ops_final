'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

export default function BenefitsSection({ benefitsData }) {
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const section = document.getElementById('benefits-scroll-section')
            if (!section) return

            const sectionTop = section.offsetTop
            const sectionHeight = section.offsetHeight
            const scrollY = window.scrollY + window.innerHeight / 2

            const relativeY = scrollY - sectionTop - 100
            const itemHeight = sectionHeight / benefitsData.fields.childItems.length
            const index = Math.min(
                Math.floor(relativeY / itemHeight),
                benefitsData.fields.childItems.length - 1
            )

            if (index !== activeIndex) {
                setActiveIndex(index)
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [benefitsData, activeIndex])

    return (
        <section
            id="benefits-scroll-section"
            className="text-black max-lg:hidden bg-white px-8 pb-[70px] relative"
            style={{
                height: `${benefitsData.fields.childItems.length * 100}vh`,
            }}
        >
            <div
                className="w-full max-w-[1244px] mx-auto h-screen sticky top-0 flex items-end pb-[70px]"
            >
                <div
                    className="border-2 border-[#9E9E9E] rounded-[32px] px-[36px] flex items-center space-x-[76px] w-full py-[56px] min-h-[700px]"
                    style={{
                        boxShadow: '0px 5px 16px -3px rgba(0, 0, 0, 0.1)',
                    }}
                >
                    <div className="w-1/2 flex flex-col gap-y-8 pl-[50px]">
                        <div className="text-[36px] leading-[100%] text-[#217598]">
                            {benefitsData.fields.heading}
                        </div>
                        <p className="text-[18px]">{benefitsData.fields.description}</p>
                    </div>

                    <div className="w-1/2 flex flex-col gap-y-[24px]">
                        {benefitsData.fields.childItems.map((item, index) => {
                            const isActive = index === activeIndex
                            return (
                                <motion.div
                                    key={index}
                                    layout
                                    initial={false}
                                    animate={{
                                        height: isActive ? '240px' : 80,
                                        // scale: isActive ? 1 : 0.98,
                                    }}
                                    transition={{ duration: 1, ease: 'easeInOut' }}
                                    style={{
                                        background:
                                            index === 0
                                                ? 'white'
                                                : index === 1
                                                    ? 'rgba(222, 233, 236, 0.5)'
                                                    : 'rgba(222, 233, 236, 1)',
                                        overflow: 'hidden',
                                    }}
                                    className="shadow-lg rounded-[1rem] w-full flex gap-x-8 p-8"
                                >
                                    <Image
                                        src={`https:${item.fields.icon.fields.file.url}`}
                                        alt="Icon"
                                        width={136}
                                        height={136}
                                        className="w-[32px] h-[32px] object-cover"
                                    />
                                    <div>
                                        <p className="font-bold text-[18px]">{item.fields.heading}</p>
                                        <AnimatePresence>
                                            {isActive && (
                                                <motion.p
                                                    className="mt-4 text-[18px]"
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
