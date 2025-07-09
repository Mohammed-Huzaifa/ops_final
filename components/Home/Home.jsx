"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import TestimonialCarousel from "../TestimonialCarousel";
import MobileMenu from "../MobileMenu";
import { AnimatePresence } from "framer-motion";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import ContactModal from "../ContactModal";

export default function Home({ data, headerData }) {
  const videoRef = useRef(null);
  const wrapperRef = useRef(null);
  const logoWhiteRef = useRef(null);
  const logoColorRef = useRef(null);
  const hamburgerWhiteRef = useRef(null);
  const hamburgerBlackRef = useRef(null);
  const headerRef = useRef(null);
  const svgRef = useRef(null);
  const textRef = useRef(null);
  const textContainerRef = useRef(null);
  const mottoRef = useRef(null);

  console.log("page data", data);

  const [isModalOpen, setIsModalOpen] = useState(false);

  // New refs for the SVG mask section
  const maskedVideoRef = useRef(null);
  const maskContainerRef = useRef(null);
  const textSectionRef = useRef(null);
  const gridContainerRef = useRef(null);
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  const openMenu = () => setIsOpenMenu(true);
  const [activeSubMenu, setActiveSubMenu] = useState(null);

  const openSubMenu = (menu) => setActiveSubMenu(menu);

  const goBack = () => setActiveSubMenu(null);

  useEffect(() => {
    if (isOpenMenu || isModalOpen) {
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
  }, [isOpenMenu, isModalOpen]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);

      // Initialize header state based on current scroll position
      const initializeHeaderState = () => {
        const wrapperElement = wrapperRef.current;
        if (!wrapperElement) return;

        const scrollY = window.scrollY;

        // Calculate all animation completion points
        const mainAnimationDistance = window.innerWidth * 2;
        const mainAnimationCompleteAt = mainAnimationDistance * 0.77; // Logo transitions complete at 77%
        const headerBackgroundCompleteAt = mainAnimationDistance; // Header background completes at 100%

        // Text fade animation
        const textFadeStart = 350;
        const textFadeDistance = 500;
        const textFadeCompleteAt = textFadeStart + textFadeDistance;

        // SVG animation
        const svgStart = 300; // top+=300
        const svgDistance = 792;
        const svgCompleteAt = svgStart + svgDistance;

        // Mask container animation
        const maskStart = window.innerHeight / 2 + window.innerWidth * 0.5; // center + window.innerWidth * 0.5
        const maskDistance = 300;
        const maskCompleteAt = maskStart + maskDistance;

        console.log("ScrollY:", scrollY);
        console.log("Main animation complete at:", mainAnimationCompleteAt);
        console.log(
          "Header background complete at:",
          headerBackgroundCompleteAt
        );
        console.log("Text fade complete at:", textFadeCompleteAt);
        console.log("SVG complete at:", svgCompleteAt);
        console.log("Mask complete at:", maskCompleteAt);

        // Check if we're past the main animation (logo transitions)
        if (scrollY >= mainAnimationCompleteAt) {
          // Logo transitions are complete - show colored assets
          gsap.set(logoWhiteRef.current, { opacity: 0 });
          gsap.set(logoColorRef.current, { opacity: 1 });
          gsap.set(hamburgerWhiteRef.current, { opacity: 0 });
          gsap.set(hamburgerBlackRef.current, { opacity: 1 });
        } else {
          // Logo transitions are not complete - show white assets
          gsap.set(logoWhiteRef.current, { opacity: 1 });
          gsap.set(logoColorRef.current, { opacity: 0 });
          gsap.set(hamburgerWhiteRef.current, { opacity: 1 });
          gsap.set(hamburgerBlackRef.current, { opacity: 0 });
        }

        // Check if we're past the header background transition
        if (scrollY >= headerBackgroundCompleteAt) {
          // Header background is complete - show opaque background
          gsap.set(headerRef.current, {
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
          });
        } else if (scrollY >= mainAnimationCompleteAt) {
          // Header background is in progress
          const headerProgress =
            (scrollY - mainAnimationCompleteAt) /
            (headerBackgroundCompleteAt - mainAnimationCompleteAt);
          const opacity = 0.8 * headerProgress;
          const blur = 6 * headerProgress;
          gsap.set(headerRef.current, {
            backgroundColor: `rgba(255, 255, 255, ${opacity})`,
            backdropFilter: `blur(${blur}px)`,
            WebkitBackdropFilter: `blur(${blur}px)`,
          });
        } else {
          // Header background is transparent
          gsap.set(headerRef.current, {
            backgroundColor: "rgba(255, 255, 255, 0)",
            backdropFilter: "blur(0px)",
            WebkitBackdropFilter: "blur(0px)",
          });
        }

        // Initialize text fade state
        if (textRef.current) {
          if (scrollY >= textFadeCompleteAt) {
            gsap.set(textRef.current, { opacity: 0 });
          } else if (scrollY >= textFadeStart) {
            const progress = (scrollY - textFadeStart) / textFadeDistance;
            gsap.set(textRef.current, { opacity: 1 - progress });
          } else {
            gsap.set(textRef.current, { opacity: 1 });
          }
        }

        // Initialize SVG animation state
        if (svgRef.current) {
          if (scrollY >= svgCompleteAt) {
            gsap.set(svgRef.current, {
              maskSize: "226px 376px",
              maskPosition: "center 50%",
              maskRepeat: "no-repeat",
            });
          } else if (scrollY >= svgStart) {
            const progress = (scrollY - svgStart) / svgDistance;
            gsap.set(svgRef.current, {
              maskSize: `calc(4520px / ${progress * 20}) calc(7520px / ${
                progress * 20
              })`,
              maskPosition: `center calc(68% - ${progress * 18}%)`,
              maskRepeat: "no-repeat",
            });
          } else {
            gsap.set(svgRef.current, {
              maskSize: "4520px 7520px",
              maskPosition: "center 68%",
              maskRepeat: "no-repeat",
            });
          }
        }

        // Initialize mask container state
        if (maskContainerRef.current) {
          if (scrollY >= maskCompleteAt) {
            gsap.set(maskContainerRef.current, {
              scale: 1,
              opacity: 1,
              display: "block",
            });
          } else if (scrollY >= maskStart) {
            const progress = (scrollY - maskStart) / maskDistance;
            const scale = 5 - progress * 4;
            const opacity = progress;
            gsap.set(maskContainerRef.current, {
              scale: scale,
              opacity: opacity,
              display: "block",
            });
          } else {
            gsap.set(maskContainerRef.current, {
              scale: 5,
              opacity: 0,
              display: "none",
            });
          }
        }
      };

      // Initialize on load
      initializeHeaderState();

      // Create separate, independent ScrollTriggers for each animation

      // 1. Combined video scaling and logo transitions - single ScrollTrigger for perfect sync
      const mainScrollTrigger = ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: "top top",
        end: () => `+=${window.innerWidth * 2}`, // Extended to include header transition time
        scrub: true,
        pin: wrapperRef.current,
        pinSpacing: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;

          // Video scaling and logo transitions (complete at 77% of total animation)
          const mainProgress = Math.min(progress / 0.77, 1); // Scale progress to complete at 77%
          if (progress <= 0.77) {
            // Create more sudden transition around 50%
            // Accelerate the entire transition to happen within first 5% of main progress
            const acceleratedProgress =
              mainProgress < 0.2
                ? mainProgress * 10 // Complete the transition within first 5%
                : 1; // Fully transitioned after 5%

            gsap.set(logoWhiteRef.current, {
              opacity: 1 - acceleratedProgress,
            });
            gsap.set(logoColorRef.current, { opacity: acceleratedProgress });
            gsap.set(hamburgerWhiteRef.current, {
              opacity: 1 - acceleratedProgress,
            });
            gsap.set(hamburgerBlackRef.current, {
              opacity: acceleratedProgress,
            });

            // Ensure header background is transparent during video/logo animation
            gsap.set(headerRef.current, {
              backgroundColor: "rgba(255, 255, 255, 0)",
              backdropFilter: "blur(0px)",
              //   WebkitBackdropFilter: "blur(0px)",
            });
          }

          // Header background transition (starts at 77%, completes at 100%)
          if (progress > 0.77) {
            const headerProgress = (progress - 0.77) / 0.23; // Progress from 77% to 100%
            const opacity = 0.8 * headerProgress;
            const blur = 6 * headerProgress;

            gsap.set(headerRef.current, {
              backgroundColor: `rgba(255, 255, 255, ${opacity})`,
              backdropFilter: `blur(${blur}px)`,
            });
          }
        },
      });

      let textFadeTrigger;
      if (textRef.current) {
        console.log("looking for text", textRef.current);

        // Set initial state
        gsap.set(textRef.current, {
          opacity: 1,
        });

        textFadeTrigger = ScrollTrigger.create({
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: false,
          onUpdate: (self) => {
            const scrollY = window.scrollY;
            const targetScrollY = 150;
            const fadeDistance = 50;

            console.log("ScrollY:", scrollY, "Target:", targetScrollY);

            if (scrollY >= targetScrollY) {
              const progress = Math.min(
                (scrollY - targetScrollY) / fadeDistance,
                1
              );
              console.log("now in scrollY <= targetScrollY", progress);
              console.log("Fade progress:", progress);
              gsap.set(textRef.current, {
                opacity: 1 - progress,
              });
            } else {
              gsap.set(textRef.current, {
                opacity: 1,
              });
            }
          },
        });
      }

      let mottoScrollTrigger;
      if (mottoRef.current) {
        mottoScrollTrigger = ScrollTrigger.create({
          trigger: "body",
          start: "top-=350 center", // Start when motto is 200px from top and at center of viewport
          end: "bottom center", // End when motto is 200px from bottom and at center of viewport
          scrub: true, // Enable scrub for smooth reverse animation
          onUpdate: (self) => {
            const scrollY = window.scrollY;
            const targetScrollY = 600; // Delayed by 300px (was 350)
            const fadeDistance = 200;

            console.log("ScrollY:", scrollY, "Target:", targetScrollY);

            if (scrollY >= targetScrollY) {
              const progress = Math.min(
                (scrollY - targetScrollY) / fadeDistance,
                1
              );
              console.log("now in scrollY <= targetScrollY", progress);
              console.log("Fade progress:", progress);
              gsap.set(mottoRef.current, {
                opacity: progress, // Fade in: from 0 to 1
              });
            } else {
              gsap.set(mottoRef.current, {
                opacity: 0, // Invisible before target scroll position
              });
            }
          },
        });
      }

      let svgScrollTrigger;
      if (svgRef.current) {
        gsap.set(svgRef.current, {
          maskSize: "4520px 7520px",
          maskPosition: "center 68%",
          maskRepeat: "no-repeat",
        });
        svgScrollTrigger = ScrollTrigger.create({
          trigger: wrapperRef.current, // Use wrapper as trigger instead of svgRef
          start: "top-=5 top", // Start 300px from the top of the wrapper
          end: "top+=1092 top", // End 1092px from the top (300 + 792)
          scrub: true,
          onUpdate: (self) => {
            console.log("SVG PROGRESS", self.progress);
            const progress = self.progress;
            gsap.set(svgRef.current, {
              maskSize: `calc(4520px / ${progress * 20}) calc(7520px / ${
                progress * 20
              })`,
              maskPosition: `center calc(68% - ${progress * 18}%)`,
              maskRepeat: "no-repeat",
            });
          },
        });
      }

      // 2. Mask container animation - starts after main animation (including header transition)
      let maskScrollTrigger;
      if (maskContainerRef.current) {
        // Set initial state
        gsap.set(maskContainerRef.current, {
          scale: 5,
          opacity: 0,
          //   zIndex: -1,
          display: "none",
        });

        maskScrollTrigger = ScrollTrigger.create({
          trigger: wrapperRef.current,
          start: `center+=${window.innerWidth * 0.5} center`, // Start 200px further down than center
          end: "+=300", // 300px scroll distance
          pin: true, // Pin the section during animation
          //   pinSpacing: true,
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress;
            const scale = 5 - progress * 4; // From 5 to 1
            const opacity = progress; // From 0 to 1

            gsap.set(maskContainerRef.current, {
              scale: scale,
              opacity: opacity,
              //   zIndex: progress > 0 ? 10 : -1,
              display: progress > 0 ? "block" : "none", // Show when animation starts
            });
          },
          onComplete: () => {
            gsap.set(maskContainerRef.current, {
              scale: 1,
              opacity: 1,
            });
          },
        });
      }

      // 3. Text section animation - independent trigger
      let textScrollTrigger;
      if (textSectionRef.current) {
        // Set initial state
        gsap.set(textSectionRef.current, {
          opacity: 0,
          y: 50,
        });

        textScrollTrigger = ScrollTrigger.create({
          trigger: textSectionRef.current,
          start: "top+=450 80%", // Start 50px further down than current position
          end: "top 20%",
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

      // 4. Grid scroll progress - completely independent
      const updateScrollProgress = () => {
        if (!gridContainerRef.current) return;

        const container = gridContainerRef.current;
        const scrollProgress =
          container.scrollLeft /
          (container.scrollWidth - container.clientWidth);
        const progressBar = document.getElementById("custom-scroll-progress");

        if (progressBar) {
          progressBar.style.width = `${scrollProgress * 100}%`;
        }
      };

      if (gridContainerRef.current) {
        gridContainerRef.current.addEventListener(
          "scroll",
          updateScrollProgress
        );
      }

      // Configure ScrollTrigger
      ScrollTrigger.config({
        autoRefreshEvents: "visibilitychange,DOMContentLoaded,load,resize",
      });

      // Cleanup function
      return () => {
        // Clean up all ScrollTriggers
        mainScrollTrigger?.kill();
        maskScrollTrigger?.kill();
        textScrollTrigger?.kill();

        // Clean up grid scroll listener
        if (gridContainerRef.current) {
          gridContainerRef.current.removeEventListener(
            "scroll",
            updateScrollProgress
          );
        }

        // Kill any remaining ScrollTriggers
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    }
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-[999] p-4 px-8 flex justify-between items-end h-[130px]"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0)",
          backdropFilter: "blur(0px)",
          //   WebkitBackdropFilter: "blur(0px)",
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
        <div className="relative">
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

        <div
          className={`fixed h-screen w-screen bg-[#062A45] inset-0 z-50 flex flex-col text-white transform transition-transform duration-300 ${
            isOpenMenu ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="px-8 py-[18px] flex justify-between h-[130px] items-end mb-[90px]">
            <img
              src="/assets/images/logo-white.png"
              alt="OpsGuru Logo"
              className="h-[30px]"
            />
            <button
              onClick={() => {
                setActiveSubMenu(false);
                setIsOpenMenu(false);
              }}
            >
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
            <nav
              className={`px-[38px] absolute inset-0 flex flex-col gap-y-6 text-3xl transition-opacity duration-300 ${
                activeSubMenu ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              {headerData.menu.map((item, index) => (
                <button
                  key={index}
                  onClick={() => openSubMenu(item.fields.heading)}
                  className="flex mb-10 justify-start gap-x-8 items-center"
                >
                  <div className="text-[48px]">{item.fields.heading}</div>
                  <Image
                    src="/assets/images/arrowRight.png"
                    alt="Menu"
                    width={36}
                    height={36}
                    className="h-[36px] w-auto cursor-pointer"
                  />
                </button>
              ))}
              <button className="flex mb-10 justify-start gap-x-8 items-center">
                <div className="text-[48px]">Search</div>
                <Image
                  src="/assets/images/searchIcon.png"
                  alt="Menu"
                  width={36}
                  height={36}
                  className="h-[36px] w-auto cursor-pointer"
                />
              </button>
            </nav>

            {headerData.menu.map(
              (item, index) =>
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
            )}
          </div>

          <button
            onClick={() => {
              setIsOpenMenu(false);
              setIsModalOpen(true);
            }}
            className="text-[20px] absolute mt-8 bottom-[44px] left-[50%] translate-x-[-50%] border border-white rounded-full w-[250px] h-[50px] justify-center self-start flex items-center gap-x-2"
          >
            Contact Us →
          </button>
        </div>
      </header>

      <section ref={wrapperRef} className="border border-blue-500">
        <div className="h-[800px] max-h-screen border border-red-500 flex items-center justify-center">
          <div ref={textRef} className="z-50">
            <div className="absolute top-[40%] left-1/2 w-full transform -translate-x-1/2 -translate-y-1/2 text-center text-white z-[900] px-[10vw] leading-tight">
              <h2 className="text-[8vw] text-white font-[300] m-0">
                {data.heroSection.fields.heading}
              </h2>
            </div>
            <div className="absolute bottom-8 left-1/2 w-full mx-auto text-center transform -translate-x-1/2">
              <button className="relative bg-white flex gap-x-4 items-center font-light mx-auto justify-center gap-2 text-black border-none py-2 px-8 w-[90%] max-w-[250px] rounded-full text-base cursor-pointer overflow-hidden group">
                <div className="absolute inset-0 bg-[#DEE9EC] bg-opacity-30 transform -translate-x-full skew-x-[-18deg] w-[100%] transition-transform duration-1000 ease-out group-hover:translate-x-[0%]"></div>
                <span className="relative z-10">
                  {data.heroSection.fields.button}
                </span>
                <Image
                  src="/assets/images/arrow-right.png"
                  alt="Arrow Right"
                  width={24}
                  height={24}
                  className="relative z-10 transition-transform duration-300 w-[16px] h-[16px]"
                />
              </button>
            </div>
          </div>
          <div ref={mottoRef} className="absolute bottom-0 h-auto px-8 border">
            <p className="text-[24px] font-light leading-tight">
             {data.hero2ndSection.fields.heading}
            </p>
          </div>
          <div
            ref={svgRef}
            style={{
              maskImage: "url(/assets/images/logo-mask-optimized.svg)",
              maskSize: "4520px 7520px",
              maskRepeat: "no-repeat",
              WebkitMaskImage: "url(/assets/images/logo-mask-optimized.svg)",
              WebkitMaskSize: "4520px 7520px",
              maskPosition: "center 68%",
            }}
            className="relative w-full h-full select-none border border-blue-500 z-10"
          >
            <video
              className="w-full h-full object-cover absolute"
              autoPlay
              loop
              muted
              playsInline
              src="/assets/videos/ogbgcenter.mp4"
            />
          </div>
        </div>
      </section>
      <section className="bg-[#F8FBFB] p-8 pt-32 rounded-[2rem] h-full shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)]">
        <div className="p-8 border bg-white shadow-lg rounded-[1rem] w-full h-full flex flex-col hover:translate-y-[-4px] hover:bg-[#dee9ec80] transition-all duration-300">
          <Image
            src="/assets/images/icon-1.png"
            alt="Star Icon"
            width={136}
            height={136}
            className="w-[68px] h-[68px] object-cover"
          />
          <p className="font-[300] text-[29px]">Data Modernization & GenAI</p>
          <p className="mt-4">
            Extract the greatest value from your data through strategic
            guidance, workshops, and cutting-edge technology.
          </p>
          <Link
            href="/"
            className="group flex items-center gap-2 mt-24 ml-auto"
          >
            Learn more
            <Image
              src="/assets/images/arrow-right.png"
              alt="Arrow Right"
              width={24}
              height={24}
              className="group-hover:translate-x-1 transition-transform duration-300 w-[16px] h-[16px]"
            />
          </Link>
        </div>
      </section>
      <section className="bg-white p-8 rounded-[2rem] h-full shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)]">
        <div
          className="relative w-full h-full bg-cover bg-center bg-no-repeat rounded-[1rem] overflow-hidden"
          style={{
            backgroundImage: 'url("/assets/images/regional-award-outline.png")',
            aspectRatio: "338 / 848",
            maxWidth: "650px",
            margin: "0 auto",
          }}
        >
          <div className="absolute inset-0 rounded-[1rem] p-8 flex flex-col items-center justify-center">
            <Image
              src="/assets/images/aws-winner.png"
              alt="AWS Regional Winner Award"
              width={460}
              height={460}
              className="w-[230px] h-[230px] object-cover"
            />
            <p className=" text-[32px] leading-tight font-light mt-4 text-gray-800">
              2024 AWS Regional Partner Award{" "}
              <span
                style={{
                  background:
                    "linear-gradient(to right, #FF5E12, #DD217B, #550D6F)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontWeight: "bold",
                }}
              >
                Winner
              </span>
            </p>
            <p className="mt-4 text-gray-700">
              With a reputation for delivering impactful outcomes, We are
              dedicated to helping organizations leverage the full potential of
              the cloud to drive business growth and operational efficiency.
            </p>
            <p className="mt-4 text-gray-700">
              In recognition of our work, we have received the 2024 Canada AWS
              Regional Partner Award, marking the fourth time we have received
              this prestigious accolade.
            </p>
            <Link
              href="/"
              className="flex items-center gap-2 mt-auto mr-auto group font-[500]"
              style={{
                background:
                  "linear-gradient(to bottom, #FF600C, #F12387, #450D6A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Learn more
              <Image
                src="/assets/images/gradient-arrow-right.png"
                alt="Arrow Right"
                width={24}
                height={24}
                className="group-hover:translate-x-1 transition-transform duration-300 w-[16px] h-[16px]"
              />
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-[#f8fbfb] p-8 rounded-t-[2rem] h-full shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)]">
        <div className="my-8 px-12">
          <h3 className="text-[32px] text-center leading-tight font-light text-[#217598]">
            AWS Premier Tier Services Partner
          </h3>
          <p className="text-[16px] text-center mt-4 font-bold text-black">
            100+ AWS Certifications and Counting
          </p>
        </div>
        <div className="w-full h-full flex flex-col">
          {/* Grid Container */}
          <div
            ref={gridContainerRef}
            className="flex-1 overflow-x-auto overflow-y-hidden"
            style={{
              scrollbarWidth: "none" /* Firefox */,
              msOverflowStyle: "none" /* IE and Edge */,
              WebkitScrollbar: {
                display: "none",
              } /* Chrome, Safari and Opera */,
            }}
          >
            <div className="grid grid-cols-7 gap-x-4 gap-y-8 w-max min-w-full">
              {/* 7x3 grid = 21 items */}
              {Array.from({ length: 21 }, (_, index) => (
                <div
                  key={index}
                  className="w-32 h-32 bg-transparent flex items-center justify-center p-4"
                >
                  <Image
                    src="/assets/images/card.png"
                    alt={`Card ${index + 1}`}
                    width={192}
                    height={192}
                    className="object-contain w-[96px] h-[96px]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Custom Scroll Bar */}
          <div className="mt-6 h-[4px] bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#217598] rounded-full transition-all duration-300 ease-out"
              style={{ width: "0%" }}
              id="custom-scroll-progress"
            />
          </div>
        </div>
      </section>
      <section className="bg-white p-8 rounded-[2rem] h-full shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)]">
        <div
          className="relative w-full h-full bg-cover bg-center bg-no-repeat rounded-[1rem] overflow-hidden"
          style={{
            backgroundImage: 'url("/assets/images/regional-award-outline.png")',
            aspectRatio: "338 / 848",
            maxWidth: "650px",
            margin: "0 auto",
          }}
        >
          <div className="absolute inset-0 rounded-[1rem] p-8 flex flex-col items-start justify-center">
            <Image
              src="/assets/images/icon-2.png"
              alt="Lightning icon"
              width={136}
              height={136}
              className="w-[68px] h-[68px] object-cover"
            />
            <p className=" text-[32px] text-[#219880] leading-tight font-light">
              Cloud Native Application Accelerator
            </p>
            <p className="mt-4 text-gray-700">
              Our Cloud Native Application Accelerator is a hands-on workshop
              that will provide your IT team with critical knowledge and
              frameworks for speeding up the adoption of cloud native
              application design patterns.
            </p>
            <p className="mt-4 text-gray-700">
              Working directly in your front-end, back-end, and database
              environments, our cloud consultants will help you create robust
              and scalable cloud native solutions that you can confidently
              navigate and build on.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-white p-8 rounded-[2rem] h-full shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)]">
        <div
          className="relative w-full h-full bg-cover bg-center bg-no-repeat rounded-[1rem] overflow-hidden"
          style={{
            backgroundImage: 'url("/assets/images/regional-award-outline.png")',
            aspectRatio: "338 / 848",
            maxWidth: "650px",
            margin: "0 auto",
          }}
        >
          <div className="absolute inset-0 rounded-[1rem] p-8 flex flex-col items-start justify-center">
            <Image
              src="/assets/images/icon-3.png"
              alt="Chat icon"
              width={136}
              height={136}
              className="w-[68px] h-[68px] object-cover"
            />
            <p className=" text-[32px] text-[#217598] leading-tight font-light">
              GenAI/Chatbot Accelerator
            </p>
            <p className="mt-4 text-black font-bold">
              Build powerful data platforms and make fast, intelligent
              decisions.
            </p>
            <p className="mt-4 text-black">
              Our GenAI/Chatbot Accelerator workshop offers more than best
              practices for developing intelligent systems. OpsGuru will analyze
              your data to create AI solutions and strategies that support your
              business goals.
            </p>
            <p className="mt-4 text-black">
              By applying effective security and compliance guardrails, testing
              frameworks, and large language models, we can produce scalable,
              customized GenAI technology that will help your company grow.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-white flex flex-col gap-y-8 p-8 pt-32 rounded-[2rem] h-full shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)]">
        <div className=" border bg-white shadow-lg rounded-[1rem] w-full h-full flex flex-col">
          <div className="bg-[#CBDDE6] w-full relative flex items-center justify-center p-8">
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10  bottom-4">
              <p className="text-[12px] text-[#217598] font-[300] ">
                Average Customer Rating
              </p>
              <p className="text-[72px] font-bold text-[#217598]">9.9</p>
            </div>
            <Image
              src="/assets/images/shield.png"
              alt="Star Icon"
              width={356}
              height={430}
              className="w-[178px] h-[215px] object-cover"
            />
          </div>
          <div className="p-8">
            <Image
              src="/assets/images/icon-3.png"
              alt="Star Icon"
              width={136}
              height={136}
              className="w-[38px] h-[38px] object-cover mb-8"
            />
            <p className="font-light text-[29px] text-[#217598] leading-tight">
              The OpsGuru Difference
            </p>
            <p className="mt-4">
              With over 250 employees globally, our robust team of AWS-trained
              and certified consultants with deep technical knowledge and
              project management skills ensure high-quality service delivery
              across various sectors.
            </p>
            <p className="mt-4">
              Your success is our priority. That’s why customers consistently
              rate us at an average of 9.9/10.
            </p>
          </div>
        </div>
        <div className="p-8 border bg-white shadow-lg rounded-[1rem] w-full h-full flex gap-x-8">
          <Image
            src="/assets/images/icon-3.png"
            alt="Star Icon"
            width={136}
            height={136}
            className="w-[32px] h-[32px] object-cover"
          />
          <div>
            <p className="font-bold text-[16px]">
              Strategic Clear Path Forward
            </p>
            <p className="mt-4">
              Let OpsGuru help you implement a technology path that best
              supports your business and accomplishes your business objectives
              through our tailored cloud consulting services.
            </p>
          </div>
        </div>
        <div
          className="p-8 border shadow-lg rounded-[1rem] w-full h-full flex gap-x-8"
          style={{
            backgroundColor: "rgba(222, 233, 236, 0.5)",
          }}
        >
          <Image
            src="/assets/images/icon-3.png"
            alt="Star Icon"
            width={136}
            height={136}
            className="w-[32px] h-[32px] object-cover"
          />
          <div>
            <p className="font-bold text-[16px]">
              Architecture Clear Path Forward
            </p>
            <p className="mt-4">
              If you're ready to implement new technology but want additional
              guidance, OpsGuru will develop an architecture to resolve critical
              technical challenges and drive success.
            </p>
          </div>
        </div>
        <div
          className="p-8 border shadow-lg rounded-[1rem] w-full h-full flex gap-x-8"
          style={{
            backgroundColor: "rgba(222, 233, 236, 1)",
          }}
        >
          <Image
            src="/assets/images/icon-3.png"
            alt="Star Icon"
            width={136}
            height={136}
            className="w-[32px] h-[32px] object-cover"
          />
          <div>
            <p className="font-bold text-[16px]">
              Technical Clear Path Forward
            </p>
            <p className="mt-4">
              For experienced IT teams looking to improve their existing cloud
              technology, our cloud consultants provide technical
              recommendations, adjustments, additions, and configurations to
              elevate your business.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[#F8FBFB] rounded-[2rem] shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)] overflow-hidden py-32">
        <TestimonialCarousel />
      </section>

      {/* <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      /> */}
    </>
  );
}
