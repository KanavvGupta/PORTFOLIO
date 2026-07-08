"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Text } from "@react-three/drei";
import * as THREE from "three";

const ANTON_FONT_URL = "https://fonts.gstatic.com/s/anton/v27/1Ptgg87LROyAm0K0.ttf";

const FACES: { text: string; position: [number, number, number]; rotation: [number, number, number] }[] = [
  { text: "JACK", position: [0, 0, 1.015], rotation: [0, 0, 0] },
  { text: "OF ALL", position: [1.015, 0, 0], rotation: [0, Math.PI / 2, 0] },
  { text: "TRADES", position: [0, 0, -1.015], rotation: [0, Math.PI, 0] },
  { text: "BUT MASTER", position: [-1.015, 0, 0], rotation: [0, -Math.PI / 2, 0] },
  { text: "OF MANY", position: [0, 1.015, 0], rotation: [-Math.PI / 2, 0, 0] },
  { text: "TOO", position: [0, -1.015, 0], rotation: [Math.PI / 2, 0, 0] },
];

const cubeVertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const cubeFragmentShader = `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uFrequency;
  uniform float uDensity;
  uniform float uBrightness;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  // Simplex 3D Noise by Ashima Arts
  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

  float snoise(vec3 v){
    const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
    const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

    // First corner
    vec3 i  = floor(v + dot(v, C.yyy) );
    vec3 x0 =   v - i + dot(i, C.xxx) ;

    // Other corners
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min( g.xyz, l.zxy );
    vec3 i2 = max( g.xyz, l.zxy );

    vec3 x1 = x0 - i1 + 1.0 * C.xxx ;
    vec3 x2 = x0 - i2 + 2.0 * C.xxx ;
    vec3 x3 = x0 - D.yyy ;

    // Permutations
    i = mod(i, 289.0 );
    vec4 p = permute( permute( permute(
               i.z + vec4(0.0, i1.z, i2.z, 1.0 ) )
             + i.y + vec4(0.0, i1.y, i2.y, 1.0 ) )
             + i.x + vec4(0.0, i1.x, i2.x, 1.0 ) );

    // Gradients
    float n_ = 0.142857142857; // 1.0/7.0
    vec3  ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_ );

    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4( x.xy, y.xy );
    vec4 b1 = vec4( x.zw, y.zw );

    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);

    // Normalise gradients
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    // Mix final noise value
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                  dot(p2,x2), dot(p3,x3) ) );
  }

  float grain(vec2 uv, float time) {
    return fract(sin(dot(uv + time, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    // Generate moving simplex noise in fragment shader for colors
    vec3 noiseCoords = vec3(vUv * uDensity, uTime * uSpeed);
    float nNoise = snoise(noiseCoords * uFrequency);
    float n = (nNoise + 1.0) * 0.5;
    
    // User exact requested colors: color1 (#9c9c9c), color2 (#050505), color3 (#eaeaea)
    vec3 color1 = vec3(0.612, 0.612, 0.612);
    vec3 color2 = vec3(0.02, 0.02, 0.02);
    vec3 color3 = vec3(0.918, 0.918, 0.918);
    
    vec3 mixed = mix(color2, color1, smoothstep(0.15, 0.6, n));
    mixed = mix(mixed, color3, smoothstep(0.5, 0.85, n));
    
    mixed *= uBrightness;
    
    // Animated grain overlay
    float g = grain(vUv, uTime * 0.08);
    mixed += (g - 0.5) * 0.08;
    
    // Fresnel rim lighting for 3D depth
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);
    mixed = mix(mixed, vec3(1.0), fresnel * 0.28);
    
    gl_FragColor = vec4(mixed, 1.0);
  }
`;

function getRotationForProgress(p: number) {
  const targets = [
    { x: 0, y: 0 },                        // 0: JACK (Front)
    { x: 0, y: -Math.PI / 2 },             // 1: OF ALL (Right)
    { x: 0, y: -Math.PI },                 // 2: TRADES (Back)
    { x: 0, y: -Math.PI * 1.5 },           // 3: BUT MASTER (Left)
    { x: Math.PI / 2, y: -Math.PI * 2 },   // 4: OF MANY (Top)
    { x: -Math.PI / 2, y: -Math.PI * 2 }   // 5: TOO (Bottom)
  ];
  
  const position = p * 5;
  const index = Math.floor(position);
  const nextIndex = Math.min(5, index + 1);
  const t = position - index;
  
  const smoothT = t * t * (3.0 - 2.0 * t);
  
  const current = targets[index];
  const next = targets[nextIndex];
  
  return {
    x: current.x + (next.x - current.x) * smoothT,
    y: current.y + (next.y - current.y) * smoothT
  };
}

function Cube({ progressRef, mobile }: { progressRef: React.MutableRefObject<number>; mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const shaderMaterialRef = useRef<THREE.ShaderMaterial>(null);

  useFrame(({ clock, pointer }) => {
    if (shaderMaterialRef.current) {
      shaderMaterialRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }

    if (!group.current) return;
    const p = progressRef.current;

    const rot = getRotationForProgress(p);
    
    const pointerNudgeX = mobile ? 0 : pointer.x * 0.35;
    const pointerNudgeY = mobile ? 0 : -pointer.y * 0.22;

    const targetY = rot.y + pointerNudgeX;
    const targetX = rot.x + pointerNudgeY;

    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.12;
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.12;
  });

  return (
    <group ref={group}>
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <shaderMaterial
          ref={shaderMaterialRef}
          vertexShader={cubeVertexShader}
          fragmentShader={cubeFragmentShader}
          uniforms={{
            uTime: { value: 0 },
            uSpeed: { value: 0.4 },        // exact speed uSpeed={0.4}
            uFrequency: { value: 5.5 },    // exact frequency uFrequency={5.5}
            uDensity: { value: 1.3 },      // exact density uDensity={1.3}
            uBrightness: { value: 1.2 }    // exact brightness={1.2}
          }}
        />
      </mesh>
      {FACES.map((f) => (
        <Text
          key={f.text}
          position={f.position}
          rotation={f.rotation}
          fontSize={f.text.length > 6 ? 0.28 : 0.42}
          color="#f2f1ee" // Off-white text floats cleanly on the grey-black gradient background of the cube faces
          font={ANTON_FONT_URL}
          anchorX="center"
          anchorY="middle"
          depthOffset={-1}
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
        
        {/* Cube containing the ShaderGradient as its direct face texture material */}
        <Cube progressRef={progressRef} mobile={mobile} />

        <Environment resolution={64}>
          <Lightformer intensity={1.5} position={[0, 4, 5]} scale={[8, 4, 1]} />
          <Lightformer intensity={0.9} position={[-5, 0, -3]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color="#d4d7db" />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
