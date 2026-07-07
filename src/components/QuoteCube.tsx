"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Text } from "@react-three/drei";
import * as THREE from "three";

const FACES: { text: string; position: [number, number, number]; rotation: [number, number, number] }[] = [
  { text: "JACK", position: [0, 0, 1.01], rotation: [0, 0, 0] },
  { text: "OF ALL", position: [1.01, 0, 0], rotation: [0, Math.PI / 2, 0] },
  { text: "TRADES", position: [0, 0, -1.01], rotation: [0, Math.PI, 0] },
  { text: "BUT MASTER", position: [-1.01, 0, 0], rotation: [0, -Math.PI / 2, 0] },
  { text: "OF MANY", position: [0, 1.01, 0], rotation: [-Math.PI / 2, 0, 0] },
  { text: "TOO", position: [0, -1.01, 0], rotation: [Math.PI / 2, 0, 0] },
];

function Cube({ progressRef, mobile }: { progressRef: React.MutableRefObject<number>; mobile: boolean }) {
  const group = useRef<THREE.Group>(null);

  useFrame(({ pointer }) => {
    if (!group.current) return;
    const p = progressRef.current;
    // scroll scrubs a 1.5-turn rotation; pointer adds a nudge on desktop
    const targetY = p * Math.PI * 3 + (mobile ? 0 : pointer.x * 0.4);
    const targetX = Math.sin(p * Math.PI * 2) * 0.35 + (mobile ? 0 : -pointer.y * 0.25);
    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.08;
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.08;
  });

  return (
    <group ref={group}>
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="#a9abaf" metalness={0.8} roughness={0.38} envMapIntensity={1.1} />
      </mesh>
      {FACES.map((f) => (
        <Text
          key={f.text}
          position={f.position}
          rotation={f.rotation}
          fontSize={f.text.length > 6 ? 0.26 : 0.4}
          color="#17181a"
          anchorX="center"
          anchorY="middle"
        >
          {f.text}
        </Text>
      ))}
    </group>
  );
}

export default function QuoteCube({
  progressRef,
  mobile = false,
}: {
  progressRef: React.MutableRefObject<number>;
  mobile?: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: mobile ? 55 : 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 5, 4]} intensity={1.2} />
        <Cube progressRef={progressRef} mobile={mobile} />
        <Environment resolution={64}>
          <Lightformer intensity={1.5} position={[0, 4, 5]} scale={[8, 4, 1]} />
          <Lightformer intensity={0.9} position={[-5, 0, -3]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color="#d4d7db" />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
