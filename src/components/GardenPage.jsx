 "use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";

function makePetalGeometry(length, width, colorA, colorB) {
  const rows = 28;
  const cols = 16;
  const positions = [];
  const colors = [];
  const indices = [];
  const a = new THREE.Color(colorA);
  const b = new THREE.Color(colorB);

  for (let i = 0; i <= rows; i++) {
    const u = i / rows;
    const profile = Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(u, 0.72))), 0.72);
    const w = width * profile + 0.025 * (1 - u);
    for (let j = 0; j <= cols; j++) {
      const v = (j / cols) * 2 - 1;
      const x = v * w;
      const y = u * length;
      const z = 0.11 * Math.sin(u * Math.PI) + 0.12 * v * v * u;
      positions.push(x, y, z);
      const mix = THREE.MathUtils.clamp(0.18 + u * 0.32 + Math.abs(v) * 0.22, 0, 1);
      const c = a.clone().lerp(b, mix);
      colors.push(c.r, c.g, c.b);
    }
  }

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const p = i * (cols + 1) + j;
      indices.push(p, p + cols + 1, p + 1, p + 1, p + cols + 1, p + cols + 2);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createLily(scene, x, y, scale, delay, tilt = 0) {
  const root = new THREE.Group();
  root.position.set(x, y, 0);
  root.rotation.z = tilt;
  root.scale.setScalar(scale);
  scene.add(root);

  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -4.5, -0.35),
    new THREE.Vector3(-0.08, -2.7, -0.2),
    new THREE.Vector3(0.05, -1.1, -0.1),
    new THREE.Vector3(0, 0, 0),
  ]);
  const stem = new THREE.Mesh(
    new THREE.TubeGeometry(stemCurve, 32, 0.055, 8, false),
    new THREE.MeshStandardMaterial({ color: 0x321078, roughness: 0.48, metalness: 0.22 })
  );
  root.add(stem);

  // Long glossy leaves, arranged along the stem.
  for (let i = 0; i < 4; i++) {
    const leaf = new THREE.Mesh(
      makePetalGeometry(1.65 + (i % 2) * 0.35, 0.32, 0x160b58, 0x7c35ff),
      new THREE.MeshStandardMaterial({
        vertexColors: true, side: THREE.DoubleSide, roughness: 0.38,
        metalness: 0.18, emissive: 0x21005c, emissiveIntensity: 0.35
      })
    );
    leaf.position.set(0, -3.55 + i * 0.72, 0.03);
    leaf.rotation.z = (i % 2 ? -1 : 1) * (0.72 + i * 0.12);
    leaf.scale.set(0.75, 1, 0.7);
    root.add(leaf);
  }

  const head = new THREE.Group();
  head.position.set(0, 0.05, 0.12);
  root.add(head);

  const petalMaterial = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    roughness: 0.28,
    metalness: 0.08,
    clearcoat: 0.8,
    clearcoatRoughness: 0.22,
    emissive: 0x4c08a8,
    emissiveIntensity: 0.28
  });

  const petals = [];
  for (let i = 0; i < 6; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.z = (i / 6) * Math.PI * 2;
    pivot.rotation.x = i % 2 === 0 ? -0.10 : 0.12;
    head.add(pivot);

    const petal = new THREE.Mesh(
      makePetalGeometry(1.9, 0.62, 0xf6caff, 0x9d52ff),
      petalMaterial
    );
    petal.position.y = 0.02;
    petal.rotation.x = -0.16;
    pivot.add(petal);
    petals.push({ pivot, petal });
  }

  // Inner petals add the layered Oriental-lily silhouette.
  for (let i = 0; i < 3; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.z = (i / 3) * Math.PI * 2 + 0.42;
    pivot.rotation.x = -0.22;
    head.add(pivot);
    const petal = new THREE.Mesh(
      makePetalGeometry(1.55, 0.48, 0xffe4ff, 0xb66aff),
      petalMaterial
    );
    petal.position.y = 0.04;
    pivot.add(petal);
    petals.push({ pivot, petal });
  }

  // Central pistil and six curved stamens with violet anthers.
  const pistil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.035, 0.9, 10),
    new THREE.MeshStandardMaterial({ color: 0xb98aff, emissive: 0x5a16ff, emissiveIntensity: 0.5 })
  );
  pistil.position.set(0, 0.55, 0.18);
  head.add(pistil);

  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const start = new THREE.Vector3(0, 0.18, 0.18);
    const end = new THREE.Vector3(Math.cos(angle) * 0.72, 0.82 + (i % 2) * 0.12, 0.26);
    const curve = new THREE.QuadraticBezierCurve3(
      start,
      new THREE.Vector3(Math.cos(angle) * 0.25, 0.72, 0.32),
      end
    );
    const filament = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 12, 0.018, 6, false),
      new THREE.MeshStandardMaterial({ color: 0xe2baff, emissive: 0x8c2cff, emissiveIntensity: 0.45 })
    );
    head.add(filament);
    const anther = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0x5b12d8, emissive: 0x8b32ff, emissiveIntensity: 0.7 })
    );
    anther.scale.set(1.5, 0.65, 0.75);
    anther.position.copy(end);
    head.add(anther);
  }

  // A closed bud behind the open flower.
  const bud = new THREE.Mesh(
    new THREE.SphereGeometry(0.34, 18, 24),
    new THREE.MeshPhysicalMaterial({
      color: 0x7c29f4, emissive: 0x39008d, emissiveIntensity: 0.65,
      roughness: 0.25, clearcoat: 0.8
    })
  );
  bud.position.set(0.18, 2.12, -0.22);
  bud.scale.set(0.65, 1.75, 0.58);
  head.add(bud);

  return { root, head, petals, delay };
}

export default function GardenPage() {
  const mountRef = useRef(null);
  const [bloomed, setBloomed] = useState(false);
  const startedAtRef = useRef(0);

  useEffect(() => {
    if (!mountRef.current) return;
    const mount = mountRef.current;
    let renderer;
    let frameId;
    let resizeObserver;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x10001f);
    scene.fog = new THREE.FogExp2(0x10001f, 0.035);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.2, 16.8);
    camera.lookAt(0, -0.35, 0);

    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch (error) {
      console.error("WebGL could not start", error);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    scene.add(new THREE.AmbientLight(0xbda2ff, 1.45));
    const keyLight = new THREE.PointLight(0xe8baff, 90, 30);
    keyLight.position.set(-3, 4, 7);
    scene.add(keyLight);
    const violetLight = new THREE.PointLight(0x6b13ff, 110, 24);
    violetLight.position.set(4, -1, 3);
    scene.add(violetLight);
    const rimLight = new THREE.PointLight(0xffb9ff, 65, 22);
    rimLight.position.set(0, 2, -4);
    scene.add(rimLight);

    // Three lilies form a bouquet similar to the reference composition.
    const lilies = [
      createLily(scene, -1.45, 1.05, 0.93, 0.2, -0.15),
      createLily(scene, 1.38, 0.2, 0.82, 0.85, 0.18),
      createLily(scene, -0.25, -1.15, 0.78, 1.45, 0.06),
    ];

    // Soft glowing dust / firefly particles.
    const particleCount = 170;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSizes = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 10;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      particleSizes[i] = 0.025 + Math.random() * 0.045;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xd8a5ff, size: 0.055, transparent: true, opacity: 0.8,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const onResize = () => {
      const width = Math.max(1, mount.clientWidth);
      const height = Math.max(1, mount.clientHeight);
      camera.aspect = width / height;
      camera.position.z = width < 600 ? 19.5 : 16.8;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    onResize();
    resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(mount);

    const clock = new THREE.Clock();
    let bloomStart = null;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      if (startedAtRef.current && bloomStart === null) bloomStart = elapsed;
      const bloomElapsed = bloomStart === null ? 0 : elapsed - bloomStart;
      lilies.forEach((lily, index) => {
        const t = Math.max(0, Math.min(1, (bloomElapsed - lily.delay) / 2.2));
        const bloom = t * t * (3 - 2 * t);
        lily.root.rotation.y = Math.sin(elapsed * 0.45 + index) * 0.035;
        lily.root.rotation.z += Math.sin(elapsed * 0.55 + index) * 0.00015;
        lily.head.scale.setScalar(0.08 + bloom * 0.92);
        lily.petals.forEach(({ pivot }, petalIndex) => {
          pivot.rotation.x = THREE.MathUtils.lerp(-0.95, petalIndex % 2 ? 0.13 : -0.08, bloom);
        });
      });
      particles.rotation.y = Math.sin(elapsed * 0.12) * 0.12;
      particles.position.y = Math.sin(elapsed * 0.28) * 0.12;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      if (resizeObserver) resizeObserver.disconnect();
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) object.material.forEach((m) => m.dispose());
          else object.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  const handleBloom = () => {
    if (!bloomed) {
      startedAtRef.current = true;
      setBloomed(true);
    }
  };

  return (
    <main
      className="relative min-h-screen w-full overflow-hidden text-white"
      onPointerDown={handleBloom}
      style={{ background: "radial-gradient(ellipse at 50% 42%, #31005b 0%, #18002c 48%, #090014 100%)" }}
    >
      <div className="absolute inset-0 z-0" ref={mountRef} aria-label="Animated neon purple lily bouquet" />
      <div className="pointer-events-none absolute inset-0 z-[1]" style={{
        background: "radial-gradient(ellipse at center, transparent 35%, rgba(5,0,14,.58) 100%)"
      }} />
      <div className="pointer-events-none absolute inset-x-0 top-[5%] z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
          className="text-2xl md:text-4xl font-semibold tracking-[0.12em] text-purple-100"
          style={{ textShadow: "0 0 18px rgba(190,105,255,.8)" }}
        >
          A LITTLE GARDEN
        </motion.h1>
        <p className="mt-2 text-[9px] md:text-xs tracking-[0.28em] text-purple-200/65">
          LILIUM ORIENTALIS · A GARDEN MADE FOR YOU
        </p>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: bloomed ? 1 : 0 }}
        transition={{ delay: 1.8, duration: 1.5 }}
        className="pointer-events-none absolute bottom-[10%] left-0 right-0 z-10 px-5 text-center text-base md:text-2xl italic text-purple-100/90"
        style={{ textShadow: "0 0 14px rgba(165,75,255,.8)" }}
      >
        Every flower here is a memory worth cherishing.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: bloomed ? 0.7 : 0 }}
        transition={{ delay: 2.5, duration: 1.5 }}
        className="pointer-events-none absolute bottom-[3%] left-0 right-0 z-10 text-center text-[10px] md:text-sm italic text-purple-100/60"
      >
        A little garden made with a little touch. ✨
      </motion.div>

      {!bloomed && (
        <div className="pointer-events-none absolute bottom-[10%] left-0 right-0 z-20 text-center text-sm text-purple-100/80 animate-pulse">
          Tap anywhere to reveal the flowers ✨
        </div>
      )}
    </main>
  );
}
