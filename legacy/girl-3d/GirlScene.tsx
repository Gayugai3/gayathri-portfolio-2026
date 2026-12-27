"use client";
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

export type Pose = "hero" | "wave" | "phone";

const SKIN = "#d6a07c";
const SKIN_DARK = "#c4876a";
const HAIR = "#2a1913";
const DENIM = "#3d5588";

type MatProps = { color: string; rough?: number; metal?: number; opacity?: number; side?: THREE.Side };
function Vinyl({ color, rough = 0.42, metal = 0, opacity, side }: MatProps) {
  return (
    <meshPhysicalMaterial color={color} roughness={rough} metalness={metal} clearcoat={0.7} clearcoatRoughness={0.3}
      transparent={opacity !== undefined} opacity={opacity ?? 1} side={side ?? THREE.FrontSide} />
  );
}

function Eye({ x }: { x: number }) {
  return (
    <group position={[x, 0, 0.525]}>
      <mesh scale={[0.9, 1.15, 0.55]}><sphereGeometry args={[0.1, 32, 32]} /><meshPhysicalMaterial color="#1b1215" roughness={0.05} clearcoat={1} /></mesh>
      <mesh position={[0.035, 0.045, 0.05]}><sphereGeometry args={[0.028, 16, 16]} /><meshBasicMaterial color="#fff" /></mesh>
      <mesh position={[-0.03, -0.04, 0.05]}><sphereGeometry args={[0.014, 12, 12]} /><meshBasicMaterial color="#fff" /></mesh>
    </group>
  );
}

function Arm({ side, accent, armRef, phone }: { side: 1 | -1; accent: string; armRef: React.RefObject<THREE.Group | null>; phone?: boolean }) {
  return (
    <group ref={armRef} position={[0.38 * side, 1.3, 0]}>
      <mesh position={[0, -0.27, 0]} castShadow><capsuleGeometry args={[0.11, 0.36, 8, 16]} /><Vinyl color={accent} rough={0.75} /></mesh>
      <mesh position={[0, -0.56, 0]} castShadow><sphereGeometry args={[0.105, 24, 24]} /><Vinyl color={SKIN} /></mesh>
      {phone && (
        <RoundedBox args={[0.1, 0.22, 0.035]} radius={0.015} position={[0.03 * side, -0.62, 0.08]}>
          <Vinyl color="#1d1f27" metal={0.4} rough={0.25} />
        </RoundedBox>
      )}
    </group>
  );
}

function Girl({ pose, accent, onPoke }: { pose: Pose; accent: string; onPoke: () => void }) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const mouth = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const jumpAt = useRef(-10);
  const blink = useRef({ start: -1, next: 2 });
  const mouse = useRef({ x: 0, y: 0 });
  const { gl, clock } = useThree();
  const accentDark = useMemo(() => "#" + new THREE.Color(accent).multiplyScalar(0.82).getHexString(), [accent]);

  // Track the cursor anywhere on the page, relative to this canvas.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const r = gl.domElement.getBoundingClientRect();
      mouse.current.x = THREE.MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1.5, 1.5);
      mouse.current.y = THREE.MathUtils.clamp(-(((e.clientY - r.top) / r.height) * 2 - 1), -1.5, 1.5);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [gl]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (!root.current || !head.current || !eyes.current || !armL.current || !armR.current || !mouth.current) return;

    // idle bob + click jump with a spin
    const j = t - jumpAt.current;
    const jumping = j < 0.75;
    root.current.position.y = Math.sin(t * 1.8) * 0.025 + (jumping ? Math.sin((j / 0.75) * Math.PI) * 0.45 : 0);
    root.current.rotation.y = jumping ? (j / 0.75) * Math.PI * 2 : 0;

    // head follows the cursor
    head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, mouse.current.x * 0.45, 0.08);
    head.current.rotation.x = THREE.MathUtils.lerp(head.current.rotation.x, -mouse.current.y * 0.2, 0.08);

    // random blinking
    if (t > blink.current.next) blink.current = { start: t, next: t + 2.5 + Math.random() * 3 };
    eyes.current.scale.y = t - blink.current.start < 0.14 ? 0.1 : 1;

    // pose-specific arm motion
    if (pose === "hero") {
      armL.current.rotation.set(-1.15 + Math.sin(t * 16) * 0.06, 0, 0.3);
      armR.current.rotation.set(-1.15 + Math.sin(t * 16 + Math.PI) * 0.06, 0, -0.3);
    } else if (pose === "wave") {
      armL.current.rotation.set(0, 0, -0.12);
      armR.current.rotation.set(0, 0, 2.5 + Math.sin(t * 7) * 0.35);
    } else {
      armL.current.rotation.set(0.35, 0, -2.75);
      armR.current.rotation.set(-0.1, 0, 0.35);
      mouth.current.scale.y = 1 + Math.abs(Math.sin(t * 9)) * 0.8; // talking
    }
  });

  const poke = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    jumpAt.current = clock.elapsedTime;
    onPoke();
  };

  const bangs = [-0.36, -0.18, 0, 0.18, 0.36];

  return (
    <group
      ref={root}
      onClick={poke}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      {/* legs + shoes */}
      {[-0.16, 0.16].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.36, 0]} castShadow><capsuleGeometry args={[0.13, 0.32, 8, 16]} /><Vinyl color={DENIM} rough={0.8} /></mesh>
          <RoundedBox args={[0.26, 0.14, 0.38]} radius={0.06} position={[x, 0.07, 0.05]} castShadow><Vinyl color="#ffffff" /></RoundedBox>
        </group>
      ))}

      {/* hoodie */}
      <mesh position={[0, 0.92, 0]} castShadow><capsuleGeometry args={[0.36, 0.34, 12, 32]} /><Vinyl color={accent} rough={0.75} /></mesh>
      <RoundedBox args={[0.42, 0.15, 0.08]} radius={0.04} position={[0, 0.72, 0.32]}><Vinyl color={accentDark} rough={0.8} /></RoundedBox>
      <mesh position={[0, 1.42, -0.03]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.24, 0.075, 12, 32]} /><Vinyl color={accentDark} rough={0.8} /></mesh>
      {[-0.07, 0.07].map((x) => (
        <mesh key={x} position={[x, 1.24, 0.345]}><cylinderGeometry args={[0.015, 0.015, 0.22, 8]} /><Vinyl color="#ffffff" /></mesh>
      ))}
      <mesh position={[0, 1.5, 0]}><cylinderGeometry args={[0.1, 0.11, 0.16, 16]} /><Vinyl color={SKIN} /></mesh>

      <Arm side={-1} accent={accent} armRef={armL} phone={pose === "phone"} />
      <Arm side={1} accent={accent} armRef={armR} />

      {/* head (pivots at the neck) */}
      <group ref={head} position={[0, 1.45, 0]}>
        <mesh position={[0, 0.42, 0]} castShadow><sphereGeometry args={[0.58, 64, 64]} /><Vinyl color={SKIN} rough={0.5} /></mesh>
        {[-1, 1].map((s) => (
          <group key={s}>
            <mesh position={[0.57 * s, 0.4, 0]}><sphereGeometry args={[0.11, 24, 24]} /><Vinyl color={SKIN} /></mesh>
            <mesh position={[0.58 * s, 0.27, 0.03]}><sphereGeometry args={[0.04, 16, 16]} /><Vinyl color={accent} metal={0.5} rough={0.2} /></mesh>
            <mesh position={[0.33 * s, 0.24, 0.46]} scale={[1, 0.55, 0.3]}><sphereGeometry args={[0.085, 16, 16]} /><Vinyl color="#ff8fa3" opacity={0.6} /></mesh>
            <mesh position={[0.2 * s, 0.6, 0.54]} rotation={[0, 0, Math.PI / 2 + 0.12 * s]}><capsuleGeometry args={[0.022, 0.1, 4, 8]} /><Vinyl color={HAIR} /></mesh>
          </group>
        ))}

        {/* hair: cap, bob, fringe, bun */}
        <mesh position={[0, 0.44, -0.03]} rotation={[-0.35, 0, 0]}><sphereGeometry args={[0.615, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.5]} /><Vinyl color={HAIR} rough={0.35} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0, 0.36, -0.24]} scale={[1.1, 0.97, 0.8]}><sphereGeometry args={[0.62, 48, 48]} /><Vinyl color={HAIR} rough={0.35} /></mesh>
        {bangs.map((x) => {
          const z = Math.sqrt(0.27 - x * x);
          return (
            <mesh key={x} position={[x, 0.72, z]} rotation={[-0.5, Math.atan2(x, z), 0]} scale={[1.25, 0.75, 0.6]}>
              <sphereGeometry args={[0.16, 24, 24]} /><Vinyl color={HAIR} rough={0.35} />
            </mesh>
          );
        })}
        <mesh position={[0, 1.08, -0.12]}><sphereGeometry args={[0.23, 32, 32]} /><Vinyl color={HAIR} rough={0.35} /></mesh>
        <mesh position={[0, 0.94, -0.1]} rotation={[1.3, 0, 0]}><torusGeometry args={[0.15, 0.045, 12, 32]} /><Vinyl color={accent} /></mesh>

        {/* face */}
        <group ref={eyes} position={[0, 0.4, 0]}><Eye x={-0.2} /><Eye x={0.2} /></group>
        {[-1, 1].map((s) => (
          <group key={s}>
            <mesh position={[0.2 * s, 0.4, 0.595]}><torusGeometry args={[0.15, 0.018, 12, 48]} /><Vinyl color="#222" metal={0.7} rough={0.25} /></mesh>
            <mesh position={[0.37 * s, 0.42, 0.33]} rotation={[Math.PI / 2, 0, 0.35 * s]}><cylinderGeometry args={[0.012, 0.012, 0.5, 8]} /><Vinyl color="#222" metal={0.7} rough={0.25} /></mesh>
          </group>
        ))}
        <mesh position={[0, 0.43, 0.6]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.012, 0.012, 0.1, 8]} /><Vinyl color="#222" metal={0.7} rough={0.25} /></mesh>
        <mesh position={[0, 0.3, 0.58]}><sphereGeometry args={[0.04, 16, 16]} /><Vinyl color={SKIN_DARK} /></mesh>
        <group ref={mouth} position={[0, 0.17, 0.55]}>
          <mesh rotation={[0, 0, Math.PI]}><torusGeometry args={[0.065, 0.02, 8, 24, Math.PI]} /><Vinyl color="#7a2b35" /></mesh>
        </group>
      </group>

      {/* laptop for the hero pose: screen faces her, lid back faces us */}
      {pose === "hero" && (
        <group position={[0, 1.0, 0.56]}>
          <RoundedBox args={[0.78, 0.04, 0.5]} radius={0.015}><Vinyl color="#cfd3dd" metal={0.6} rough={0.3} /></RoundedBox>
          <group position={[0, 0.02, 0.25]} rotation={[0.25, 0, 0]}>
            <RoundedBox args={[0.78, 0.5, 0.03]} radius={0.015} position={[0, 0.25, 0]}><Vinyl color="#dfe2ea" metal={0.5} rough={0.3} /></RoundedBox>
            <mesh position={[0, 0.27, 0.018]}><circleGeometry args={[0.06, 32]} /><meshBasicMaterial color={accent} /></mesh>
          </group>
        </group>
      )}
    </group>
  );
}

export default function GirlScene({ pose, accent, active, onPoke }: { pose: Pose; accent: string; active: boolean; onPoke: () => void }) {
  return (
    <Canvas shadows dpr={[1, 2]} frameloop={active ? "always" : "never"} camera={{ position: [0, 1.4, 5.6], fov: 32 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 6, 5]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-3, 2, 2]} intensity={8} color={accent} distance={8} />
      <Environment resolution={128}>
        <Lightformer intensity={1.6} position={[0, 4, 4]} scale={[6, 3, 1]} />
        <Lightformer intensity={0.8} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[4, 4, 1]} />
        <Lightformer intensity={0.8} position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[4, 4, 1]} />
      </Environment>
      <Girl pose={pose} accent={accent} onPoke={onPoke} />
      <ContactShadows position={[0, 0, 0]} opacity={0.35} scale={4} blur={2.4} far={2} />
      <OrbitControls target={[0, 1.3, 0]} enableZoom={false} enablePan={false} minPolarAngle={1.15} maxPolarAngle={1.75}
        minAzimuthAngle={-0.9} maxAzimuthAngle={0.9} rotateSpeed={0.6} />
    </Canvas>
  );
}
