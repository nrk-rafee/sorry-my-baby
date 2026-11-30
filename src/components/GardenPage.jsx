
"use client";

import { useRef } from "react";

const VIDEO_URL =
  "https://raw.githubusercontent.com/mishratanya2311/flower2_python/main/sakura_3d_botanical_animation.mp4";

// ফুল ফোটার পরের অংশ
const LOOP_START = 7.0;
const LOOP_END = 9.65;

export default function SakuraGardenPage() {
  const videoRef = useRef(null);

  const handleTimeUpdate = (e) => {
    const video = e.currentTarget;

    // ফুল ফোটা শেষ হলে শুধু শেষের অ্যানিমেশন রিপিট হবে
    if (video.currentTime >= LOOP_END) {
      video.currentTime = LOOP_START;

      video.play().catch(() => {});
    }
  };

  const handleEnded = (e) => {
    // Safety fallback
    const video = e.currentTarget;
    video.currentTime = LOOP_START;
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
      {/* Sakura Flower Animation */}
      <div className="absolute inset-0 overflow-hidden flex items-center justify-center">
        <video
          ref={videoRef}
          src={VIDEO_URL}
          autoPlay
          muted
          playsInline
          preload="auto"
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
