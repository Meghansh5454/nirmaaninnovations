import { useEffect, useRef, useState, useCallback } from "react";
import { motion, EASE } from "@/lib/motion";

// Global lifecycle flags for client-side navigation within the current page load
let hasCompletedGlobally = false;
let isAnimatingOut = false;

// Clear any persistent storage keys from previous builds so loader comes on each refresh
if (typeof window !== "undefined") {
  try {
    localStorage.removeItem("nirmaan_preloader_seen");
    sessionStorage.removeItem("nirmaan_preloader_seen");
  } catch {
    // Ignore
  }
}

export function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [removed, setRemoved] = useState(() => hasCompletedGlobally);

  const handleComplete = useCallback(() => {
    if (isAnimatingOut || hasCompletedGlobally) return;
    isAnimatingOut = true;
    hasCompletedGlobally = true;

    // Restore page scrolling
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }

    // Signal hero and other components to start their entrance animations
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("nirmaan:preloader-complete"));
    }

    const { gsap } = motion();
    if (containerRef.current) {
      gsap.to(containerRef.current, {
        yPercent: -100,
        duration: 0.85,
        ease: EASE.cinematic,
        onComplete: () => {
          if (videoRef.current) {
            try {
              videoRef.current.pause();
            } catch {
              // Ignore
            }
          }
          setRemoved(true);
        },
      });
    } else {
      setRemoved(true);
    }
  }, []);

  useEffect(() => {
    // If already completed in this client-side session (SPA route transitions), remove immediately
    if (hasCompletedGlobally) {
      setRemoved(true);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("nirmaan:preloader-complete"));
      }
      return;
    }

    // Lock scrolling while loading
    if (typeof document !== "undefined") {
      document.body.style.overflow = "hidden";
    }

    const video = videoRef.current;
    if (video) {
      // Ensure cross-browser mobile & laptop compatibility
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute("playsinline", "true");
      video.setAttribute("webkit-playsinline", "true");

      const handleTimeUpdate = () => {
        if (video.duration && !isNaN(video.duration)) {
          const pct = Math.min(
            100,
            Math.max(0, (video.currentTime / video.duration) * 100)
          );
          setProgress(pct);
        }
      };

      const handleVideoEnded = () => {
        setProgress(100);
        handleComplete();
      };

      video.addEventListener("timeupdate", handleTimeUpdate);
      video.addEventListener("ended", handleVideoEnded);

      // Play video with autoplay restriction handling
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If browser policy blocks autoplay, finish gracefully
        });
      }

      // Safety timeout: in case video stalls or fails to trigger ended event on poor connections
      const safetyTimer = setTimeout(() => {
        setProgress(100);
        handleComplete();
      }, 4500);

      return () => {
        video.removeEventListener("timeupdate", handleTimeUpdate);
        video.removeEventListener("ended", handleVideoEnded);
        clearTimeout(safetyTimer);
        if (typeof document !== "undefined") {
          document.body.style.overflow = "";
        }
      };
    } else {
      handleComplete();
      return undefined;
    }
  }, [handleComplete]);

  if (removed) return null;

  return (
    <div
      ref={containerRef}
      id="nirmaan-preloader"
      className="fixed inset-0 z-[99999] flex size-full items-center justify-center bg-white will-change-transform select-none overflow-hidden touch-none"
    >
      {/* Full-Screen Video Loader displaying full animation */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        loop={false}
        preload="auto"
        onEnded={handleComplete}
        className="size-full max-h-screen max-w-full object-contain"
      >
        <source src="/nirmaan-loader.mp4" type="video/mp4" />
      </video>

      {/* Dynamic progress line tracking actual video playback */}
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-black/5">
        <div
          className="h-full bg-gradient-to-r from-[#F7941D] via-[#EE851A] to-[#F7941D] transition-all duration-150 ease-out"
          style={{
            width: `${Math.max(5, progress)}%`,
          }}
        />
      </div>
    </div>
  );
}
