
"use client";

import { useRef, useState } from "react";

export default function GardenPage() {
  const [isDragging, setIsDragging] = useState(false);
  const [rotation, setRotation] = useState(0);
  const dragRef = useRef({ active: false, lastX: 0 });

  const handlePointerDown = (event) => {
    dragRef.current = {
      active: true,
      lastX: event.clientX,
    };
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current.active) return;

    const difference = event.clientX - dragRef.current.lastX;
    dragRef.current.lastX = event.clientX;
    setRotation((current) => current + difference * 0.8);
  };

  const handlePointerUp = (event) => {
    dragRef.current.active = false;
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <main className="lily-garden">
      <style>{`
        .lily-garden {
          position: relative;
          width: 100%;
          min-height: 100svh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 34px 16px 30px;
          color: white;
          background:
            radial-gradient(ellipse at 50% 43%, rgba(100,0,180,.42), transparent 48%),
            radial-gradient(ellipse at 50% 100%, #260044 0%, #10001e 55%, #08000f 100%);
          isolation: isolate;
        }

        .lily-garden::before,
        .lily-garden::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: -1;
        }

        .lily-garden::before {
          opacity: .5;
          background-image:
            radial-gradient(2px 2px at 12% 20%, #e7baff 50%, transparent 100%),
            radial-gradient(2px 2px at 82% 17%, #c77bff 50%, transparent 100%),
            radial-gradient(3px 3px at 75% 72%, #e7baff 50%, transparent 100%),
            radial-gradient(2px 2px at 20% 78%, #b76aff 50%, transparent 100%),
            radial-gradient(2px 2px at 48% 10%, white 50%, transparent 100%),
            radial-gradient(2px 2px at 91% 48%, #d7a0ff 50%, transparent 100%);
          animation: lilySparkle 4s ease-in-out infinite alternate;
        }

        .lily-garden::after {
          background: radial-gradient(
            ellipse at center,
            transparent 42%,
            rgba(0,0,0,.42) 100%
          );
        }

        .lily-heading {
          position: relative;
          z-index: 2;
          text-align: center;
          margin-bottom: 12px;
          animation: lilyFadeIn 1.2s ease both;
        }

        .lily-heading h1 {
          margin: 0;
          color: #f6dcff;
          font-size: clamp(22px, 5vw, 34px);
          font-weight: 700;
          letter-spacing: .16em;
          text-shadow: 0 0 12px #c66bff,
            0 0 30px rgba(159,50,255,.75);
        }

        .lily-heading p {
          margin: 9px 0 0;
          color: rgba(231,190,255,.7);
          font-size: 9px;
          letter-spacing: .22em;
        }

        .lily-stage {
          position: relative;
          z-index: 1;
          width: min(88vw, 430px);
          height: min(72svh, 760px);
          min-height: 390px;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1100px;
          perspective-origin: 50% 50%;
        }

        .lily-glow {
          position: absolute;
          width: 78%;
          height: 72%;
          border-radius: 50%;
          background: rgba(137,34,255,.28);
          filter: blur(65px);
          animation: lilyGlow 4s ease-in-out infinite alternate;
        }

        .lily-card {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          will-change: transform;
          cursor: grab;
          user-select: none;
          -webkit-user-select: none;
          touch-action: pan-y;
          filter: drop-shadow(0 0 18px rgba(163,64,255,.35));
        }

        .lily-card.spinning {
          animation: lilyTurntable 18s linear infinite;
        }

        .lily-card.dragging {
          cursor: grabbing;
          animation: none;
        }

        .lily-card img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          pointer-events: none;
          user-select: none;
          -webkit-user-drag: none;
          backface-visibility: visible;
          filter: drop-shadow(0 0 13px rgba(185,105,255,.32));
        }

        .lily-bottom {
          position: relative;
          z-index: 2;
          margin-top: 8px;
          text-align: center;
          animation: lilyFadeIn 1.8s ease both;
        }

        .lily-bottom .hint {
          color: rgba(239,211,255,.8);
          font-size: 12px;
          letter-spacing: .04em;
        }

        .lily-bottom .caption {
          margin-top: 12px;
          color: rgba(224,176,255,.62);
          font-size: 10px;
          letter-spacing: .13em;
        }

        @keyframes lilyTurntable {
          from {
            transform: rotateY(0deg) rotateX(2deg);
          }
          to {
            transform: rotateY(360deg) rotateX(2deg);
          }
        }

        @keyframes lilyGlow {
          from {
            opacity: .55;
            transform: scale(.88);
          }
          to {
            opacity: 1;
            transform: scale(1.12);
          }
        }

        @keyframes lilySparkle {
          from { opacity: .25; }
          to { opacity: .8; }
        }

        @keyframes lilyFadeIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 600px) {
          .lily-garden {
            padding-top: 24px;
            padding-bottom: 22px;
          }

          .lily-stage {
            width: min(94vw, 390px);
            height: 70svh;
            min-height: 360px;
          }

          .lily-heading p {
            font-size: 8px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .lily-card.spinning,
          .lily-garden::before,
          .lily-glow {
            animation: none;
          }
        }
      `}</style>

      <header className="lily-heading">
        <h1>LILIUM ORIENTALIS</h1>
        <p>
          NEON PURPLE LILY · A GARDEN MADE FOR YOU
        </p>
      </header>

      <section
        className="lily-stage"
        aria-label="Rotating purple lily artwork"
      >
        <div className="lily-glow" />

        <div
          className={`lily-card ${
            isDragging ? "dragging" : "spinning"
          }`}
          style={
            isDragging
              ? {
                  transform: `rotateY(${rotation}deg) rotateX(2deg)`,
                }
              : undefined
          }
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="img"
          aria-label="Drag to rotate the neon purple lily"
        >
          <img
            src="/images/preview.png"
            alt="Neon purple Oriental lily bouquet"
            draggable="false"
          />
        </div>
      </section>

      <footer className="lily-bottom">
        <div className="hint">
          ✦ Drag the flower to rotate · Watch it bloom ✦
        </div>

        <div className="caption">
          A LITTLE GARDEN, MADE WITH LOVE
        </div>
      </footer>
    </main>
  );
}
