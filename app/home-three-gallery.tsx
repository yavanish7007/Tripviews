"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { Image as ThreeImage } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { Suspense, useEffect, useRef, useState } from "react";
import { DESTINATIONS } from "./destinations/destination-data";

function GalleryScene() {
  const cards = useRef<THREE.Group>(null);
  const { camera, gl, invalidate } = useThree();
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion || !cards.current) return;
    const hero = gl.domElement.closest(".hero");
    if (!hero) return;

    gsap.registerPlugin(ScrollTrigger);
    const copy = hero.querySelector<HTMLElement>(".hero-copy");
    const context = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: () => invalidate(),
        },
      })
        .to(copy, { opacity: 0, y: -24, duration: 0.22 }, 0)
        .to(camera.position, { z: 9.6, duration: 1 }, 0);
    }, hero);

    return () => context.revert();
  }, [camera, gl, invalidate, reducedMotion]);

  return (
    <group ref={cards} position={[0, -0.18, 0]}>
      {Array.from({ length: 9 }, (_, index) => {
        const offset = index - 4;
        const destination = DESTINATIONS[((offset % DESTINATIONS.length) + DESTINATIONS.length) % DESTINATIONS.length];
        const x = offset * 1.58;
        const z = -(offset * offset) * 0.12;
        const yaw = -offset * 0.075;
        return (
          <group key={`${destination.slug}-${index}`} position={[x, Math.sin(offset * 0.7) * 0.08, z]} rotation={[0, yaw, 0]}>
            <mesh position={[0, 0, -0.035]}>
              <boxGeometry args={[2.18, 3.08, 0.08]} />
              <meshStandardMaterial color="#202226" metalness={0.18} roughness={0.52} />
            </mesh>
            <ThreeImage url={destination.image} scale={[2.1, 3]} radius={0.055} position={[0, 0, 0.02]} />
          </group>
        );
      })}
    </group>
  );
}

export default function HomeThreeGallery() {
  const [desktop, setDesktop] = useState(false);

  useEffect(() => () => document.documentElement.classList.remove("home-three-ready"), []);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 681px)");
    const update = () => {
      if (!query.matches) document.documentElement.classList.remove("home-three-ready");
      setDesktop(query.matches);
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (!desktop) return null;

  return (
    <div className="home-three-gallery" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        frameloop="demand"
        camera={{ position: [0, 0, 10.5], fov: 40, near: 0.1, far: 80 }}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        onCreated={({ gl }) => {
          gl.setClearColor(new THREE.Color("#121314"), 0);
          document.documentElement.classList.add("home-three-ready");
        }}
      >
        <ambientLight intensity={2.1} />
        <Suspense fallback={null}><GalleryScene /></Suspense>
      </Canvas>
    </div>
  );
}
