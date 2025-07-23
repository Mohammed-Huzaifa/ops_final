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
import SolutionsMenu from "../NavigationMenus/Solutions";
import IndustriesMenu from "../NavigationMenus/Industries";
import PartnersMenu from "../NavigationMenus/Partners";
import BenefitsSection from "../BenefitsSection";

export default function Home({
  data,
  headerData,
  contactData,
  solutionsMenuData,
  industriesMenuData,
  partnersMenuData,
  currentData,
}) {
  const videoRef = useRef(null);
  const wrapperRef = useRef(null);
  const wrapperRefDesktop = useRef(null);
  const logoWhiteRef = useRef(null);
  const navigationWhiteRef = useRef(null);
  const contactButtonRef = useRef(null);
  const logoColorRef = useRef(null);
  const navigationDarkRef = useRef(null);
  const contactButtonDarkRef = useRef(null)
  const hamburgerWhiteRef = useRef(null);
  const hamburgerBlackRef = useRef(null);
  const headerRef = useRef(null);
  const svgRef = useRef(null);
  const textRef = useRef(null);
  const textContainerRef = useRef(null);
  const mottoRef = useRef(null);
  const reverseWrapperRef = useRef(null);
  const reverseTextRef = useRef(null);
  const reverseSvgRef = useRef(null);
  const svgRefDesktop = useRef(null);
  const mottoRefDesktop = useRef(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // New refs for the SVG mask section
  const maskedVideoRef = useRef(null);
  const maskContainerRef = useRef(null);
  const textSectionRef = useRef(null);
  const gridContainerRef = useRef(null);
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  const openMenu = () => setIsOpenMenu(true);
  const [activeSubMenu, setActiveSubMenu] = useState(null);

  const [activeMenu, setActiveMenu] = useState(null);
  const [isMenuVisible, setIsMenuVisible] = useState(false);

  const openSubMenu = (menu) => setActiveSubMenu(menu);

  const goBack = () => setActiveSubMenu(null);

  const handleNavClick = (menuName) => {
    if (activeMenu === menuName) {
      // Same menu clicked — close
      setIsMenuVisible(false);
      setTimeout(() => setActiveMenu(null), 500); // match duration
    } else if (activeMenu) {
      // Switching menus: close current, then open new
      setIsMenuVisible(false);
      setTimeout(() => {
        setActiveMenu(menuName);
        setIsMenuVisible(true);
      }, 500); // match duration
    } else {
      // No menu open: open new
      setActiveMenu(menuName);
      setIsMenuVisible(true);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setIsMobile(false);
      } else {
        setIsMobile(true);
      }
    };

    // Set initial state
    handleResize();

    // Add event listener for window resize
    window.addEventListener('resize', handleResize);

    // Cleanup function
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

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
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);

      // Kill any existing ScrollTriggers first
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

      // Initialize header state based on current scroll position
      const initializeHeaderState = () => {
        const wrapperElement = isMobile ? wrapperRef.current : wrapperRefDesktop.current;
        if (!wrapperElement) return;

        const scrollY = window.scrollY;

        // Calculate all animation completion points
        const mainAnimationDistance =
          (window.innerWidth * window.innerHeight) / 100;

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



        // Check if we're past the main animation (logo transitions)
        if (scrollY >= mainAnimationCompleteAt) {
          // Logo transitions are complete - show colored assets
          gsap.set(logoWhiteRef.current, { opacity: 0 });
          gsap.set(navigationWhiteRef.current, { opacity: 0 });
          gsap.set(contactButtonRef.current, { opacity: 0 });
          gsap.set(logoColorRef.current, { opacity: 1 });
          gsap.set(navigationDarkRef.current, { opacity: 1 });
          gsap.set(contactButtonDarkRef.current, { opacity: 1 });
          gsap.set(hamburgerWhiteRef.current, { opacity: 0 });
          gsap.set(hamburgerBlackRef.current, { opacity: 1 });
        } else {
          // Logo transitions are not complete - show white assets
          gsap.set(logoWhiteRef.current, { opacity: 1 });
          gsap.set(navigationWhiteRef.current, { opacity: 1 });
          gsap.set(contactButtonRef.current, { opacity: 1 });
          gsap.set(logoColorRef.current, { opacity: 0 });
          gsap.set(navigationDarkRef.current, { opacity: 0 });
          gsap.set(contactButtonDarkRef.current, { opacity: 0 });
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

        // Initialize SVG animation state based on current version
        const currentSvgRef = isMobile ? svgRef.current : svgRefDesktop.current;
        if (currentSvgRef) {
          if (scrollY >= svgCompleteAt) {
            if (isMobile) {
              gsap.set(currentSvgRef, {
                maskSize: "226px 376px",
                maskPosition: "center 50%",
                maskRepeat: "no-repeat",
              });
            } else {
              gsap.set(currentSvgRef, {
                maskSize: "366px 611px",
                maskPosition: "85% 50%",
                maskRepeat: "no-repeat",
              });
            }
          } else if (scrollY >= svgStart) {
            const progress = (scrollY - svgStart) / svgDistance;

            if (isMobile) {
              // Mobile: use original calculation ending at 226x376
              gsap.set(currentSvgRef, {
                maskSize: `calc(4520px / ${progress * 20}) calc(7520px / ${progress * 20
                  })`,
                maskPosition: `50% calc(68% - ${progress * 18}%)`,
                maskRepeat: "no-repeat",
              });
            } else {
              // Desktop: use new calculation ending at 366x611
              let xPosition;
              if (progress < 0.75) {
                xPosition = 50; // Stay centered until 75% progress
              } else {
                // From 75% to 100% progress, move from 50% to 85%
                const lateProgress = (progress - 0.75) / 0.25; // 0 to 1 over the last 25%
                xPosition = 50 + (lateProgress * 35); // 50% to 85%
              }

              const startWidth = 4520;
              const startHeight = 7520;
              const endWidth = 366;
              const endHeight = 611;

              const currentWidth = startWidth - (progress * (startWidth - endWidth));
              const currentHeight = startHeight - (progress * (startHeight - endHeight));

              gsap.set(currentSvgRef, {
                maskSize: `${currentWidth}px ${currentHeight}px`,
                maskPosition: `${xPosition}% calc(68% - ${progress * 18}%)`,
                maskRepeat: "no-repeat",
              });
            }
          } else {
            gsap.set(currentSvgRef, {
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
              //   zIndex: progress > 0 ? 10 : -1,
              display: progress > 0 ? "block" : "none", // Show when animation starts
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

      // Small delay to ensure DOM elements are rendered
      setTimeout(() => {
        // 1. Combined video scaling and logo transitions - conditional based on isMobile
        let mainScrollTrigger, mainScrollTriggerDesktop;

        if (isMobile) {
          console.log("Creating MOBILE ScrollTriggers");
          console.log("Mobile wrapper ref:", wrapperRef.current);
          console.log("Mobile SVG ref:", svgRef.current);

          // Mobile version ScrollTriggers
          if (wrapperRef.current) {
            mainScrollTrigger = ScrollTrigger.create({
              trigger: wrapperRef.current,
              start: "top top",
              end: () => `+=${window.innerWidth * 2.5}`, // Extended to include header transition time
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
                  console.log(
                    "accelerated",
                    acceleratedProgress,
                    "regular progress",
                    progress
                  );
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
          }
        } else {
          console.log("Creating DESKTOP ScrollTriggers");
          console.log("Desktop wrapper ref:", wrapperRefDesktop.current);
          console.log("Desktop SVG ref:", svgRefDesktop.current);

          // Desktop version ScrollTriggers
          if (wrapperRefDesktop.current) {
            mainScrollTriggerDesktop = ScrollTrigger.create({
              trigger: wrapperRefDesktop.current,
              start: "top top",
              end: () => `+=${window.innerWidth * 2.5}`, // Extended to include header transition time
              scrub: true,
              pin: wrapperRefDesktop.current,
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
                  console.log(
                    "Desktop accelerated",
                    acceleratedProgress,
                    "regular progress",
                    progress
                  );
                  gsap.set(logoWhiteRef.current, {
                    opacity: 1 - acceleratedProgress,
                  });
                  gsap.set(navigationWhiteRef.current, {
                    opacity: 1 - acceleratedProgress,
                  });
                  gsap.set(logoColorRef.current, { opacity: acceleratedProgress });
                  gsap.set(hamburgerWhiteRef.current, {
                    opacity: 1 - acceleratedProgress,
                  });
                  gsap.set(navigationDarkRef.current, { opacity: acceleratedProgress });
                  gsap.set(hamburgerBlackRef.current, {
                    opacity: acceleratedProgress,
                  });
                  gsap.set(contactButtonRef.current, {
                    opacity: 1 - acceleratedProgress,
                  });
                  gsap.set(contactButtonDarkRef.current, { opacity: acceleratedProgress });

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
          }
        }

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

        let mottoScrollTrigger, mottoScrollTriggerDesktop;

        if (isMobile) {
          // Mobile motto ScrollTrigger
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
        } else {
          // Desktop motto ScrollTrigger
          if (mottoRefDesktop.current) {
            mottoScrollTriggerDesktop = ScrollTrigger.create({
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
                  gsap.set(mottoRefDesktop.current, {
                    opacity: progress, // Fade in: from 0 to 1
                  });
                } else {
                  gsap.set(mottoRefDesktop.current, {
                    opacity: 0, // Invisible before target scroll position
                  });
                }
              },
            });
          }
        }

        let svgScrollTrigger, svgScrollTriggerDesktop;

        if (isMobile) {
          // Mobile SVG ScrollTrigger
          if (svgRef.current) {
            gsap.set(svgRef.current, {
              maskSize: "4520px 7520px",
              maskPosition: "center 68%",
              maskRepeat: "no-repeat",
            });
            svgScrollTrigger = ScrollTrigger.create({
              trigger: wrapperRef.current, // Use mobile wrapper as trigger
              start: "top-=5 top", // Start 300px from the top of the wrapper
              end: "top+=1092 top", // End 1092px from the top (300 + 792)
              scrub: true,
              onUpdate: (self) => {
                console.log("Mobile SVG PROGRESS", self.progress);
                const progress = self.progress;
                gsap.set(svgRef.current, {
                  maskSize: `calc(4520px / ${progress * 20}) calc(7520px / ${progress * 20
                    })`,
                  maskPosition: `center calc(68% - ${progress * 18}%)`,
                  maskRepeat: "no-repeat",
                });
              },
            });
          }
        } else {
          // Desktop SVG ScrollTrigger
          if (svgRefDesktop.current) {
            gsap.set(svgRefDesktop.current, {
              maskSize: "4520px 7520px",
              maskPosition: "center 68%",
              maskRepeat: "no-repeat",
            });
            svgScrollTriggerDesktop = ScrollTrigger.create({
              trigger: wrapperRefDesktop.current, // Use desktop wrapper as trigger
              start: "top-=5 top", // Start 300px from the top of the wrapper
              end: "top+=1092 top", // End 1092px from the top (300 + 792)
              scrub: true,
              onUpdate: (self) => {
                console.log("Desktop SVG PROGRESS", self.progress);
                const progress = self.progress;

                // Calculate x position: stay at 50% until 75% progress, then move to 85%
                let xPosition;
                if (progress < 0.75) {
                  xPosition = 50; // Stay centered until 75% progress
                } else {
                  // From 75% to 100% progress, move from 50% to 85%
                  const lateProgress = (progress - 0.75) / 0.25; // 0 to 1 over the last 25%
                  xPosition = 50 + (lateProgress * 35); // 50% to 85%
                }

                // Calculate mask size: start at 4520x7520 and end at 366x611
                const startWidth = 4520;
                const startHeight = 7520;
                const endWidth = 366;
                const endHeight = 611;

                const currentWidth = startWidth - (progress * (startWidth - endWidth));
                const currentHeight = startHeight - (progress * (startHeight - endHeight));

                gsap.set(svgRefDesktop.current, {
                  maskSize: `${currentWidth}px ${currentHeight}px`,
                  maskPosition: `${xPosition}% calc(68% - ${progress * 18}%)`,
                  maskRepeat: "no-repeat",
                });
              },
            });
          }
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

        // 5. Reverse animations for bottom section
        let reverseTextFadeTrigger;
        if (reverseTextRef.current) {
          // Set initial state - text starts invisible
          gsap.set(reverseTextRef.current, {
            opacity: 0,
          });

          reverseTextFadeTrigger = ScrollTrigger.create({
            trigger: reverseWrapperRef.current,
            start: "top+=800 top", // Start 200px from the top of the reverse wrapper
            end: "+=200", // End 400px from the top
            scrub: true,
            onUpdate: (self) => {
              const progress = self.progress;
              console.log("reverse text progress", progress);
              // Reverse fade: from 0 to 1, but timing reversed (starts at 0.23 instead of 0.77)
              const adjustedProgress =
                progress < 0.77 ? 0 : (progress - 0.77) / 0.23;
              gsap.set(reverseTextRef.current, {
                opacity: Math.min(adjustedProgress, 1),
              });
            },
          });
        }

        let reverseSvgScrollTrigger;
        if (reverseSvgRef.current) {
          // Set initial state - SVG starts with final mask size
          gsap.set(reverseSvgRef.current, {
            maskSize: "226px 376px",
            maskPosition: "center 50%",
            maskRepeat: "no-repeat",
          });

          reverseSvgScrollTrigger = ScrollTrigger.create({
            trigger: reverseWrapperRef.current,
            start: "top+=300 top", // Start 300px from the top of the reverse wrapper
            end: "top+=1092 top", // End 1092px from the top (same distance as original)
            scrub: true,
            onUpdate: (self) => {
              const progress = self.progress;
              // Reverse SVG animation: from small to large mask
              const reverseProgress = 1 - progress;
              gsap.set(reverseSvgRef.current, {
                maskSize: `calc(4520px / ${reverseProgress * 20}) calc(7520px / ${reverseProgress * 20
                  })`,
                maskPosition: `center calc(68% - ${reverseProgress * 18}%)`,
                maskRepeat: "no-repeat",
              });
            },
          });
        }

        // 6. Reverse wrapper pin and animation
        let reverseWrapperScrollTrigger;
        if (reverseWrapperRef.current) {
          reverseWrapperScrollTrigger = ScrollTrigger.create({
            trigger: reverseWrapperRef.current,
            start: "top top",
            end: () => `+=${window.innerWidth * 2.5}`, // Same distance as original
            scrub: true,
            pin: reverseWrapperRef.current,
            pinSpacing: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = self.progress;

              // Reverse the progress for the bottom section
              const reverseProgress = 1 - progress;

              // Only handle the video scaling effect, not header transitions
              // The header should maintain its current state during reverse animation
            },
          });
        }

        // Configure ScrollTrigger
        ScrollTrigger.config({
          autoRefreshEvents: "visibilitychange,DOMContentLoaded,load,resize",
        });

        // Cleanup function
        return () => {
          // Clean up all ScrollTriggers
          mainScrollTrigger?.kill();
          mainScrollTriggerDesktop?.kill();
          maskScrollTrigger?.kill();
          textScrollTrigger?.kill();
          textFadeTrigger?.kill();
          mottoScrollTrigger?.kill();
          mottoScrollTriggerDesktop?.kill();
          svgScrollTrigger?.kill();
          svgScrollTriggerDesktop?.kill();
          reverseTextFadeTrigger?.kill();
          reverseSvgScrollTrigger?.kill();
          reverseWrapperScrollTrigger?.kill();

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
      }, 100); // 100ms delay to ensure DOM is ready
    }
  }, [isMobile]);

  return (
    <>
      {/* HEADER */}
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

        {/* Desktop Navigation Container */}
        <div className="relative">
          {/* Desktop Navigation */}
          <div ref={navigationWhiteRef} className="max-lg:hidden flex space-x-8 items-center text-white">
            {headerData.menu.map((item, index) => (
              <button
                onClick={() => handleNavClick(item.fields.heading)}
                key={index}
                className="flex justify-start gap-x-4 items-center"
              >
                <div className="text-[16px]">{item.fields.heading}</div>
                <Image
                  src="/assets/images/plusIcon.png"
                  alt="Menu"
                  width={12}
                  height={12}
                  className="h-[12px] invert-[100%] w-auto cursor-pointer"
                />
              </button>
            ))}
            <button className="flex justify-start gap-x-4 items-center">
              <div className="text-[16px]">Search</div>
              <Image
                src="/assets/images/searchIcon.png"
                alt="Menu"
                width={12}
                height={12}
                className="h-[12px] w-auto cursor-pointer"
              />
            </button>
          </div>

          {/* Desktop Navigation Dark */}
          <div ref={navigationDarkRef} className="invert-[100%] max-lg:hidden flex space-x-8 items-center text-white absolute top-0 left-0 opacity-0">
            {headerData.menu.map((item, index) => (
              <button
                onClick={() => handleNavClick(item.fields.heading)}
                key={index}
                className="flex justify-start gap-x-4 items-center"
              >
                <div className="text-[16px]">{item.fields.heading}</div>
                <Image
                  src="/assets/images/plusIcon.png"
                  alt="Menu"
                  width={12}
                  height={12}
                  className="h-[12px] invert-[100%] w-auto cursor-pointer"
                />
              </button>
            ))}
            <button className="flex justify-start gap-x-4 items-center">
              <div className="text-[16px]">Search</div>
              <Image
                src="/assets/images/searchIcon.png"
                alt="Menu"
                width={12}
                height={12}
                className="h-[12px] w-auto cursor-pointer"
              />
            </button>
          </div>
        </div>

        {/* Desktop Contact Button Container */}
        <div className="relative">
          {/* Desktop Contact Button */}
          <button
            onClick={() => {
              setIsModalOpen(true);
            }}
            ref={contactButtonRef}
            className="text-white max-lg:hidden text-[20px] border border-white rounded-full w-[200px] xl:w-[250px] h-[50px] justify-center flex items-center gap-x-4"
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

          {/* Desktop Contact Button Dark */}
          <button
            ref={contactButtonDarkRef}
            onClick={() => {
              setIsModalOpen(true);
            }}
            className="absolute top-0 left-0 opacity-0 invert-[100%] text-white max-lg:hidden text-[20px] border border-white rounded-full w-[200px] xl:w-[250px] h-[50px] justify-center flex items-center gap-x-4"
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
        </div>

        {/* Hamburger Menu Container - Mobile Only */}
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

        {/* Desktop Dropdown Menus */}
        <div className="max-lg:hidden absolute top-[130px] left-0 w-full flex justify-center">
          <div
            className={`
              text-black w-full transition-all duration-500 ease-in-out transform
              ${isMenuVisible
                ? "opacity-100 translate-y-0 pointer-events-auto"
                : "opacity-0 -translate-y-4 pointer-events-none"
              }
            `}
          >
            {activeMenu === "Solutions" && (
              <SolutionsMenu data={solutionsMenuData} />
            )}
            {activeMenu === "Industries" && (
              <IndustriesMenu data={industriesMenuData} />
            )}
            {activeMenu === "Partners" && (
              <PartnersMenu data={partnersMenuData} />
            )}
            {activeMenu === "Insights" && <div>INSIGHTS</div>}
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed h-screen w-screen bg-[#062A45] inset-0 z-50 flex flex-col text-white transform transition-transform duration-300 ${isOpenMenu ? "translate-x-0" : "translate-x-[3000px]"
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
              className={`px-[38px] absolute inset-0 flex flex-col gap-y-6 text-3xl transition-opacity duration-300 ${activeSubMenu ? "opacity-0 pointer-events-none" : "opacity-100"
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

      {/* HERO SECTION - MOBILE */}
      {isMobile ? (
        <section ref={wrapperRef} className="">
          <div className="h-[800px] max-h-screen flex items-center justify-center">
            <div ref={textRef} className="z-50">
              <div className="absolute top-[40%] left-1/2 w-full transform -translate-x-1/2 -translate-y-1/2 text-center text-white z-[900] px-[10vw] leading-tight">
                <h2 className="text-[8vw] lg:text-[72px] lg:leading-[85px] lg:max-w-[1000px] mx-auto text-white font-[300] m-0">
                  {currentData.heroSection.fields.heading}
                </h2>
              </div>
              <div className="absolute bottom-8 left-1/2 w-full mx-auto text-center transform -translate-x-1/2">
                <button className="relative bg-white flex gap-x-4 items-center font-light mx-auto justify-center gap-2 text-black border-none py-2 px-8 w-[90%] max-w-[250px] rounded-full text-base cursor-pointer overflow-hidden group">
                  <div className="absolute inset-0 bg-[#DEE9EC] bg-opacity-30 transform -translate-x-full skew-x-[-18deg] w-[100%] transition-transform duration-1000 ease-out group-hover:translate-x-[0%]"></div>
                  <span className="relative z-10">
                    {currentData.heroSection.fields.button}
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

            <div
              ref={mottoRef}
              className="absolute bottom-0 h-auto px-8 py-4 border"
            >
              <p className="text-[24px] font-light leading-tight">
                {currentData.hero2ndSection.fields.heading}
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
                src="/assets/videos/OpsGuru-BigBrain_full-loop_v1.mp4"
              />
            </div>
          </div>
        </section>
      ) : (
        /* HERO SECTION - DESKTOP */
        <section ref={wrapperRefDesktop} className="">
          <div className="h-[800px] max-h-screen  flex items-center justify-center">
            <div ref={textRef} className="z-50">
              <div className="absolute top-[40%] left-1/2 w-full transform -translate-x-1/2 -translate-y-1/2 text-center text-white z-[900] px-[10vw] leading-tight">
                <h2 className="text-[8vw] lg:text-[72px] lg:leading-[85px] lg:max-w-[1000px] mx-auto text-white font-[300] m-0">
                  {currentData.heroSection.fields.heading}
                </h2>
              </div>
              <div className="absolute bottom-8 left-1/2 w-full mx-auto text-center transform -translate-x-1/2">
                <button className="relative bg-white flex gap-x-4 items-center font-light mx-auto justify-center gap-2 text-black border-none py-2 px-8 w-[90%] max-w-[250px] rounded-full text-base cursor-pointer overflow-hidden group">
                  <div className="absolute inset-0 bg-[#DEE9EC] bg-opacity-30 transform -translate-x-full skew-x-[-18deg] w-[100%] transition-transform duration-1000 ease-out group-hover:translate-x-[0%]"></div>
                  <span className="relative z-10">
                    {currentData.heroSection.fields.button}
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

            <div
              ref={mottoRefDesktop}
              className="absolute top-1/2 -translate-y-1/2 left-[40%] -translate-x-1/2 h-auto px-8 py-4 border"
            >
              <p className="text-[2.5vw] xl:text-[40px] font-light leading-tight max-w-[500px] xl:max-w-[790px]">
                {currentData.hero2ndSection.fields.heading}
              </p>
            </div>
            <div
              ref={svgRefDesktop}
              style={{
                maskImage: "url(/assets/images/logo-mask-optimized.svg)",
                maskSize: "4520px 7520px",
                maskRepeat: "no-repeat",
                WebkitMaskImage: "url(/assets/images/logo-mask-optimized.svg)",
                WebkitMaskSize: "4520px 7520px",
                maskPosition: "center 68%",
              }}
              className="relative w-full h-full select-none z-10"
            >
              <video
                className="w-full h-full object-cover absolute"
                autoPlay
                loop
                muted
                playsInline
                src="/assets/videos/OpsGuru-BigBrain_full-loop_v1.mp4"
              />
            </div>
          </div>
        </section>
      )}

      {/* SOLUTIONS */}
      <section className="text-black bg-[#DEE9EC] p-8 pt-32 rounded-[2rem] lg:rounded-[0] h-full shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)] lg:h-[700px] lg:bg-[#DEE9EC]">
        <div className="flex flex-col gap-y-8 lg:flex-row lg:gap-x-8 max-w-[1484px] mx-auto">
          {currentData.solutionsSection.fields.childItems.map((item, index) => (
            <div
              key={index}
              className="lg:w-1/4 p-8 border bg-white shadow-lg rounded-[1rem] w-full h-full lg:h-[456px] flex flex-col hover:translate-y-[-4px] transition-all duration-300 justify-between"
            >
              <div>
                <Image
                  src={`https:${item.fields.icon.fields.file.url}`}
                  alt="Star Icon"
                  width={136}
                  height={136}
                  className="lg:mb-4 w-[68px] lg:w-[48px] h-[68px] lg:h-[48px] object-contain"
                />
                <p className="font-[300] text-[29px] lg:text-[22px] xl:text-[29px] leading-tight mt-4">
                  {item.fields.heading}
                </p>
                <p className="mt-4 lg:text-[14px] xl:text-[16px]">{item.fields.description}</p>
              </div>
              <Link
                href={item.fields.url}
                className="group flex items-center gap-2 ml-auto"
              >
                {item.fields.ctaText}
                <Image
                  src="/assets/images/arrow-right.png"
                  alt="Arrow Right"
                  width={24}
                  height={24}
                  className="group-hover:translate-x-1 transition-transform duration-300 w-[16px] h-[16px]"
                />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* TRUSTED BRANDS DESKTOP */}
      <section className="text-black flex flex-col items-center pt-[90px] justify-center h-[402px] bg-white">
        <div className="text-[20px] px-8 lg:text-[40px] font-[300] mb-4">
          {currentData.trustedBrandsSection.fields.heading}
        </div>

        <div className="relative w-full overflow-hidden">
          {/* The infinite row */}
          <div className="h-[200px] items-center flex gap-x-[80px] w-max animate-marquee">
            {/* Block 1 */}
            <div className="flex items-center gap-x-[80px]">
              {currentData.trustedBrandsSection.fields.childItems.map(
                (item, index) => (
                  <Link href={item.fields.url} key={index}>
                    <Image
                      src={`https:${item.fields.icon.fields.file.url}`}
                      alt={item.fields.url}
                      width={136}
                      height={136}
                      className="w-auto h-auto min-w-[100px] object-contain"
                    />
                  </Link>
                )
              )}
            </div>

            {/* Block 2 */}
            <div className="flex items-center gap-x-[80px]">
              {currentData.trustedBrandsSection.fields.childItems.map(
                (item, index) => (
                  <Link href={item.fields.url} key={`duplicate-${index}`}>
                    <Image
                      src={`https:${item.fields.icon.fields.file.url}`}
                      alt={item.fields.url}
                      width={136}
                      height={136}
                      className="w-auto h-auto min-w-[100px] object-contain"
                    />
                  </Link>
                )
              )}
            </div>

            <div className="flex items-center gap-x-[80px]">
              {currentData.trustedBrandsSection.fields.childItems.map(
                (item, index) => (
                  <Link href={item.fields.url} key={`duplicate2nd-${index}`}>
                    <Image
                      src={`https:${item.fields.icon.fields.file.url}`}
                      alt={item.fields.url}
                      width={136}
                      height={136}
                      className="w-auto h-auto min-w-[100px] object-contain"
                    />
                  </Link>
                )
              )}
            </div>
          </div>

          {/* LEFT fade */}
          <div className="absolute top-0 left-0 h-full w-[60px] md:w-[120px] lg:w-[300px] pointer-events-none fade-left" />

          {/* RIGHT fade */}
          <div className="absolute top-0 right-0 h-full w-[60px] md:w-[120px] lg:w-[300px] pointer-events-none fade-right" />
        </div>
      </section>

      {/* AWS AWARD DESKTOP */}
      <section className="text-black max-lg:hidden py-[100px] bg-white p-8 h-full">
        <div
          className="flex items-center justify-center pl-[8%] gap-x-[130px] relative w-full h-[662px] bg-center bg-no-repeat overflow-hidden"
          style={{
            backgroundImage:
              'url("/assets/images/regional-award-outline-desktop.png")',
            backgroundSize: '100% 662px'
          }}
        >
          <div className="flex flex-col items-start gap-y-[38px] max-w-[624px]">
            <div className="lg:text-[48px] xl:text-[60px] leading-[100%] font-[300]">
              {currentData.awsAwardSection.fields.heading}
              <br className="max-xl:hidden" />{' '}
              <span className="text-[#217598] font-extrabold">
                {currentData.awsAwardSection.fields.subheading}
              </span>
            </div>

            <div className="lg:text-[16px] xl:text-[20px] leading-[140%] font-[400]">
              {currentData.awsAwardSection.fields.description}
              <br />
              <br />
              {currentData.awsAwardSection.fields.subdescription}
            </div>

            <Link
              href={currentData.awsAwardSection.fields.url}
              className="group flex items-center gap-2 text-[#217598]"
            >
              {currentData.awsAwardSection.fields.button}
              <Image
                src="/assets/images/arrow-right-blue.png"
                alt="Arrow Right"
                width={24}
                height={24}
                className="group-hover:translate-x-1 transition-transform duration-300 w-[16px] h-[16px]"
              />
            </Link>
          </div>

          <Image
            src={`https:${currentData.awsAwardSection.fields.media.fields.file.url}`}
            alt="AWS Award Icon"
            width={415}
            height={415}
            className=""
          />
        </div>
      </section>

      {/* AWS AWARD MOBILE */}
      <section className="lg:hidden bg-white p-8 rounded-[2rem] h-full shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)]">
        <div
          className="relative w-full h-full bg-cover bg-center bg-no-repeat rounded-[1rem] overflow-hidden"
          style={{
            backgroundImage: 'url("/assets/images/regional-award-outline.png")',
            aspectRatio: "338 / 848",
            maxWidth: "350px",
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

      {/* AWS PARTNER MOBILE */}
      <section className="lg:hidden bg-[#f8fbfb] p-8 rounded-t-[2rem] h-full shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)]">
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

      {/* AWS PARTNER DESKTOP */}
      <section className=" mx-auto text-center max-lg:hidden bg-[#f8fbfb] h-full lg:h-[800px] flex flex-col items-center justify-center">
        <div className="max-w-[1484px] px-8 flex flex-col items-center justify-center">
          <div className="text-[60px] leading-[100%] text-[#217598] max-w-[520px] mb-8">
            {currentData.awsPartnerSection.fields.heading}
          </div>

          <div className="text-[20px] leading-[140%] max-w-[520px] mb-[114px]">
            {currentData.awsPartnerSection.fields.subheading}
          </div>

          <div className="w-full gap-x-[90px] flex justify-between items-center">
            {currentData.awsPartnerSection.fields.childItems.map((item, index) => (
              <Image
                src={`https:${item.fields.media.fields.file.url}`}
                alt={currentData.awsPartnerSection.fields.heading}
                width={172}
                height={172}
                className="w-full max-w-[calc(100%/6_-_75px)] h-auto aspect-square"
                key={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/*CLOUD NATIVE MOBILE*/}
      <section className="text-black md:hidden bg-white p-8 rounded-[2rem] h-full shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)]">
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
              {currentData.applicationAcceleratorSection.fields.heading}
            </p>
            <p className="mt-4 text-black font-bold">
              {currentData.applicationAcceleratorSection.fields.subheading}
            </p>
            <p className="mt-4 text-black">
              {currentData.applicationAcceleratorSection.fields.description}
            </p>
            <p className="mt-4 text-black">
              {currentData.applicationAcceleratorSection.fields.subdescription}
            </p>
          </div>
        </div>
      </section>

      {/*CLOUD NATIVE DESKTOP*/}
      <section className="text-black max-md:hidden bg-white px-8  pt-[164px] pb-[140px] flex items-center">
        <div className="max-w-[1784px] h-[662px] flex items-center space-x-[38px] px-[32px] lg:px-[110px] xl:px-[150px] mx-auto">
          <div className="flex flex-col items-start space-y-8 w-1/2 max-w-[414px]">
            <Image
              src={`https:${currentData.applicationAcceleratorSection.fields.media.fields.file.url}`}
              alt={currentData.applicationAcceleratorSection.fields.heading}
              width={66}
              height={66}
              className="w-[40px] h-[55px]"
            />

            <div className="text-[40px] leading-[40px] text-[#219880] font-[300] max-w-[405px]">
              {currentData.applicationAcceleratorSection.fields.heading}
            </div>

            <div className="text-[18px] leading-[140%]">
              {currentData.applicationAcceleratorSection.fields.description}
            </div>

            <Link
              href={currentData.applicationAcceleratorSection.fields.url}
              className="group flex items-center gap-2"
            >
              {currentData.applicationAcceleratorSection.fields.button}
              <Image
                src="/assets/images/arrow-right.png"
                alt="Arrow Right"
                width={24}
                height={24}
                className="group-hover:translate-x-1 transition-transform duration-300 w-[16px] h-[16px]"
              />
            </Link>
          </div>

          <Image
            src={`https:${currentData.applicationAcceleratorSection.fields.banner.fields.file.url}`}
            alt={currentData.applicationAcceleratorSection.fields.heading}
            width={400}
            height={460}
            className="w-auto h-[440px] translate-x-[70px]"
          />
        </div>
      </section>

      {/*CHATBOT ACCELERATOR MOBILE*/}
      <section className="text-black md:hidden bg-white p-8 rounded-[2rem] h-full shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)]">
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
              {currentData.genAiChatbotSection.fields.heading}
            </p>
            <p className="mt-4 text-black font-bold">
              {currentData.genAiChatbotSection.fields.subheading}
            </p>
            <p className="mt-4 text-black">
              {currentData.genAiChatbotSection.fields.description}
            </p>
            <p className="mt-4 text-black">
              {currentData.genAiChatbotSection.fields.subdescription}
            </p>
          </div>
        </div>
      </section>

      {/*CHATBOT ACCELERATOR DESKTOP*/}
      <section className="text-black max-md:hidden bg-white px-8 pb-[140px] flex items-center">
        <div className="max-w-[1784px] flex items-center h-[662px] space-x-[76px] px-[32px] lg:px-[110px] xl:px-[150px] mx-auto">
          <div className="flex flex-col items-start space-y-8 w-1/2 max-w-[414px]">
            <Image
              src={`https:${currentData.genAiChatbotSection.fields.media.fields.file.url}`}
              alt={currentData.genAiChatbotSection.fields.heading}
              width={66}
              height={66}
              className="w-[45px] h-[45px]"
            />

            <div className="text-[40px] leading-[40px] text-[#217598] font-[300] max-w-[405px]">
              {currentData.genAiChatbotSection.fields.heading}
            </div>

            <div className="text-[18px] leading-[140%]">
              {currentData.genAiChatbotSection.fields.description}
            </div>

            <Link
              href={currentData.genAiChatbotSection.fields.url}
              className="group flex items-center gap-2"
            >
              {currentData.genAiChatbotSection.fields.button}
              <Image
                src="/assets/images/arrow-right.png"
                alt="Arrow Right"
                width={24}
                height={24}
                className="group-hover:translate-x-1 transition-transform duration-300 w-[16px] h-[16px]"
              />
            </Link>
          </div>

          <Image
            src={`https:${currentData.genAiChatbotSection.fields.banner.fields.file.url}`}
            alt={currentData.genAiChatbotSection.fields.heading}
            width={380}
            height={440}
            className="w-auto h-[440px] lg:translate-x-[70px]"
          />
        </div>
      </section>

      {/* CUSTOMER RATING DESKTOP */}
      <section className="text-black max-lg:hidden bg-white px-8 pb-[140px] flex items-center">
        <div
          className="max-w-[1244px] border-2 border-[#9E9E9E] rounded-[32px] h-[660px] xl:h-[764px] flex items-center space-x-[76px] px-[110px] xl:px-[150px] mx-auto"
          style={{
            boxShadow: "0px 5px 16px -3px rgba(0, 0, 0, 0.1)",
          }}
        >
          <Image
            src={`https:${currentData.customerRatingSection.fields.banner.fields.file.url}`}
            alt={currentData.customerRatingSection.fields.heading}
            width={380}
            height={440}
            className="w-auto h-[390px] xl:h-[456px] mt-[24px]"
          />

          <div className="flex flex-col items-start space-y-8 w-1/2 max-w-[442px]">
            <Image
              src={`https:${currentData.customerRatingSection.fields.media.fields.file.url}`}
              alt={currentData.customerRatingSection.fields.heading}
              width={66}
              height={66}
              className="w-[65px] h-[65px]"
            />

            <div className="text-[36px] leading-[36px] text-[#217598] font-[300] max-w-[300px]">
              {currentData.customerRatingSection.fields.heading}
            </div>

            <div className="text-[18px] leading-[140%]">
              {currentData.customerRatingSection.fields.description}
              <br />
              <br />
              {currentData.customerRatingSection.fields.subdescription}
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION MOBILE */}
      <section className="text-black lg:hidden bg-white flex flex-col gap-y-8 p-8 py-32 rounded-[2rem] h-full shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)]">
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
            <p className="font-normal text-[29px] text-[#217598] leading-tight">
              {currentData.customerRatingSection.fields.heading}
            </p>
            <p className="mt-8">
              {currentData.customerRatingSection.fields.description}
            </p>
            <p className="mt-4">
              {currentData.customerRatingSection.fields.subdescription}
            </p>
          </div>
        </div>

        <div className="p-8  bg-white shadow-lg rounded-[1rem] w-full h-full flex flex-col gap-y-8">
          <Image
            src={`https:${currentData.benefitsSection.fields.media.fields.file.url}`}
            alt="Star Icon"
            width={136}
            height={136}
            className="w-[40px] h-[40px] object-cover"
          />

          <p className="font-normal text-[29px] text-[#217598] leading-tight">
            {currentData.benefitsSection.fields.heading}
          </p>
          <p className="">
            {currentData.benefitsSection.fields.description}
          </p>
        </div>

        <div className="p-8 bg-white shadow-lg rounded-[1rem] w-full h-full flex gap-x-8">
          <Image
            src={`https:${currentData.benefitsSection.fields.childItems[0].fields.icon.fields.file.url}`}
            alt="Star Icon"
            width={136}
            height={136}
            className="w-[32px] h-[32px] object-cover"
          />
          <div>
            <p className="font-bold text-[16px]">
              {currentData.benefitsSection.fields.childItems[0].fields.heading}
            </p>
            <p className="mt-4">
              {
                currentData.benefitsSection.fields.childItems[0].fields
                  .description
              }
            </p>
          </div>
        </div>
        <div
          className="p-8 shadow-lg rounded-[1rem] w-full h-full flex gap-x-8"
          style={{
            backgroundColor: "rgba(222, 233, 236, 0.5)",
          }}
        >
          <Image
            src={`https:${currentData.benefitsSection.fields.childItems[1].fields.icon.fields.file.url}`}
            alt="Star Icon"
            width={136}
            height={136}
            className="w-[32px] h-[32px] object-cover"
          />
          <div>
            <p className="font-bold text-[16px]">
              {currentData.benefitsSection.fields.childItems[1].fields.heading}
            </p>
            <p className="mt-4">
              {
                currentData.benefitsSection.fields.childItems[1].fields
                  .description
              }
            </p>
          </div>
        </div>
        <div
          className="p-8 shadow-lg rounded-[1rem] w-full h-full flex gap-x-8"
          style={{
            backgroundColor: "rgba(222, 233, 236, 1)",
          }}
        >
          <Image
            src={`https:${currentData.benefitsSection.fields.childItems[2].fields.icon.fields.file.url}`}
            alt="Star Icon"
            width={136}
            height={136}
            className="w-[32px] h-[32px] object-cover"
          />
          <div>
            <p className="font-bold text-[16px]">
              {currentData.benefitsSection.fields.childItems[2].fields.heading}
            </p>
            <p className="mt-4">
              {
                currentData.benefitsSection.fields.childItems[2].fields
                  .description
              }
            </p>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION DESKTOP */}
      <BenefitsSection benefitsData={currentData.benefitsSection} />

      <section className="lg:flex lg:items-center lg:h-[700px] bg-[#F8FBFB] rounded-[2rem] lg:rounded-[0] shadow-[0px_-20px_5px_-5px_rgba(0,0,0,0.05)] lg:shadow-[none] overflow-hidden py-16 lg:py-0">
        <TestimonialCarousel data={currentData.partnersSection} />
      </section>

      <section
        ref={reverseWrapperRef}
        className="relative"
      >
        <div className="h-screen  max-h-screen flex items-center justify-center">
          <div ref={reverseTextRef} className="z-50">
            <div className="absolute top-[40%] left-1/2 w-full transform -translate-x-1/2 -translate-y-1/2 text-center text-white z-[900] px-[10vw] leading-tight">
              <h2 className="text-[8vw] lg:text-[72px] lg:max-w-[1100px] mx-auto text-white font-[300] m-0 leading-tight">
                {currentData.connectSection.fields.heading}
              </h2>
            </div>
            <div className="absolute bottom-8 left-1/2 w-full mx-auto text-center transform -translate-x-1/2">
              <button className="relative bg-transparent border border-white flex gap-x-4 items-center font-light mx-auto justify-center gap-2 text-white  py-2 px-8 w-[90%] max-w-[250px] rounded-full text-base cursor-pointer overflow-hidden group">
                <div className="absolute inset-0 bg-[#DEE9EC] bg-opacity-30  transform -translate-x-full skew-x-[-18deg] w-[100%] transition-transform duration-1000 ease-out group-hover:translate-x-[0%]"></div>
                <span className="relative z-10">
                  {currentData.connectSection.fields.button}
                </span>
                <Image
                  src="/assets/images/arrow-right-white.png"
                  alt="Arrow Right"
                  width={24}
                  height={24}
                  className="relative z-10 transition-transform duration-300 w-[16px] h-[16px]"
                />
              </button>
            </div>
          </div>
          <div
            ref={reverseSvgRef}
            style={{
              maskImage: "url(/assets/images/logo-mask-optimized.svg)",
              maskSize: "4520px 7520px",
              maskRepeat: "no-repeat",
              WebkitMaskImage: "url(/assets/images/logo-mask-optimized.svg)",
              WebkitMaskSize: "4520px 7520px",
              maskPosition: "center 68%",
            }}
            className="relative w-full h-full select-none z-10"
          >
            <video
              className="w-full h-full object-cover absolute"
              autoPlay
              loop
              muted
              playsInline
              src="/assets/videos/OpsGuru-BigBrain_full-loop_v1.mp4"
            />
          </div>
        </div>
      </section>

      {/* <ContactModal
        isOpen={isModalOpen}
        contactData={contactData}
        onClose={() => setIsModalOpen(false)}
      /> */}
    </>
  );
}
