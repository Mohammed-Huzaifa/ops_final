"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MobileMenu from "../MobileMenu";
import { AnimatePresence } from "framer-motion";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ContactModal from "../ContactModal";
import SolutionsMenu from "../NavigationMenus/Solutions";
import IndustriesMenu from "../NavigationMenus/Industries";


export default function Home({
  headerData,
  contactData,
  solutionsMenuData,
  industriesMenuData
}) {
  const videoRef = useRef(null);
  const wrapperRef = useRef(null);
  const logoWhiteRef = useRef(null);
  const logoColorRef = useRef(null);
  const hamburgerWhiteRef = useRef(null);
  const hamburgerBlackRef = useRef(null);
  const headerRef = useRef(null);

  const [isModalOpen, setIsModalOpen] = useState(false);

  // New refs for the SVG mask section
  const maskedVideoRef = useRef(null);
  const maskContainerRef = useRef(null);
  const textSectionRef = useRef(null);
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  const openMenu = () => setIsOpenMenu(true);
  const [activeSubMenu, setActiveSubMenu] = useState(null);

  const [activeMenu, setActiveMenu] = useState(null)
  const [isMenuVisible, setIsMenuVisible] = useState(false)

  const openSubMenu = (menu) => setActiveSubMenu(menu);

  const goBack = () => setActiveSubMenu(null);

  const handleNavClick = (menuName) => {
    if (activeMenu === menuName) {
      // Same menu clicked — close
      setIsMenuVisible(false)
      setTimeout(() => setActiveMenu(null), 500) // match duration
    } else if (activeMenu) {
      // Switching menus: close current, then open new
      setIsMenuVisible(false)
      setTimeout(() => {
        setActiveMenu(menuName)
        setIsMenuVisible(true)
      }, 500) // match duration
    } else {
      // No menu open: open new
      setActiveMenu(menuName)
      setIsMenuVisible(true)
    }
  }

  useEffect(() => {
    if (isOpenMenu || isModalOpen || activeMenu) {
      // Prevent scrolling
      document.body.style.overflow = "hidden";
    } else {
      // Restore scrolling
      document.body.style.overflow = "";
    }

    return () => {
      // Cleanup when component unmounts
      document.body.style.overflow = "";
    };
  }, [isOpenMenu, isModalOpen, activeMenu]);

  useEffect(() => {
    // Wait for DOM to be ready
    if (typeof window !== "undefined" && videoRef.current) {
      // Register ScrollTrigger plugin
      gsap.registerPlugin(ScrollTrigger);

      // Create a timeline for synchronized animations
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 0.35}`, // 35% of viewport height instead of fixed 260px
          scrub: true,
          pin: wrapperRef.current,
          pinSpacing: true,
          invalidateOnRefresh: true, // Recalculate on resize
        },
      });

      // Main animations remain the same...
      tl.to(
        videoRef.current,
        {
          scale: 0.85,
          scaleY: 0.8,
          y: () => window.innerHeight * 0.12, // 12% of viewport height instead of fixed 100px
          ease: "none",
        },
        0
      ) // Start at 0
        .to(
          logoWhiteRef.current,
          {
            opacity: 0,
            ease: "none",
          },
          0
        ) // Start at 0
        .to(
          logoColorRef.current,
          {
            opacity: 1,
            ease: "none",
          },
          0
        ) // Start at 0
        .to(
          hamburgerWhiteRef.current,
          {
            opacity: 0,
            ease: "none",
          },
          0
        ) // Start at 0
        .to(
          hamburgerBlackRef.current,
          {
            opacity: 1,
            ease: "none",
          },
          0
        ) // Start at 0
        .to(
          headerRef.current,
          {
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            ease: "none",
          },
          1
        ); // Start at the end (1 = 100% of timeline)

      // Create a separate ScrollTrigger to maintain the background effect after the main animation
      gsap.set(headerRef.current, {
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: false,
          onEnter: () => {
            gsap.set(headerRef.current, {
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
            });
          },
          onLeave: () => {
            gsap.set(headerRef.current, {
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
            });
          },
          onEnterBack: () => {
            gsap.set(headerRef.current, {
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
            });
          },
          onLeaveBack: () => {
            gsap.set(headerRef.current, {
              backgroundColor: "rgba(255, 255, 255, 0)",
              backdropFilter: "blur(0px)",
              WebkitBackdropFilter: "blur(0px)",
            });
          },
        },
      });

      // ScrollTrigger for mask container animation - FIXED timing
      if (maskContainerRef.current) {
        // Set initial state
        gsap.set(maskContainerRef.current, {
          scale: 10, // 1000%
          opacity: 0,
        });

        // Create ScrollTrigger for mask animation - starts after video animation completes
        ScrollTrigger.create({
          trigger: wrapperRef.current, // Use same trigger as main animation
          start: () => `+=${window.innerWidth * 1}`, // Start after 30% of viewport height
          end: () => `+=${window.innerWidth * 0.5}`, // Animation duration: 50% of viewport height
          scrub: true,
          onUpdate: (self) => {
            // Calculate progress (0 to 1)
            const progress = self.progress;

            // Animate scale from 10 (1000%) to 1 (100%)
            const scale = 10 - progress * 9;

            // Animate opacity from 0 to 1
            const opacity = progress;

            // Apply animations
            gsap.set(maskContainerRef.current, {
              scale: scale,
              opacity: opacity,
            });
          },
          onComplete: () => {
            // Ensure final state is set when animation completes
            gsap.set(maskContainerRef.current, {
              scale: 1,
              opacity: 1,
            });
          },
        });
      }

      // ScrollTrigger for text section fade up effect
      if (textSectionRef.current) {
        // Set initial state
        gsap.set(textSectionRef.current, {
          opacity: 0,
          y: 50,
        });

        // Create ScrollTrigger for text animation
        ScrollTrigger.create({
          trigger: textSectionRef.current,
          start: "top+=250 80%", // Start 300px after top of section reaches 80% down the viewport
          end: "top 20%", // End when top of section is 20% down the viewport
          scrub: false,
          onEnter: () => {
            gsap.to(textSectionRef.current, {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power2.out",
            });
          },
        });
      }

      ScrollTrigger.config({
        autoRefreshEvents: "visibilitychange,DOMContentLoaded,load,resize",
      });

      // Cleanup function
      return () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    }
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-10 p-4 px-8 flex justify-between items-center h-[130px]"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0)",
          backdropFilter: "blur(0px)",
          WebkitBackdropFilter: "blur(0px)",
        }}
      >
        {/* Logo Container */}
        <div className="relative">
          <img
            ref={logoWhiteRef}
            src="/assets/images/logo-white.png"
            alt="OpsGuru Logo"
            className="h-[30px] w-[134px]"
          />
          <img
            ref={logoColorRef}
            src="/assets/images/logo-colour.png"
            alt="OpsGuru Logo"
            className="h-[30px] w-[134px] absolute top-0 left-0 opacity-0"
          />
        </div>

        {/* Hamburger Menu Container */}
        <div className="relative lg:hidden">
          <img
            ref={hamburgerWhiteRef}
            onClick={() => openMenu()}
            src="/assets/images/hamburger-white.png"
            alt="Menu"
            className="h-[16px] w-auto cursor-pointer"
          />
          <img
            ref={hamburgerBlackRef}
            onClick={() => openMenu()}
            src="/assets/images/hamburger-black.png"
            alt="Menu"
            className="h-[16px] w-auto cursor-pointer absolute top-0 left-0 opacity-0"
          />
        </div>

        <div className="max-lg:hidden flex space-x-16 items-center text-white">
          {headerData.menu.map((item, index) => (
            <button
              onClick={() => handleNavClick(item.fields.heading)}
              key={index}
              // onClick={() => openSubMenu(item.fields.heading)}
              className="flex justify-start gap-x-4 items-center"
            >
              <div className="text-[16px]">
                {item.fields.heading}
              </div>
              <Image
                src="/assets/images/plusIcon.png"
                alt="Menu"
                width={12}
                height={12}
                className="h-[12px] invert-[100%] w-auto cursor-pointer"
              />
            </button>
          ))}
          <button
            className="flex justify-start gap-x-4 items-center"
          >
            <div className="text-[16px]">
              Search
            </div>
            <Image
              src="/assets/images/searchIcon.png"
              alt="Menu"
              width={12}
              height={12}
              className="h-[12px] w-auto cursor-pointer"
            />
          </button>
        </div>

        <button
          onClick={() => { setIsOpenMenu(false); setIsModalOpen(true) }}
          className="text-white max-lg:hidden text-[20px] border border-white rounded-full w-[250px] h-[50px] justify-center flex items-center gap-x-4"
        >
          Contact Us
          <Image
            src="/assets/images/arrowRight.png"
            alt="Menu"
            width={16}
            height={16}
            className="h-[16px] w-auto cursor-pointer"
          />
        </button>

        <div className="max-lg:hidden absolute top-[130px] left-0 w-full flex justify-center">
          <div
            className={`
            text-black w-full transition-all duration-500 ease-in-out transform
            ${isMenuVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'}
          `}
          >
            {activeMenu === 'Solutions' && <SolutionsMenu data={solutionsMenuData} />}
            {activeMenu === 'Industries' && <IndustriesMenu data={industriesMenuData} />}
            {activeMenu === 'Partners' && <div>PARTNERS</div>}
            {activeMenu === 'Insights' && <div>INSIGHTS</div>}
          </div>
        </div>

        <div
          className={`fixed h-screen w-screen bg-[#062A45] inset-0 z-50 flex flex-col text-white transform transition-transform duration-300 ${isOpenMenu ? "translate-x-0" : "translate-x-full"
            }`}
        >
          {/* Top Bar */}
          <div className="px-8 py-[18px] flex justify-between h-[130px] items-end mb-[90px]">
            <img
              src="/assets/images/logo-white.png"
              alt="OpsGuru Logo"
              className="h-[30px]"
            />
            <button onClick={() => { setActiveSubMenu(false); setIsOpenMenu(false) }}>
              <Image
                src="/assets/images/closeIcon.png"
                alt="Close"
                width={24}
                height={24}
                className="h-[24px] w-auto cursor-pointer"
              />
            </button>
          </div>

          <div className="flex-grow relative">
            {/* MAIN NAV */}
            <nav
              className={`px-[38px] absolute inset-0 flex flex-col gap-y-6 text-3xl transition-opacity duration-300 ${activeSubMenu ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
            >
              {headerData.menu.map((item, index) => (
                <button
                  key={index}
                  onClick={() => openSubMenu(item.fields.heading)}
                  className="flex mb-10 justify-start gap-x-8 items-center"
                >
                  <div className="text-[48px]">
                    {item.fields.heading}
                  </div>
                  <Image
                    src="/assets/images/arrowRight.png"
                    alt="Menu"
                    width={36}
                    height={36}
                    className="h-[36px] w-auto cursor-pointer"
                  />
                </button>
              ))}
              <button
                className="flex mb-10 justify-start gap-x-8 items-center"
              >
                <div className="text-[48px]">
                  Search
                </div>
                <Image
                  src="/assets/images/searchIcon.png"
                  alt="Menu"
                  width={36}
                  height={36}
                  className="h-[36px] w-auto cursor-pointer"
                />
              </button>
            </nav>

            {/* SINGLE SUBMENU BLOCK */}
            {headerData.menu.map((item, index) => (
              activeSubMenu === item.fields.heading && (
                <div
                  key={index}
                  className="px-[38px] absolute inset-0 flex flex-col gap-y-6 text-xl transition-opacity duration-300 opacity-100 pointer-events-auto"
                >
                  <button
                    onClick={goBack}
                    className="flex items-center gap-x-8 mb-4"
                  >
                    <Image
                      src="/assets/images/arrowLeft.png"
                      alt="Menu"
                      width={36}
                      height={36}
                      className="h-[36px] w-auto cursor-pointer"
                    />
                    <span className="text-[48px]">{item.fields.heading}</span>
                  </button>
                  <ul className="flex flex-col mt-14 h-[390px] overflow-scroll">
                    {item.fields.links.map((subItem, subIndex) => {
                      switch (item.fields.heading) {
                        case "Solutions":
                          return (
                            <Link
                              className="flex text-[24px] mb-12 leading-[24px] gap-x-6"
                              key={subIndex}
                              href={subItem.fields.url}
                            >
                              <Image
                                src={`https:${subItem.fields.icon.fields.file.url}`}
                                alt={subItem.fields.heading}
                                width={28}
                                height={28}
                                className="w-[28px] h-[28px]"
                              />
                              <div>{subItem.fields.heading}</div>
                            </Link>
                          );

                        case "Industries":
                          return (
                            <Link
                              className="flex items-center text-[18px] mb-6 leading-[18px] gap-x-2"
                              key={subIndex}
                              href={subItem.fields.url}
                            >
                              <div>{subItem.fields.heading}</div>
                              <ArrowRight />
                            </Link>
                          );

                        case "Partners":
                          return (
                            <Link
                              className="flex items-center text-[18px] mb-6 leading-[18px] gap-x-2"
                              key={subIndex}
                              href={subItem.fields.url}
                              target="_blank"
                            >
                              <div>{subItem.fields.heading}</div>
                              <ArrowRight />
                            </Link>
                          );

                        case "Insights":
                          return (
                            <Link
                              className="flex items-center text-[18px] mb-6 leading-[18px] gap-x-2"
                              key={subIndex}
                              href={subItem.fields.url}
                            >
                              <div>{subItem.fields.heading}</div>
                              <ArrowRight />
                            </Link>
                          );

                        default:
                          return null; // fallback if no match
                      }
                    })}
                  </ul>
                </div>
              )
            ))}
          </div>

          <button
            onClick={() => { setIsOpenMenu(false); setIsModalOpen(true) }}
            className="text-[20px] absolute mt-8 bottom-[44px] left-[50%] translate-x-[-50%] border border-white rounded-full w-[250px] h-[50px] justify-center self-start flex items-center gap-x-2"
          >
            Contact Us →
          </button>
        </div>

      </header>

      <section ref={wrapperRef} className="border border-blue-500">
        <div
          ref={videoRef}
          className="w-full aspect-[9/16] overflow-hidden relative rounded-[32px] border border-green-500"
          style={{
            transform: "scale(1.04)",
            transformOrigin: "center center",
          }}
        >
          <video
            src="/assets/videos/ogbgcenter.mp4"
            autoPlay
            muted
            loop
            className="w-full h-full object-cover object-center"
          >
            Your browser does not support the video tag.
          </video>

          {/* Overlay text in center */}
          <div className="absolute top-1/2 left-1/2 w-full transform -translate-x-1/2 -translate-y-1/2 text-center text-white z-2 px-5 leading-tight">
            <h2 className="text-[10vw] font-bold m-0">
              Powering the Future of AI through Cloud Innovation
            </h2>
          </div>

          {/* Contact Us button at bottom */}
          <div className="absolute bottom-8 left-1/2 w-full mx-auto text-center transform -translate-x-1/2 z-2">
            <button className="bg-white text-black border-none py-2 px-8 w-[90%] max-w-[250px] rounded-full text-base font-bold cursor-pointer shadow-lg transition-all duration-300 hover:bg-gray-100 hover:scale-105">
              Contact Us
            </button>
          </div>
        </div>

        {/* SVG Video Mask Section */}
        <div className="scale-[100%] mt-16 h-[400px] border border-red-500 bg-transparent flex items-center justify-center">
          <div
            ref={maskContainerRef}
            className="relative w-[226px] h-[376px] select-none"
          >
            {/* Video element with CSS mask - positioned to match SVG exactly */}
            <video
              ref={maskedVideoRef}
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
              style={{
                mask: "url(#logoMask)",
                WebkitMask: "url(#logoMask)",
                maskSize: "226px 376px",
                WebkitMaskSize: "226px 376px",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
                maskPosition: "center center",
                WebkitMaskPosition: "center center",
              }}
              src="/assets/videos/ogbgcenter.mp4"
            />

            {/* SVG with mask definition using your logo */}
            <svg
              width="226"
              height="376"
              viewBox="0 0 226 376"
              className="absolute inset-0 w-full h-full"
            >
              <defs>
                {/* Define the mask using your updated logo SVG */}
                <mask
                  id="logoMask"
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="226"
                  height="376"
                >
                  {/* White reveals the video, black hides it */}
                  <rect width="226" height="376" fill="black" />
                  <path
                    d="M225.679 162.818c0-61.767-50.134-111.856-111.958-111.856v49.743c34.375 0 62.257 27.856 62.257 62.2s-27.882 62.2-62.257 62.2c-34.376 0-62.257-27.856-62.257-62.2H1.676c0 61.768 50.135 111.857 111.958 111.857 61.824 0 111.958-50.089 111.958-111.857M51.984 88.077H1.676C1.676 39.89 40.814.789 89.043.789V51.05c-20.434 0-37.06 16.61-37.06 37.026ZM88.353 375.202c-48.23 0-87.367-39.103-87.367-87.288h49.788c0 20.675 16.798 37.545 37.579 37.545 20.781 0 37.579-16.783 37.579-37.545h49.788c0 48.185-39.138 87.288-87.367 87.288Z"
                    fill="white"
                  />
                </mask>
              </defs>
            </svg>
          </div>
        </div>
        <div className="h-full border border-yellow-500 px-8 my-16">
          <p ref={textSectionRef} className="text-[24px]">
            Helping enterprises modernize, migrate, and manage on AWS by
            specializing in data, cloud-native development, and GenAI
            transformation.
          </p>
        </div>
      </section>
      <section className="bg-[#F8FBFB] rounded-[2rem] h-[500px] shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)]">

      </section>

      <ContactModal
        isOpen={isModalOpen}
        contactData={contactData}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
