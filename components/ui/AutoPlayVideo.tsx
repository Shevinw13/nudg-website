"use client";

import { useEffect, useRef } from "react";

interface AutoPlayVideoProps {
  src: string;
  poster: string;
  label: string;
  className?: string;
}

// Muted, looping video that only loads and plays while it's on screen.
// preload="none" keeps it from costing page weight until the visitor scrolls to it.
export function AutoPlayVideo({ src, poster, label, className = "" }: AutoPlayVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return; // respect the setting: show the poster, play only on tap

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            /* autoplay blocked: controls remain available */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      controls
      controlsList="nodownload noplaybackrate"
      disablePictureInPicture
      aria-label={label}
    />
  );
}
