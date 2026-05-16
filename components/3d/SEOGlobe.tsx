'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';

/* ── Atmosphere glow halo ── */
function GlowHalo({ radius, color, opacity }: { radius: number; color: string; opacity: number }) {
  return (
    <mesh>
      <sphereGeometry args={[radius, 32, 32]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} side={THREE.BackSide} depthWrite={false} />
    </mesh>
  );
}

/* ── Orbit ring ── */
function OrbitRing({
  radius, tiltX = 0, tiltZ = 0, speed, color, opacity = 0.65, tube = 0.007,
}: {
  radius: number; tiltX?: number; tiltZ?: number; speed: number;
  color: string; opacity?: number; tube?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += dt * speed; });
  return (
    <mesh ref={ref} rotation={[tiltX, 0, tiltZ]}>
      <torusGeometry args={[radius, tube, 8, 160]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  );
}

/* ── Animated data pulse dot ── */
function DataPulse({
  start, end, speed, color,
}: {
  start: [number, number, number]; end: [number, number, number]; speed: number; color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const t = useRef(Math.random());
  const sv = useMemo(() => new THREE.Vector3(start[0], start[1], start[2]), []); // eslint-disable-line
  const ev = useMemo(() => new THREE.Vector3(end[0], end[1], end[2]), []); // eslint-disable-line
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, dt) => {
    t.current = (t.current + dt * speed) % 1;
    if (ref.current) {
      tmp.lerpVectors(sv, ev, t.current);
      ref.current.position.copy(tmp);
    }
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.022, 6, 6]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

/* ── Multi-color particle cloud ── */
function Particles({ count = 220 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#10b981'),
      new THREE.Color('#06b6d4'),
      new THREE.Color('#f59e0b'),
      new THREE.Color('#3b82f6'),
    ];
    for (let i = 0; i < count; i++) {
      const r = 2.9 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      const c = palette[i % palette.length];
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.04;
      ref.current.rotation.x += dt * 0.008;
    }
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} transparent opacity={0.85} sizeAttenuation vertexColors depthWrite={false} />
    </points>
  );
}

/* ── Pulsing network node ── */
function Node({ position, color }: { position: [number, number, number]; color: string }) {
  const core = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((s) => {
    const t = Math.sin(s.clock.elapsedTime * 2.5 + phase) * 0.5 + 0.5;
    if (core.current) core.current.scale.setScalar(0.85 + t * 0.3);
    if (halo.current) {
      (halo.current.material as THREE.MeshBasicMaterial).opacity = 0.07 + t * 0.18;
    }
  });
  return (
    <Float speed={1.8} rotationIntensity={0} floatIntensity={0.4}>
      <group position={position}>
        <mesh ref={halo}>
          <sphereGeometry args={[0.14, 8, 8]} />
          <meshBasicMaterial color={color} transparent opacity={0.1} depthWrite={false} />
        </mesh>
        <mesh ref={core}>
          <sphereGeometry args={[0.048, 8, 8]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </group>
    </Float>
  );
}

/* ── Globe core + wireframe ── */
function Globe() {
  const solid = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (solid.current) solid.current.rotation.y += dt * 0.06;
    if (wire.current)  wire.current.rotation.y  -= dt * 0.04;
  });
  return (
    <>
      <mesh ref={solid}>
        <sphereGeometry args={[1.72, 64, 64]} />
        <meshStandardMaterial
          color="#030d18"
          roughness={0.05}
          metalness={0.95}
          emissive="#10b981"
          emissiveIntensity={0.07}
        />
      </mesh>
      <mesh ref={wire}>
        <sphereGeometry args={[1.74, 28, 28]} />
        <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.1} depthWrite={false} />
      </mesh>
    </>
  );
}

/* ── Network: nodes + connections + data pulses ── */
function Network() {
  const nodeData = useMemo<{ pos: [number, number, number]; color: string }[]>(() => {
    const palette = ['#10b981', '#06b6d4', '#f59e0b', '#3b82f6', '#a78bfa'];
    const golden = Math.PI * (3 - Math.sqrt(5));
    const n = 14;
    return Array.from({ length: n }, (_, i) => {
      const y  = 1 - (i / (n - 1)) * 2;
      const r  = Math.sqrt(Math.max(0, 1 - y * y));
      const th = golden * i;
      return {
        pos: [Math.cos(th) * r * 1.74, y * 1.74, Math.sin(th) * r * 1.74] as [number, number, number],
        color: palette[i % palette.length],
      };
    });
  }, []);

  const connections = useMemo(() => {
    const out: Array<{ a: [number, number, number]; b: [number, number, number]; color: string }> = [];
    for (let i = 0; i < nodeData.length; i++) {
      for (let j = i + 1; j < nodeData.length; j++) {
        const [ax, ay, az] = nodeData[i].pos;
        const [bx, by, bz] = nodeData[j].pos;
        const d = Math.sqrt((ax-bx)**2 + (ay-by)**2 + (az-bz)**2);
        if (d < 1.9) out.push({ a: nodeData[i].pos, b: nodeData[j].pos, color: nodeData[i].color });
      }
    }
    return out;
  }, [nodeData]);

  const pulses = useMemo(() =>
    connections.slice(0, 9).map((c, i) => ({
      ...c,
      speed: 0.22 + i * 0.055,
    })),
  [connections]);

  return (
    <group>
      {nodeData.map(({ pos, color }, i) => (
        <Node key={i} position={pos} color={color} />
      ))}
      {connections.map(({ a, b, color }, i) => (
        <Line key={i} points={[a, b]} color={color} lineWidth={0.4} transparent opacity={0.22} />
      ))}
      {pulses.map(({ a, b, color, speed }, i) => (
        <DataPulse key={i} start={a} end={b} speed={speed} color={color} />
      ))}
    </group>
  );
}

/* ── Mouse-reactive camera ── */
function CameraRig() {
  useFrame((s) => {
    s.camera.position.lerp(
      new THREE.Vector3(s.mouse.x * 0.6, s.mouse.y * 0.35, 6),
      0.04
    );
    s.camera.lookAt(0, 0, 0);
  });
  return null;
}

/* ── Export ── */
export function SEOGlobe() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        dpr={[1, 1.5]}
      >
        {/* Lighting */}
        <ambientLight intensity={0.25} />
        <pointLight position={[6, 6, 6]} color="#10b981" intensity={5} />
        <pointLight position={[-6, -4, -6]} color="#06b6d4" intensity={2.5} />
        <pointLight position={[0, 6, -4]} color="#f59e0b" intensity={0.8} />

        {/* Globe */}
        <Globe />

        {/* Atmosphere layers */}
        <GlowHalo radius={2.05} color="#10b981" opacity={0.055} />
        <GlowHalo radius={2.55} color="#10b981" opacity={0.028} />
        <GlowHalo radius={3.4}  color="#06b6d4" opacity={0.012} />

        {/* Saturn-style orbit rings */}
        <OrbitRing radius={2.35} tiltX={0.08}  tiltZ={0.05}  speed={0.28}  color="#10b981" opacity={0.65} tube={0.007} />
        <OrbitRing radius={2.75} tiltX={1.0}   tiltZ={0.4}   speed={-0.18} color="#06b6d4" opacity={0.5}  tube={0.0055} />
        <OrbitRing radius={3.2}  tiltX={1.52}  tiltZ={0.9}   speed={0.13}  color="#f59e0b" opacity={0.38} tube={0.004} />

        {/* Network */}
        <Network />

        {/* Particles */}
        <Particles count={220} />

        {/* Camera */}
        <CameraRig />
      </Canvas>
    </div>
  );
}
