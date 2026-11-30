
"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const flowers = [
  { x: 135, y: 275, scale: 1.05, delay: 6.2 },
  { x: 265, y: 390, scale: 0.83, delay: 7.4 },
  { x: 145, y: 510, scale: 0.91, delay: 8.4 },
  { x: 270, y: 230, scale: 0.58, delay: 9.1 },
];

function SakuraFlower({ x, y, scale, delay }) {
  const [opened, setOpened] = useState(false);

  return (
    <motion.g
      transform={`translate(${x} ${y}) scale(${scale})`}
      initial={{ opacity: 0, scale: 0.02 }}
      animate={{ opacity: 1, scale: opened ? 1.04 : 1 }}
      transition={{ delay, duration: 1.8, ease: "easeOut" }}
      onAnimationComplete={() => setOpened(true)}
    >
      {/* Five individual sakura petals */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.path
          key={i}
          d="
            M 0 0
            C -20 -28 -66 -48 -63 -91
            C -60 -126 -22 -139 0 -115
            C 22 -139 60 -126 63 -91
            C 66 -48 20 -28 0 0 Z
          "
          transform={`rotate(${i * 72})`}
          initial={{ scale: 0.015, rotate: i * 72 - 30 }}
          animate={{ scale: 1, rotate: i * 72 }}
          transition={{
            delay: delay + 0.25 + i * 0.24,
            duration: 1.65,
            ease: [0.2, 0.8, 0.2, 1],
          }}
          style={{ transformOrigin: "0px 0px" }}
          fill="url(#petalGradient)"
          stroke="#ffd6f0"
          strokeWidth="1.2"
        />
      ))}

      {/* Petal veins */}
      {Array.from({ length: 5 }).map((_, i) => (
        <path
          key={`vein-${i}`}
          d="M 0 0 Q 0 -55 0 -105"
          transform={`rotate(${i * 72})`}
          fill="none"
          stroke="#e5a8ef"
          strokeWidth="1.4"
          opacity="0.55"
        />
      ))}

      {/* Golden stamens */}
      {Array.from({ length: 30 }).map((_, i) => {
        const angle = (i * 137.5 * Math.PI) / 180;
        const radius = 13 + (i % 5) * 3;
        const ex = Math.cos(angle) * radius;
        const ey = Math.sin(angle) * radius - 20 - (i % 3) * 5;

        return (
          <motion.g
            key={`stamen-${i}`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: delay + 2 + i * 0.025,
              duration: 0.6,
            }}
          >
            <path
              d={`M 0 -5 Q ${ex * 0.5} ${ey * 0.5} ${ex} ${ey}`}
              stroke="#f5c6a0"
              strokeWidth="1.6"
              fill="none"
            />
            <ellipse
              cx={ex}
              cy={ey}
              rx="3.4"
              ry="5"
              fill="#ffc75b"
            />
          </motion.g>
        );
      })}

      <circle r="7" fill="#ffcf83" />
    </motion.g>
  );
}

function FloatingPetal({ index }) {
  return (
    <motion.path
      d="M 0 0 C -12 -15 -20 -31 0 -39 C 20 -31 12 -15 0 0Z"
      fill="#ffc5ed"
      initial={{
        x: 50 + index * 65,
        y: 300 + index * 75,
        opacity: 0,
        rotate: 0,
      }}
      animate={{
        x: [50 + index * 65, 110 + index * 60, 35 + index * 70],
        y: [300 + index * 75, 650, 920],
        opacity: [0, 0.9, 0],
        rotate: [0, 180, 390],
      }}
      transition={{
        duration: 9 + index * 1.4,
        repeat: Infinity,
        delay: 12 + index * 1.1,
        ease: "linear",
      }}
    />
  );
}

export default function GardenPage() {
  const [rotation, setRotation] = useState(0);
  const [lastX, setLastX] = useState(null);
  const [started, setStarted] = useState(false);

  const stage = started ? "STAGE 05 // COMPLETE SAKURA BLOOM" : "STAGE 01 // BOTANICAL GROWTH";

  return (
    <main
      className="relative min-h-screen w-full overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(ellipse at 50% 42%, #31004c 0%, #16001f 58%, #08000e 100%)",
      }}
      onPointerDown={(e) => setLastX(e.clientX)}
      onPointerMove={(e) => {
        if (lastX !== null) {
          setRotation((v) => Math.max(-22, Math.min(22, v + (e.clientX - lastX) * 0.35)));
          setLastX(e.clientX);
        }
      }}
      onPointerUp={() => setLastX(null)}
      onPointerLeave={() => setLastX(null)}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(160,35,255,.17), transparent 65%)",
        }}
      />

      {/* Botanical heading */}
      <div className="absolute top-[6%] left-0 right-0 z-20 px-5">
        <p className="text-sm tracking-[0.18em] text-purple-100 font-semibold">
          PRUNUS SERRULATA
        </p>
        <p className="mt-2 text-[9px] tracking-[0.19em] text-purple-300/60">
          3D BOTANICAL RECONSTRUCTION // SAKURA
        </p>
        <div className="mt-3 h-px w-44 bg-purple-300/40" />
      </div>

      {/* Animated botanical scene */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ rotateY: rotation }}
        style={{ perspective: 1000, transformStyle: "preserve-3d" }}
        transition={{ type: "spring", stiffness: 65, damping: 18 }}
      >
        <svg
          viewBox="0 0 390 844"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full"
          style={{ maxHeight: "100vh" }}
        >
          <defs>
            <linearGradient id="petalGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff5ff" />
              <stop offset="35%" stopColor="#ffc7f3" />
              <stop offset="72%" stopColor="#e99bff" />
              <stop offset="100%" stopColor="#9c38e8" />
            </linearGradient>

            <linearGradient id="branchGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#291b39" />
              <stop offset="50%" stopColor="#8c5270" />
              <stop offset="100%" stopColor="#321344" />
            </linearGradient>

            <linearGradient id="leafGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a9c77b" />
              <stop offset="100%" stopColor="#315b38" />
            </linearGradient>

            <filter id="glow">
              <feGaussianBlur stdDeviation="7" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Main growing branch */}
          <motion.path
            d="M 190 760 C 180 620 205 510 190 400 C 175 280 225 190 205 115"
            stroke="url(#branchGradient)"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 4.2, ease: "easeInOut" }}
          />

          {/* Secondary branches */}
          {[
            "M 190 600 Q 110 520 80 390",
            "M 193 485 Q 275 390 315 330",
            "M 188 360 Q 100 290 85 225",
            "M 200 260 Q 270 195 300 150",
          ].map((d, i) => (
            <motion.path
              key={i}
              d={d}
              stroke="#79506b"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1 + i * 0.6, duration: 2.2 }}
            />
          ))}

          {/* Sakura leaves */}
          {[
            [116, 530, -50],
            [262, 410, 50],
            [105, 295, -42],
            [280, 190, 48],
            [230, 650, 42],
            [155, 410, -25],
          ].map(([x, y, angle], i) => (
            <motion.path
              key={`leaf-${i}`}
              d="M 0 0 Q -30 -28 -60 -4 Q -28 20 0 0"
              transform={`translate(${x} ${y}) rotate(${angle})`}
              fill="url(#leafGradient)"
              stroke="#b5c98b"
              strokeWidth="1"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 3.6 + i * 0.55, duration: 1.1 }}
            />
          ))}

          {/* Buds */}
          {[
            [135, 275],
            [265, 390],
            [145, 510],
            [270, 230],
          ].map(([x, y], i) => (
            <motion.path
              key={`bud-${i}`}
              d="M 0 0 Q -22 -28 0 -57 Q 22 -28 0 0"
              transform={`translate(${x} ${y})`}
              fill="#b948a8"
              stroke="#f5b7ec"
              strokeWidth="1"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 4.7 + i * 0.6, duration: 1.2 }}
            />
          ))}

          {/* Fully blooming individual flowers */}
          {flowers.map((flower, i) => (
            <SakuraFlower key={i} {...flower} />
          ))}

          {/* Drifting petals */}
          {Array.from({ length: 12 }).map((_, i) => (
            <FloatingPetal key={i} index={i} />
          ))}

          {/* Glowing atmosphere particles */}
          {Array.from({ length: 35 }).map((_, i) => (
            <motion.circle
              key={`particle-${i}`}
              cx={(i * 71) % 370 + 10}
              cy={(i * 113) % 780 + 20}
              r={1.5 + (i % 3)}
              fill="#e9b4ff"
              filter="url(#glow)"
              animate={{
                opacity: [0.15, 0.9, 0.15],
                scale: [0.7, 1.5, 0.7],
              }}
              transition={{
                duration: 2 + (i % 4),
                repeat: Infinity,
                delay: i * 0.17,
              }}
            />
          ))}
        </svg>
      </motion.div>

      {/* Bottom information */}
      <div className="absolute bottom-[6%] left-0 right-0 z-20 px-7">
        <p className="text-[10px] tracking-wider text-purple-200/75">
          {stage}
        </p>
        <p className="mt-2 text-[9px] text-purple-300/60">
          Five stages of Sakura botanical growth
        </p>
        <div className="mt-3 h-[2px] bg-purple-900/80 overflow-hidden">
          <motion.div
            className="h-full bg-purple-200"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 18, ease: "linear" }}
          />
        </div>
        <p className="mt-4 text-center text-xs italic text-purple-100/80">
          Every little flower carries a beautiful memory. ✨
        </p>
        <p className="mt-2 text-center text-[9px] text-purple-300/50">
          DRAG TO EXPLORE THE BLOOM
        </p>
      </div>
    </main>
  );
}
