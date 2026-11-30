
"use client";

import { useRef } from "react";

const VIDEO_URL =
  "https://raw.githubusercontent.com/mishratanya2311/flower2_python/main/sakura_3d_botanical_animation.mp4";

const LOOP_LENGTH = 4.4;

export default function SakuraGardenPage() {
  const videoRef = useRef(null);

  // Start directly from the completed flower reveal
  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;

    video.currentTime = Math.max(
      0,
      video.duration - LOOP_LENGTH
    );

    video.play().catch(() => {});
  };

  // Repeat only the final blooming showcase
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;

    const loopStart = Math.max(
      0,
      video.duration - LOOP_LENGTH
    );

    if (video.currentTime >= video.duration - 0.12) {
      video.currentTime = loopStart;
      video.play().catch(() => {});
    }
  };

  // Backup in case the video reaches its end
  const handleEnded = () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = Math.max(
      0,
      video.duration - LOOP_LENGTH
    );

    video.play().catch(() => {});
  };

  return (
    <main
      className="relative min-h-screen w-full overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at center, #35004f 0%, #180021 58%, #08000e 100%)",
      }}
    >
      {/* Continuous Fully Bloomed Sakura Animation */}
      <div className="absolute inset-0 overflow-hidden flex items-center justify-center">
        <video
          ref={videoRef}
          src={VIDEO_URL}
          autoPlay
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
          className="absolute w-full h-full object-contain"
          style={{
            transform: "scale(1.25)",
            clipPath: "inset(11% 0 10% 0)",
            filter:
              "drop-shadow(0 0 28px rgba(183,65,255,.3))",
          }}
        />
      </div>
    </main>
  );
}
