"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Points, PointMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import type { Group, Mesh, Points as ThreePoints } from "three";
import * as THREE from "three";

function CodeLine({
  position,
  width,
  color = "#67E8F9"
}: {
  position: [number, number, number];
  width: number;
  color?: string;
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={[width, 0.045, 0.012]} />
      <meshBasicMaterial color={color} transparent opacity={0.78} />
    </mesh>
  );
}

function DeveloperScene() {
  const sceneRef = useRef<Group>(null);
  const screenRef = useRef<Mesh>(null);
  const orbitRef = useRef<Group>(null);

  useFrame(({ clock, pointer }) => {
    const elapsed = clock.getElapsedTime();

    if (sceneRef.current) {
      sceneRef.current.rotation.y = -0.34 + pointer.x * 0.1;
      sceneRef.current.rotation.x = -0.08 + pointer.y * 0.05;
    }

    if (screenRef.current) {
      screenRef.current.position.y = Math.sin(elapsed * 1.1) * 0.025;
    }

    if (orbitRef.current) {
      orbitRef.current.rotation.z = elapsed * 0.18;
    }
  });

  return (
    <Float speed={1.35} rotationIntensity={0.18} floatIntensity={0.45}>
      <group ref={sceneRef} position={[0.62, -0.04, 0]} scale={1.08}>
        <mesh position={[0, -1.05, -0.08]} rotation={[0.05, 0, 0]}>
          <boxGeometry args={[3.05, 0.12, 1.02]} />
          <meshStandardMaterial color="#111827" roughness={0.42} metalness={0.32} />
        </mesh>

        <mesh position={[0, -1.18, 0.04]} rotation={[0.05, 0, 0]}>
          <boxGeometry args={[2.34, 0.05, 0.46]} />
          <meshStandardMaterial color="#1F2937" roughness={0.38} metalness={0.24} />
        </mesh>

        {Array.from({ length: 11 }).map((_, row) =>
          Array.from({ length: 6 }).map((__, column) => (
            <mesh
              key={`${row}-${column}`}
              position={[-0.92 + column * 0.37, -1.1 + row * 0.018, 0.21 - row * 0.036]}
              rotation={[0.05, 0, 0]}
            >
              <boxGeometry args={[0.21, 0.012, 0.026]} />
              <meshStandardMaterial color="#334155" roughness={0.34} metalness={0.18} />
            </mesh>
          ))
        )}

        <mesh position={[0, -0.42, -0.12]}>
          <boxGeometry args={[0.2, 0.74, 0.12]} />
          <meshStandardMaterial color="#1E293B" roughness={0.34} metalness={0.4} />
        </mesh>

        <mesh position={[0, -0.06, -0.2]}>
          <boxGeometry args={[2.72, 1.62, 0.1]} />
          <meshStandardMaterial color="#0F172A" roughness={0.24} metalness={0.46} />
        </mesh>

        <mesh ref={screenRef} position={[0, -0.06, -0.14]}>
          <boxGeometry args={[2.48, 1.34, 0.035]} />
          <meshStandardMaterial
            color="#07111F"
            emissive="#082F49"
            emissiveIntensity={0.9}
            roughness={0.22}
            metalness={0.08}
          />
        </mesh>

        <CodeLine position={[-0.78, 0.36, -0.11]} width={0.72} color="#38BDF8" />
        <CodeLine position={[-0.35, 0.2, -0.11]} width={1.38} color="#A78BFA" />
        <CodeLine position={[-0.62, 0.04, -0.11]} width={0.96} color="#22D3EE" />
        <CodeLine position={[-0.16, -0.12, -0.11]} width={1.52} color="#60A5FA" />
        <CodeLine position={[-0.68, -0.28, -0.11]} width={0.78} color="#34D399" />
        <CodeLine position={[-0.22, -0.44, -0.11]} width={1.28} color="#38BDF8" />

        <group ref={orbitRef} position={[1.05, 0.34, -0.04]}>
          <mesh>
            <torusGeometry args={[0.28, 0.006, 12, 96]} />
            <meshBasicMaterial color="#22D3EE" transparent opacity={0.64} />
          </mesh>
          <mesh rotation={[1.25, 0.16, 0]}>
            <torusGeometry args={[0.2, 0.005, 12, 96]} />
            <meshBasicMaterial color="#A78BFA" transparent opacity={0.58} />
          </mesh>
          <mesh position={[0.28, 0, 0]}>
            <sphereGeometry args={[0.028, 16, 16]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        </group>

        <mesh position={[-1.0, 0.04, -0.08]}>
          <boxGeometry args={[0.09, 0.88, 0.018]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.28} />
        </mesh>

        <mesh position={[1.38, -0.62, 0.04]} rotation={[0.22, -0.36, 0.1]}>
          <boxGeometry args={[0.54, 0.72, 0.04]} />
          <meshStandardMaterial
            color="#0F172A"
            emissive="#172554"
            emissiveIntensity={0.5}
            roughness={0.32}
            metalness={0.22}
          />
        </mesh>

        <mesh position={[1.38, -0.28, 0.08]} rotation={[0.22, -0.36, 0.1]}>
          <boxGeometry args={[0.34, 0.034, 0.008]} />
          <meshBasicMaterial color="#67E8F9" transparent opacity={0.68} />
        </mesh>
      </group>
    </Float>
  );
}

function ParticleField() {
  const pointsRef = useRef<ThreePoints>(null);
  const particles = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const radius = 2.2 + Math.random() * 3.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[index * 3 + 2] = radius * Math.cos(phi);
    }

    return positions;
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!pointsRef.current) {
      return;
    }

    pointsRef.current.rotation.y = clock.getElapsedTime() * 0.035 + pointer.x * 0.05;
    pointsRef.current.rotation.x = pointer.y * 0.04;
  });

  return (
    <Points ref={pointsRef} positions={particles} stride={3}>
      <PointMaterial
        transparent
        color="#7DD3FC"
        size={0.018}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

export function HeroGlobe() {
  return (
    <div
      className="absolute inset-0"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.7]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[2.5, 3, 4]} intensity={2.1} color="#FFFFFF" />
        <pointLight position={[-3, -1, 3]} intensity={7} color="#06B6D4" />
        <pointLight position={[3.5, 1.5, -2]} intensity={4} color="#8B5CF6" />
        <ParticleField />
        <DeveloperScene />
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
    </div>
  );
}
