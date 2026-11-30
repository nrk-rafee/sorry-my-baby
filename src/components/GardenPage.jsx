
"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

const VIDEO_URL =
  "https://raw.githubusercontent.com/mishratanya2311/flower2_python/main/sakura_3d_botanical_animation.mp4";

export default function SakuraGardenPage() {
  const [rotation, setRotation] = useState(0);
  const [playing, setPlaying] = useState(true);
  const drag = useRef(null);
  const videoRef = useRef(null);

  const startDrag = (e) => {
    drag.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const moveDrag = (e) => {
    if (drag.current === null) return;

    const delta = e.clientX - drag.current;
    setRotation((v) => v + delta * 0.8);
    drag.current = e.clientX;
  };

  const stopDrag = () => {
    drag.current = null;
  };

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <main
      className="relative min-h-screen w-full overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(ellipse at center, #35004f 0%, #180021 58%, #08000e 100%)",
        touchAction: "none"
      }}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
    >
      <div className="absolute top-[6%] left-7 z-20">
        <h1 className="text-lg font-semibold tracking-[.18em] text-pink-100">
          PRUNUS SERRULATA
        </h1>
        <p className="mt-2 text-[9px] tracking-[.2em] text-pink-200/60">
          3D BOTANICAL RECONSTRUCTION // SAKURA
        </p>
        <div className="mt-3 h-px w-48 bg-pink-300/40" />
      </div>

      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          perspective: 1100,
          transformStyle: "preserve-3d"
        }}
      >
        <motion.div
          className="w-full h-full flex items-center justify-center"
          animate={{ rotateY: rotation }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <video
            ref={videoRef}
            src={VIDEO_URL}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="w-full h-full object-contain"
            style={{
              filter: "drop-shadow(0 0 28px rgba(183,65,255,.3))"
            }}
          />
        </motion.div>
      </motion.div>

      <div className="absolute bottom-[5%] left-0 right-0 z-20 px-7 text-center pointer-events-none">
        <p className="text-[10px] tracking-widest text-pink-200/80">
          STAGE 05 // COMPLETE SAKURA BLOOM
        </p>

        <div className="mt-3 h-[2px] bg-purple-900/80 overflow-hidden">
          <motion.div
            className="h-full bg-pink-200"
            animate={{ width: playing ? ["0%", "100%"] : "0%" }}
            transition={{
              duration: 18,
              repeat: playing ? Infinity : 0,
              ease: "linear"
            }}
          />
        </div>

        <p className="mt-4 text-sm italic text-pink-100">
          Every little flower carries a beautiful memory. ✨
        </p>

        <p className="mt-3 text-[9px] tracking-widest text-pink-200/70">
          DRAG LEFT OR RIGHT TO ROTATE VIEW
        </p>

        <p className="mt-2 text-[9px] text-pink-200/50">
          CINEMATIC BOTANICAL SHOWCASE
        </p>
      </div>

      <button
        type="button"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={toggleVideo}
        className="absolute top-5 right-5 z-30 rounded-full border border-pink-300/40 bg-purple-950/80 px-4 py-3 text-sm text-pink-100"
      >
        {playing ? "Ⅱ Pause" : "▶ Play"}
      </button>
    </main>
  );
}
