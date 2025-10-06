// components/HomeShared/BackgroundVideo.jsx
"use client";

import { useEffect, useRef, useState } from "react";

export default function BackgroundVideo() {
  // Nudge if loops are offset (try 0.06 / -0.08 if needed)
  const SYNC_OFFSET_S = 0.00;

  const [showBottom, setShowBottom] = useState(false); // which video is on screen
  const [wantBottom, setWantBottom] = useState(false); // target from scroll
  const [fixedHeight, setFixedHeight] = useState('100vh'); // fixed height to prevent mobile scaling

  const topRef = useRef(null);
  const bottomRef = useRef(null);

  // Set fixed height on mount to prevent mobile browser UI changes from affecting video
  useEffect(() => {
    const setInitialHeight = () => {
      // Wait a bit to get the true viewport height after any initial browser UI adjustments
      setTimeout(() => {
        // Use 100vh as CSS fallback, but override with JavaScript for mobile
        const vh = window.innerHeight;
        // Add more extra height to ensure complete coverage when URL bar is hidden
        const extraHeight = Math.min(vh * 0.15, 150); // 15% extra or 150px max
        setFixedHeight(`${vh + extraHeight}px`);
      }, 200);
    };
    
    setInitialHeight();
    
    // Optional: Update height only on orientation change, not on scroll
    const handleOrientationChange = () => {
      setTimeout(setInitialHeight, 300); // Longer delay for orientation change
    };
    
    window.addEventListener('orientationchange', handleOrientationChange);
    
    return () => {
      window.removeEventListener('orientationchange', handleOrientationChange);
    };
  }, []);

  // --- TARGET STATE: watch a single sentinel #video-switch ---
  useEffect(() => {
    const sentinel = document.getElementById("video-switch");
    if (!sentinel) {
      // If the marker is missing, don't switch (stay on top video).
      return;
    }

    // Trigger when the marker crosses ~50% of viewport height + 200px higher
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        const top = e.boundingClientRect.top;
        const thresholdY = window.innerHeight * 0.5 + 200;
        
        // Switch to bottom video when scrolling down past threshold
        // Switch back to top video when scrolling up past threshold
        setWantBottom(top <= thresholdY);
      },
      { root: null, threshold: [0, 0.01, 0.1] }
    );

    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  // --- keep both videos playing (don’t restart) ---
  useEffect(() => {
    const vids = [topRef.current, bottomRef.current].filter(Boolean);
    const play = (v) => v?.play?.().catch(() => {});
    const kick = () => vids.forEach(play);
    kick();
    document.addEventListener("touchstart", kick, { once: true, passive: true });
    document.addEventListener("click", kick, { once: true });
    return () => {
      document.removeEventListener("touchstart", kick);
      document.removeEventListener("click", kick);
    };
  }, []);

  // --- frame-accurate flip with temporal sync; uses opacity (instant), no fade ---
  useEffect(() => {
    if (wantBottom === showBottom) return;
    const a = topRef.current;
    const b = bottomRef.current;
    if (!a || !b) return;

    const visible = showBottom ? b : a;
    const incoming = showBottom ? a : b;

    const alignOnce = () => {
      try {
        if (Number.isFinite(visible.currentTime) && incoming.duration > 0) {
          const t = (visible.currentTime + SYNC_OFFSET_S) % incoming.duration;
          if (Math.abs(incoming.currentTime - t) > 0.04) incoming.currentTime = t;
        }
        incoming.playbackRate = visible.playbackRate;
      } catch {}
    };

    let cancelled = false;

    // Properly BIND to the video element; fallback to rAF if RVFC isn't available
    const scheduleNextFrame = (el, cb) => {
      if (typeof el.requestVideoFrameCallback === "function") {
        return el.requestVideoFrameCallback(cb);
      }
      return requestAnimationFrame((ts) => cb(ts, {}));
    };

    const cancelScheduled = (el, handle) => {
      if (typeof el.cancelVideoFrameCallback === "function") {
        try { el.cancelVideoFrameCallback(handle); } catch {}
        return;
      }
      try { cancelAnimationFrame(handle); } catch {}
    };

    alignOnce();
    const handle = scheduleNextFrame(incoming, () => {
      if (cancelled) return;
      alignOnce();                 // final tiny nudge
      setShowBottom(wantBottom);   // instant swap
    });

    return () => {
      cancelled = true;
      cancelScheduled(incoming, handle);
    };
  }, [wantBottom, showBottom]);

  return (
    <div
      className="fixed inset-0 -z-10 w-full overflow-hidden"
      style={{ 
        backgroundColor: "black",
        height: fixedHeight,
        top: 0,
        left: 0,
        right: 0
      }}
    >
      {/* subtle static grain to normalize micro codec/color diffs */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-5 mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.4'/></svg>\")",
          backgroundRepeat: "repeat",
        }}
      />

      {/* TOP video (default) */}
      <video
        ref={topRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        controls={false}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${
          showBottom ? "opacity-0" : "opacity-100"
        }`}
        style={{ 
          backgroundColor: "transparent",
          height: fixedHeight
        }}
      >
        <source src="/assets/videos/OpsGuru-BigBrain_full-loop_v1.mp4" type="video/mp4" />
      </video>

      {/* BOTTOM video (visible after #video-switch) */}
      <video
        ref={bottomRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        controls={false}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${
          showBottom ? "opacity-100" : "opacity-0"
        }`}
        style={{ 
          backgroundColor: "transparent",
          height: fixedHeight
        }}
      >
        <source src="/assets/videos/mask.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
