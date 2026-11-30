
"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

function Lily({ x, y, scale, delay }) {
  return (
    <motion.g
      transform={`translate(${x} ${y}) scale(${scale})`}
      initial={{ opacity: 0, scale: 0.05 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 2.2, ease: "easeOut" }}
    >
      {/* Outer six petals */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.path
          key={i}
          d="M0 12 C-35 -12 -78 -65 -48 -125 C-28 -164 -9 -143 0 -112 C9 -143 28 -164 48 -125 C78 -65 35 -12 0 12Z"
          transform={`rotate(${i * 60})`}
          fill="url(#lilyPetal)"
          stroke="#f9caff"
          strokeWidth="1.4"
          initial={{ scale: 0.08 }}
          animate={{ scale: 1 }}
          transition={{
            delay: delay + 0.3 + i * 0.18,
            duration: 1.8,
            ease: "easeOut"
          }}
          style={{ transformOrigin: "0px 0px" }}
        />
      ))}

      {/* Inner petals */}
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.path
          key={`inner-${i}`}
          d="M0 5 C-30 -25 -48 -75 -25 -112 C-12 -135 0 -110 0 -90 C0 -110 12 -135 25 -112 C48 -75 30 -25 0 5Z"
          transform={`rotate(${i * 120 + 30}) scale(.78)`}
          fill="url(#innerPetal)"
          stroke="#fff0ff"
          strokeWidth="1"
          initial={{ opacity: 0, scale: 0.1 }}
          animate={{ opacity: 0.95, scale: 0.78 }}
          transition={{ delay: delay + 0.9, duration: 1.5 }}
        />
      ))}

      {/* Purple flower spots */}
      {Array.from({ length: 42 }).map((_, i) => {
        const a = i * 2.399;
        const r = 24 + (i % 7) * 5;
        return (
          <circle
            key={`spot-${i}`}
            cx={Math.cos(a) * r}
            cy={Math.sin(a) * r - 20}
            r={1.2 + (i % 3) * 0.65}
            fill="#5412b7"
            opacity=".85"
          />
        );
      })}

      {/* Stamens */}
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        const ex = Math.cos(a) * 52;
        const ey = Math.sin(a) * 35 - 48;

        return (
          <g key={`stamen-${i}`}>
            <path
              d={`M0 0 Q${ex * .5} ${ey * .5 - 20} ${ex} ${ey}`}
              stroke="#e5baff"
              strokeWidth="2.5"
              fill="none"
            />
            <ellipse
              cx={ex}
              cy={ey}
              rx="8"
              ry="4"
              transform={`rotate(${i * 25} ${ex} ${ey})`}
              fill="#761dff"
            />
          </g>
        );
      })}

      <circle r="7" fill="#f7c5ff" />
    </motion.g>
  );
}

function FloatingLight({ i }) {
  return (
    <motion.circle
      cx={(i * 83) % 390 + 5}
      cy={(i * 137) % 850 + 5}
      r={2 + (i % 3)}
      fill="#dba3ff"
      animate={{
        opacity: [0.15, 1, 0.15],
        scale: [0.7, 1.5, 0.7],
        y: [0, -18, 0]
      }}
      transition={{
        duration: 2.5 + (i % 4),
        repeat: Infinity,
        delay: i * 0.12
      }}
    />
  );
}

export default function LilyGardenPage() {
  const [started, setStarted] = useState(false);
  const [rotation, setRotation] = useState(0);
  const drag = useRef(null);

  const startDrag = (e) => {
    drag.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
    setStarted(true);
  };

  const moveDrag = (e) => {
    if (drag.current === null) return;
    const difference = e.clientX - drag.current;
    setRotation((v) => v + difference * 0.8);
    drag.current = e.clientX;
  };

  const stopDrag = () => {
    drag.current = null;
  };

  return (
    <main
      className="relative w-full min-h-screen overflow-hidden text-white select-none"
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
      style={{
        background:
          "radial-gradient(ellipse at 50% 43%, #390064 0%, #190027 55%, #08000f 100%)",
        touchAction: "none"
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(153,35,255,.28), transparent 65%)"
        }}
      />

      <header className="absolute top-[5%] left-7 z-20">
        <h1 className="text-lg font-semibold tracking-widest text-purple-100">
          LILIUM ORIENTALIS
        </h1>
        <p className="mt-2 text-[9px] tracking-[.2em] text-purple-300/70">
          3D PARAMETRIC BOTANICAL RECONSTRUCTION
        </p>
        <div className="mt-3 h-px w-48 bg-purple-300/40" />
      </header>

      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          perspective: 1100,
          transformStyle: "preserve-3d"
        }}
      >
        <motion.div
          className="w-full h-full"
          animate={{ rotateY: rotation }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <svg
            viewBox="0 0 390 844"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="lilyPetal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="32%" stopColor="#f8c8ff" />
                <stop offset="65%" stopColor="#d98aff" />
                <stop offset="100%" stopColor="#7926e8" />
              </linearGradient>

              <linearGradient id="innerPetal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fff5ff" />
                <stop offset="100%" stopColor="#b56bff" />
              </linearGradient>

              <linearGradient id="lilyStem" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#160b55" />
                <stop offset="50%" stopColor="#6826c7" />
                <stop offset="100%" stopColor="#17094b" />
              </linearGradient>

              <filter id="lilyGlow">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Main stems */}
            <path
              d="M195 820 Q185 590 195 350"
              stroke="url(#lilyStem)"
              strokeWidth="13"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M195 820 Q210 590 250 420"
              stroke="#4b18a0"
              strokeWidth="8"
              fill="none"
            />
            <path
              d="M195 820 Q165 600 110 480"
              stroke="#42158d"
              strokeWidth="8"
              fill="none"
            />

            {/* Leaves */}
            {[
              [155, 690, -35],
              [245, 650, 35],
              [120, 565, -40],
              [275, 540, 40],
              [200, 745, -10]
            ].map(([x, y, angle], i) => (
              <motion.path
                key={i}
                d="M0 0 Q-55 -45 -105 -8 Q-50 35 0 0Z"
                transform={`translate(${x} ${y}) rotate(${angle})`}
                fill="url(#lilyStem)"
                stroke="#a36aff"
                strokeWidth="1"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 2 + i * 0.3, duration: 1.2 }}
              />
            ))}

            {/* Lily flowers */}
            <Lily x={145} y={335} scale={0.88} delay={0.5} />
            <Lily x={270} y={485} scale={0.67} delay={1.5} />
            <Lily x={145} y={580} scale={0.72} delay={2.3} />

            {/* Closed buds */}
            <path
              d="M210 270 Q170 195 210 125 Q250 195 210 270Z"
              fill="#7724ef"
              stroke="#c88aff"
              strokeWidth="2"
              filter="url(#lilyGlow)"
            />
            <path
              d="M310 405 Q280 345 315 295 Q345 350 310 405Z"
              fill="#7b2aff"
              stroke="#d49cff"
              strokeWidth="2"
            />

            {/* Floating lights */}
            {Array.from({ length: 38 }).map((_, i) => (
              <FloatingLight key={i} i={i} />
            ))}
          </svg>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-[5%] z-20 left-0 right-0 px-7 text-center pointer-events-none">
        <p className="text-[10px] tracking-widest text-purple-200/80">
          STAGE 05 // COMPLETE BOTANICAL REVEAL
        </p>
        <div className="mt-3 h-[2px] bg-purple-900/80">
          <motion.div
            className="h-full bg-purple-200"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 8 }}
          />
        </div>
        <p className="mt-5 text-sm italic text-purple-100">
          Every flower here carries a beautiful memory. ✨
        </p>
        <p className="mt-3 text-[9px] tracking-widest text-purple-300/70">
          DRAG LEFT OR RIGHT TO ROTATE
        </p>
      </div>
    </main>
  );
}
