
"use client";

import { useState } from "react";

export default function GardenPage() {
  const [videoError, setVideoError] = useState(false);

  return (
    <main
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "#100018",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {!videoError ? (
        <video
          src="https://media.githubusercontent.com/media/mishratanya2311/flower2_python/main/sakura_3d_botanical_animation.mp4"
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="auto"
          onError={() => setVideoError(true)}
          style={{
            width: "100%",
            height: "100vh",
            objectFit: "contain",
            display: "block",
            background: "#100018",
          }}
        />
      ) : (
        <div
          style={{
            color: "#f4d9ff",
            textAlign: "center",
            padding: "25px",
          }}
        >
          <h2>Flower Animation</h2>
          <p>Animation could not load.</p>
          <a
            href="https://github.com/mishratanya2311/flower2_python"
            style={{ color: "#d9a0ff" }}
          >
            Open Flower Animation Source
          </a>
        </div>
      )}
    </main>
  );
}
