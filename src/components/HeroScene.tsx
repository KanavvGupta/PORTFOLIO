"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Lightformer, Environment } from "@react-three/drei";
import * as THREE from "three";

/** Extruded metallic K sculpture, slowly orbiting. */
function MetalK({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    // stylized K silhouette
    shape.moveTo(-0.9, -1.4);
    shape.lineTo(-0.35, -1.4);
    shape.lineTo(-0.35, -0.25);
    shape.lineTo(0.55, -1.4);
    shape.lineTo(1.25, -1.4);
    shape.lineTo(0.25, 0);
    shape.lineTo(1.25, 1.4);
    shape.lineTo(0.55, 1.4);
    shape.lineTo(-0.35, 0.25);
    shape.lineTo(-0.35, 1.4);
    shape.lineTo(-0.9, 1.4);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.5,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 4,
    });
    geo.center();
    return geo;
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.25) * 0.5 + (mobile ? 0 : pointer.x * 0.35);
    group.current.rotation.x = Math.cos(t * 0.2) * 0.18 + (mobile ? 0 : -pointer.y * 0.2);
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry} castShadow>
        <meshStandardMaterial color="#c9cacd" metalness={1} roughness={0.22} envMapIntensity={1.4} />
      </mesh>
    </group>
  );
}

/** Scattered glass spheres like NUDOT's droplets. */
function GlassDrops({ count }: { count: number }) {
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        pos: [
          Math.sin(i * 2.4) * (2.2 + (i % 3) * 0.8),
          Math.cos(i * 1.7) * 1.6,
          -1.5 + Math.sin(i * 3.1) * 1.2,
        ] as [number, number, number],
        r: 0.12 + (i % 4) * 0.09,
        speed: 1 + (i % 3) * 0.6,
      })),
    [count],
  );

  return (
    <>
      {seeds.map((s, i) => (
        <Float key={i} speed={s.speed} rotationIntensity={0.4} floatIntensity={1.2}>
          <mesh position={s.pos}>
            <sphereGeometry args={[s.r, 24, 24]} />
            <meshPhysicalMaterial
              transmission={0.92}
              thickness={0.4}
              roughness={0.06}
              ior={1.4}
              color="#dfe2e6"
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function HeroScene({ mobile = false }: { mobile?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, mobile ? 7.5 : 5.2], fov: mobile ? 45 : 40 }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: "none" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 6, 5]} intensity={1.6} />
        <MetalK mobile={mobile} />
        <GlassDrops count={mobile ? 5 : 10} />
        <Environment resolution={64}>
          <Lightformer intensity={2.4} position={[0, 4, 6]} scale={[9, 4, 1]} />
          <Lightformer intensity={1.2} position={[-6, 1, -2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color="#cfd3d9" />
          <Lightformer intensity={0.8} position={[6, -2, 2]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} color="#9aa0a8" />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
