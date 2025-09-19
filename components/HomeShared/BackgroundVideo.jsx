// components/HomeShared/BackgroundVideo.jsx
"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Top video plays by default.
 * From the start of Awards → through CTA we fade to the bottom video (/assets/videos/mask.mp4).
 * We switch back after CTA.
 */
export default function BackgroundVideo() {
  const [useBottom, setUseBottom] = useState(false);

  const topRef = useRef(null);
  const bottomRef = useRef(null);

  // Range-based switching using two tiny markers in the page:
  // #video-switch-awards (start of Awards) and #video-switch-cta-end (right after CTA).
  useEffect(() => {
    let raf = null;

    const update = () => {
      raf = null;

      const start = document.getElementById("video-switch-awards");
      const end = document.getElementById("video-switch-cta-end");

      // If both start/end markers exist, use range logic
      if (start && end) {
        const threshold = window.innerHeight * 0.4; // ~40% from top
        const sTop = start.getBoundingClientRect().top;
        const eTop = end.getBoundingClientRect().top;
        const insideRange = sTop <= threshold && eTop > threshold;
        setUseBottom(insideRange);
        return;
      }

      // Fallback: support single legacy marker (#video-switch)
      const legacy = document.getElementById("video-switch");
      if (legacy) {
        const threshold = window.innerHeight * 0.4;
        setUseBottom(legacy.getBoundingClientRect().top <= threshold);
      }
    };

    const onScroll = () => {
      if (raf == null) raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Play/pause whichever video is active
  useEffect(() => {
    const top = topRef.current;
    const bot = bottomRef.current;
    if (!top || !bot) return;

    const playVideo = async (video) => {
      try {
        await video.play();
      } catch (error) {
        // Silently catch autoplay errors (e.g., browser power-saving, user interaction required)
        // This prevents "AbortError: The play() request was interrupted" from appearing in console
        if (error.name !== 'AbortError') {
          console.error('Video playback error:', error);
        }
      }
    };

    if (useBottom) {
      if (bot.play) playVideo(bot);
      top.pause?.();
    } else {
      if (top.play) playVideo(top);
      bot.pause?.();
    }
  }, [useBottom]);

  return (
    <div className="fixed inset-0 -z-10 w-full h-full overflow-hidden">
      {/* Top video (default) */}
      <video
        ref={topRef}
        autoPlay
        loop
        muted
        playsInline
        onError={(e) => {
          // Silently handle video loading/playback errors
          console.warn('Top video error:', e.target.error);
        }}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
          useBottom ? "opacity-0" : "opacity-100"
        }`}
      >
        <source
          src="/assets/videos/OpsGuru-BigBrain_full-loop_v1.mp4"
          type="video/mp4"
        />
      </video>

      {/* Bottom video (Awards → CTA) */}
      <video
        ref={bottomRef}
        autoPlay
        loop
        muted
        playsInline
        onError={(e) => {
          // Silently handle video loading/playback errors
          console.warn('Bottom video error:', e.target.error);
        }}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
          useBottom ? "opacity-100" : "opacity-0"
        }`}
      >
        <source src="/assets/videos/mask.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
