'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

const SERVICES = [
  { label: 'SEO',       color: '#10b981', radius: 2.2, speed: 0.35,  phase: 0 },
  { label: 'Outreach',  color: '#06b6d4', radius: 2.2, speed: 0.35,  phase: Math.PI / 3 },
  { label: 'Links',     color: '#f59e0b', radius: 2.2, speed: 0.35,  phase: (2 * Math.PI) / 3 },
  { label: 'Guest',     color: '#a78bfa', radius: 3.2, speed: 0.22,  phase: Math.PI / 6 },
  { label: 'Web $',     color: '#10b981', radius: 3.2, speed: 0.22,  phase: (2 * Math.PI) / 6 * 2 },
  { label: 'App $',     color: '#06b6d4', radius: 3.2, speed: 0.22,  phase: (2 * Math.PI) / 6 * 3 },
  { label: 'Growth',    color: '#f59e0b', radius: 3.2, speed: 0.22,  phase: (2 * Math.PI) / 6 * 4 },
];

function Hub() {
  const ref = useRef<THREE.Mesh>(null);
  const halo1 = useRef<THREE.Mesh>(null);
  const halo2 = useRef<THREE.Mesh>(null);
  useFrame((s, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.4;
    if (halo1.current) {
      const t = Math.sin(s.clock.elapsedTime * 1.5) * 0.5 + 0.5;
      (halo1.current.material as THREE.MeshBasicMaterial).opacity = 0.06 + t * 0.06;
    }
    if (halo2.current) {
      const t = Math.sin(s.clock.elapsedTime + 1) * 0.5 + 0.5;
      (halo2.current.material as THREE.MeshBasicMaterial).opacity = 0.03 + t * 0.03;
    }
  });
  return (
    <>
      <mesh ref={halo2}>
        <sphereGeometry args={[1.1, 32, 32]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.04} side={THREE.BackSide} depthWrite={false} />
      </mesh>
      <mesh ref={halo1}>
        <sphereGeometry args={[0.75, 32, 32]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.08} side={THREE.BackSide} depthWrite={false} />
      </mesh>
      <mesh ref={ref}>
        <sphereGeometry args={[0.5, 40, 40]} />
        <meshStandardMaterial
          color="#030d18"
          roughness={0.1}
          metalness={0.9}
          emissive="#10b981"
          emissiveIntensity={0.3}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.52, 16, 16]} />
        <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.15} depthWrite={false} />
      </mesh>
    </>
  );
}

function ServiceNode({
  color, radius, speed, phase,
}: {
  color: string; radius: number; speed: number; phase: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Mesh>(null);
  const p = useMemo(() => phase, [phase]);

  useFrame((s) => {
    const t = s.clock.elapsedTime * speed + p;
    if (ref.current) {
      ref.current.position.set(Math.cos(t) * radius, Math.sin(t * 0.3) * 0.4, Math.sin(t) * radius);
    }
    if (halo.current) {
      const pulse = Math.sin(s.clock.elapsedTime * 3 + p) * 0.5 + 0.5;
      (halo.current.material as THREE.MeshBasicMaterial).opacity = 0.08 + pulse * 0.14;
      halo.current.scale.setScalar(1 + pulse * 0.25);
    }
  });

  return (
    <group ref={ref}>
      <mesh ref={halo}>
        <sphereGeometry args={[0.13, 8, 8]} />
        <meshBasicMaterial color={color} transparent opacity={0.1} depthWrite={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.065, 10, 10]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

function OrbitTrail({ radius, tilt = 0 }: { radius: number; tilt?: number }) {
  return (
    <mesh rotation={[Math.PI / 2 + tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.004, 6, 120]} />
      <meshBasicMaterial color="#10b981" transparent opacity={0.1} depthWrite={false} />
    </mesh>
  );
}

function ConnectingLines() {
  const lines = useMemo(() =>
    SERVICES.map((_, i) => ({
      key: i,
      points: [[0, 0, 0], [0, 0, 0]] as [[number, number, number], [number, number, number]],
    })),
  []);
  const refs = useRef<Array<THREE.Line | null>>([]);

  useFrame((s) => {
    SERVICES.forEach((svc, i) => {
      const t = s.clock.elapsedTime * svc.speed + svc.phase;
      const x = Math.cos(t) * svc.radius;
      const y = Math.sin(t * 0.3) * 0.4;
      const z = Math.sin(t) * svc.radius;
      const line = refs.current[i];
      if (line) {
        const pos = line.geometry.attributes.position as THREE.BufferAttribute;
        pos.setXYZ(1, x, y, z);
        pos.needsUpdate = true;
      }
    });
  });

  return (
    <>
      {lines.map(({ key }) => (
        <line key={key} ref={(el) => { refs.current[key] = el as unknown as THREE.Line; }}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array([0, 0, 0, 0, 0, 0]), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color={SERVICES[key].color} transparent opacity={0.2} />
        </line>
      ))}
    </>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const { positions, colors } = useMemo(() => {
    const n = 120;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const palette = [new THREE.Color('#10b981'), new THREE.Color('#06b6d4'), new THREE.Color('#f59e0b')];
    for (let i = 0; i < n; i++) {
      const r = 3.8 + Math.random() * 1.5;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(Math.random() * 2 - 1);
      pos[i*3]   = r * Math.sin(ph) * Math.cos(th);
      pos[i*3+1] = r * Math.sin(ph) * Math.sin(th);
      pos[i*3+2] = r * Math.cos(ph);
      const c = palette[i % 3];
      col[i*3] = c.r; col[i*3+1] = c.g; col[i*3+2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += dt * 0.05; });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} transparent opacity={0.7} sizeAttenuation vertexColors depthWrite={false} />
    </points>
  );
}

function CameraRig() {
  useFrame((s) => {
    s.camera.position.lerp(new THREE.Vector3(s.mouse.x * 0.8, s.mouse.y * 0.4 + 0.5, 7), 0.04);
    s.camera.lookAt(0, 0, 0);
  });
  return null;
}

export function EcosystemOrbit() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 1.5, 7], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[5, 5, 5]} color="#10b981" intensity={4} />
        <pointLight position={[-5, -3, -5]} color="#06b6d4" intensity={2} />
        <pointLight position={[0, 5, -3]} color="#f59e0b" intensity={0.6} />

        <Hub />

        <OrbitTrail radius={2.2} />
        <OrbitTrail radius={3.2} tilt={0.1} />

        {SERVICES.map((svc, i) => (
          <ServiceNode key={i} {...svc} />
        ))}

        <ConnectingLines />
        <Particles />
        <CameraRig />
      </Canvas>
    </div>
  );
}
