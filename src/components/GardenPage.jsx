
"use client";

export default function SakuraGardenPage() {
  const VIDEO_URL =
    "https://raw.githubusercontent.com/mishratanya2311/flower2_python/main/sakura_3d_botanical_animation.mp4";

  const BLOOM_START = 13.6;

  const handleVideoEnd = (event) => {
    const video = event.currentTarget;

    // Return to the completed flower animation,
    // not to the branch-growing beginning.
    video.currentTime = BLOOM_START;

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
      <div className="absolute inset-0 overflow-hidden flex items-center justify-center">
        <video
          src={VIDEO_URL}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={handleVideoEnd}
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
