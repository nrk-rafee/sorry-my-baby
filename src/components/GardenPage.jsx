
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function createPetal(length, width, color) {
  const rows = 32;
  const cols = 20;
  const positions = [];
  const colors = [];
  const indices = [];

  const base = new THREE.Color(color);
  const tip = new THREE.Color("#fff0ff");

  for (let i = 0; i <= rows; i++) {
    const u = i / rows;
    const profile = Math.pow(Math.sin(Math.PI * u), 0.7);
    const w = width * profile + 0.018;

    for (let j = 0; j <= cols; j++) {
      const v = (j / cols) * 2 - 1;

      positions.push(
        v * w,
        u * length,
        0.18 * Math.sin(u * Math.PI) +
          0.12 * v * v * u
      );

      const c = base.clone().lerp(tip, 0.25 + u * 0.65);
      colors.push(c.r, c.g, c.b);
    }
  }

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const p = i * (cols + 1) + j;

      indices.push(
        p, p + cols + 1, p + 1,
        p + 1, p + cols + 1, p + cols + 2
      );
    }
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(colors, 3)
  );

  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

function createLily(scene, x, y, z, scale, delay, tilt) {
  const flower = new THREE.Group();

  flower.position.set(x, y, z);
  flower.scale.setScalar(scale);
  flower.rotation.z = tilt;

  scene.add(flower);

  // STEM
  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.2, -4.8, -0.2),
    new THREE.Vector3(-0.1, -3.2, -0.1),
    new THREE.Vector3(0.12, -1.5, 0),
    new THREE.Vector3(0, 0, 0),
  ]);

  const stem = new THREE.Mesh(
    new THREE.TubeGeometry(stemCurve, 48, 0.055, 10, false),
    new THREE.MeshStandardMaterial({
      color: "#391078",
      roughness: 0.4,
      metalness: 0.35,
      emissive: "#180038",
    })
  );

  flower.add(stem);

  // LEAVES
  const leafMaterial = new THREE.MeshPhysicalMaterial({
    color: "#7732dc",
    emissive: "#300078",
    emissiveIntensity: 0.55,
    roughness: 0.28,
    metalness: 0.3,
    side: THREE.DoubleSide,
  });

  for (let i = 0; i < 5; i++) {
    const leaf = new THREE.Mesh(
      createPetal(
        1.7 + (i % 2) * 0.35,
        0.3,
        "#5420b9"
      ),
      leafMaterial
    );

    leaf.position.y = -3.9 + i * 0.75;
    leaf.rotation.z =
      (i % 2 === 0 ? 1 : -1) * (0.7 + i * 0.08);

    leaf.rotation.x = -0.2;
    leaf.scale.set(0.85, 1, 0.8);

    flower.add(leaf);
  }

  // FLOWER HEAD
  const head = new THREE.Group();
  head.position.set(0, 0, 0.15);
  flower.add(head);

  const petalMaterial = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    roughness: 0.24,
    metalness: 0.08,
    clearcoat: 1,
    clearcoatRoughness: 0.18,
    emissive: "#7a20e9",
    emissiveIntensity: 0.22,
  });

  const petals = [];

  // SIX LARGE OUTER PETALS
  for (let i = 0; i < 6; i++) {
    const pivot = new THREE.Group();

    pivot.rotation.z = (i / 6) * Math.PI * 2;
    pivot.rotation.x = -0.1;

    head.add(pivot);

    const petal = new THREE.Mesh(
      createPetal(1.95, 0.62, "#d88aff"),
      petalMaterial
    );

    petal.position.y = 0.02;
    pivot.add(petal);

    petals.push({
      pivot,
      petal,
      delay: i * 0.09,
    });
  }

  // THREE INNER PETALS
  for (let i = 0; i < 3; i++) {
    const pivot = new THREE.Group();

    pivot.rotation.z =
      (i / 3) * Math.PI * 2 + 0.45;

    head.add(pivot);

    const petal = new THREE.Mesh(
      createPetal(1.55, 0.48, "#efb5ff"),
      petalMaterial
    );

    petal.position.y = 0.03;
    pivot.add(petal);

    petals.push({
      pivot,
      petal,
      delay: 0.25 + i * 0.12,
    });
  }

  // CENTER
  const center = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 24, 24),
    new THREE.MeshStandardMaterial({
      color: "#bd65ff",
      emissive: "#831dff",
      emissiveIntensity: 1.4,
    })
  );

  head.add(center);

  // STAMENS
  for (let i = 0; i < 7; i++) {
    const angle = (i / 7) * Math.PI * 2;

    const end = new THREE.Vector3(
      Math.cos(angle) * 0.72,
      0.75 + (i % 2) * 0.15,
      0.3
    );

    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0, 0.05, 0.15),
      new THREE.Vector3(
        Math.cos(angle) * 0.3,
        0.55,
        0.3
      ),
      end
    );

    const filament = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 20, 0.018, 7, false),
      new THREE.MeshStandardMaterial({
        color: "#e9baff",
        emissive: "#9c35ff",
        emissiveIntensity: 0.8,
      })
    );

    head.add(filament);

    const anther = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 16, 12),
      new THREE.MeshStandardMaterial({
        color: "#6412d8",
        emissive: "#8d36ff",
        emissiveIntensity: 1.1,
      })
    );

    anther.scale.set(1.5, 0.65, 0.7);
    anther.position.copy(end);

    head.add(anther);
  }

  // CLOSED BUD
  const bud = new THREE.Mesh(
    new THREE.SphereGeometry(0.34, 24, 24),
    new THREE.MeshPhysicalMaterial({
      color: "#9c40ff",
      emissive: "#5500cc",
      emissiveIntensity: 0.8,
      roughness: 0.25,
      clearcoat: 1,
    })
  );

  bud.scale.set(0.65, 1.65, 0.65);
  bud.position.set(0.15, 1.9, -0.2);
  head.add(bud);

  return {
    flower,
    head,
    petals,
    bud,
    delay,
  };
}

export default function GardenPage() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer;
    let frame;
    let observer;
    let animationTime = 0;

    const scene = new THREE.Scene();

    scene.background = new THREE.Color("#10001d");
    scene.fog = new THREE.FogExp2("#10001d", 0.025);

    const camera = new THREE.PerspectiveCamera(
      36,
      1,
      0.1,
      100
    );

    camera.position.set(0, -0.3, 17.5);
    camera.lookAt(0, -0.9, 0);

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch (error) {
      console.error("WebGL unavailable:", error);
      return;
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 1.75)
    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.5;

    mount.appendChild(renderer.domElement);

    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.touchAction = "none";

    // LIGHTING
    scene.add(
      new THREE.AmbientLight("#c9aaff", 1.5)
    );

    const lights = [
      {
        color: "#f0caff",
        intensity: 100,
        position: [-3, 4, 6],
      },
      {
        color: "#791bff",
        intensity: 130,
        position: [4, -2, 3],
      },
      {
        color: "#ffbaff",
        intensity: 80,
        position: [0, 3, -4],
      },
    ];

    lights.forEach((item) => {
      const light = new THREE.PointLight(
        item.color,
        item.intensity,
        35
      );

      light.position.set(...item.position);
      scene.add(light);
    });

    // COMPLETE BOUQUET
    const bouquet = new THREE.Group();
    scene.add(bouquet);

    const lilies = [
      createLily(
        bouquet,
        -1.4, 1.15, 0,
        0.95, 0.2, -0.12
      ),
      createLily(
        bouquet,
        1.35, 0.15, 0.25,
        0.82, 0.9, 0.16
      ),
      createLily(
        bouquet,
        -0.25, -1.25, 0.5,
        0.78, 1.6, 0.04
      ),
    ];

    // PARTICLES
    const particleCount = 260;
    const positions = new Float32Array(
      particleCount * 3
    );

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] =
        (Math.random() - 0.5) * 10;

      positions[i * 3 + 1] =
        (Math.random() - 0.5) * 10;

      positions[i * 3 + 2] =
        (Math.random() - 0.5) * 5;
    }

    const particleGeometry = new THREE.BufferGeometry();

    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: "#d9a4ff",
      size: 0.065,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(
      particleGeometry,
      particleMaterial
    );

    scene.add(particles);

    // RESIZE
    const resize = () => {
      const width = Math.max(1, mount.clientWidth);
      const height = Math.max(1, mount.clientHeight);

      camera.aspect = width / height;
      camera.position.z = width < 600 ? 19 : 17.5;

      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);
    };

    resize();

    observer = new ResizeObserver(resize);
    observer.observe(mount);

    // DRAG TO ROTATE
    let dragging = false;
    let previousX = 0;
    let targetRotation = 0;

    const pointerDown = (event) => {
      dragging = true;
      previousX = event.clientX;
      mount.setPointerCapture(event.pointerId);
    };

    const pointerMove = (event) => {
      if (!dragging) return;

      const delta = event.clientX - previousX;
      previousX = event.clientX;

      targetRotation += delta * 0.009;
    };

    const pointerUp = () => {
      dragging = false;
    };

    mount.addEventListener("pointerdown", pointerDown);
    mount.addEventListener("pointermove", pointerMove);
    mount.addEventListener("pointerup", pointerUp);
    mount.addEventListener("pointercancel", pointerUp);

    // ANIMATION
    const clock = new THREE.Clock();

    const animate = () => {
      frame = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();

      animationTime = elapsed;

      lilies.forEach((lily, index) => {
        const progress = THREE.MathUtils.clamp(
          (elapsed - lily.delay) / 3.2,
          0,
          1
        );

        const bloom =
          progress * progress * (3 - 2 * progress);

        lily.head.scale.setScalar(0.08 + bloom * 0.92);

        lily.petals.forEach((item) => {
          const petalProgress = THREE.MathUtils.clamp(
            (elapsed - lily.delay - item.delay) / 2.8,
            0,
            1
          );

          const petalBloom =
            petalProgress *
            petalProgress *
            (3 - 2 * petalProgress);

          item.petal.scale.y = 0.08 + petalBloom * 0.92;

          item.pivot.rotation.x = THREE.MathUtils.lerp(
            -0.35,
            -0.04,
            petalBloom
          );
        });

        lily.bud.scale.set(
          0.65 * (1 - bloom * 0.65),
          1.65 * (1 - bloom * 0.65),
          0.65 * (1 - bloom * 0.65)
        );

        lily.flower.rotation.y =
          Math.sin(elapsed * 0.5 + index) * 0.04;
      });

      // SLOW BOUQUET TURNTABLE
      const automaticRotation = elapsed * 0.16;

      bouquet.rotation.y +=
        (targetRotation + automaticRotation -
          bouquet.rotation.y) * 0.035;

      bouquet.rotation.x =
        Math.sin(elapsed * 0.25) * 0.035;

      particles.rotation.y = elapsed * 0.025;
      particles.position.y =
        Math.sin(elapsed * 0.3) * 0.12;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frame);

      if (observer) observer.disconnect();

      mount.removeEventListener("pointerdown", pointerDown);
      mount.removeEventListener("pointermove", pointerMove);
      mount.removeEventListener("pointerup", pointerUp);
      mount.removeEventListener("pointercancel", pointerUp);

      scene.traverse((object) => {
        if (object.geometry) {
          object.geometry.dispose();
        }

        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((material) =>
              material.dispose()
            );
          } else {
            object.material.dispose();
          }
        }
      });

      renderer.dispose();

      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#10001d] text-white">

      <div
        ref={mountRef}
        className="absolute inset-0 z-0"
      />

      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,0,15,0.48)_100%)]" />

      <header className="pointer-events-none absolute left-0 right-0 top-[5%] z-20 text-center">
        <h1
          className="text-2xl font-bold tracking-[0.16em] text-purple-100 md:text-4xl"
          style={{
            textShadow:
              "0 0 12px #bd65ff, 0 0 30px #791bff",
          }}
        >
          LILIUM ORIENTALIS
        </h1>

        <p className="mt-3 text-[9px] tracking-[0.22em] text-purple-200/65 md:text-xs">
          3D PARAMETRIC BOTANICAL RECONSTRUCTION
          {" // "} SPECIMEN NO. 04
        </p>
      </header>

      <footer className="pointer-events-none absolute bottom-[4%] left-0 right-0 z-20 px-7 text-purple-200/65">
        <p className="text-[10px] tracking-[0.16em]">
          STAGE 05 // COMPLETE BOTANICAL REVEAL
        </p>

        <p className="mt-2 text-[9px]">
          Full 3D Bouquet Turntable Showcase
        </p>

        <div className="mt-3 h-[3px] w-full overflow-hidden bg-purple-900/60">
          <div
            className="h-full w-4/5 bg-purple-300"
            style={{
              boxShadow: "0 0 12px #c56bff",
            }}
          />
        </div>

        <p className="mt-3 text-center text-[10px] tracking-wider">
          DRAG TO ROTATE ✦ A GARDEN MADE FOR YOU
        </p>
      </footer>

    </main>
  );
}
