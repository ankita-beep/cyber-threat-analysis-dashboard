import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Float, Torus } from '@react-three/drei';
import * as THREE from 'three';

export const Globe = () => {
  const globeRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  // Create random threat points on the globe
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 40; i++) {
      const phi = Math.acos(-1 + (2 * i) / 40);
      const theta = Math.sqrt(40 * Math.PI) * phi;
      const x = Math.cos(theta) * Math.sin(phi);
      const y = Math.sin(theta) * Math.sin(phi);
      const z = Math.cos(phi);
      pts.push(new THREE.Vector3(x * 1.02, y * 1.02, z * 1.02));
    }
    return pts;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.002;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.002;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = time * 0.5;
      ringRef.current.rotation.x = Math.sin(time * 0.2) * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -time * 0.3;
      ring2Ref.current.rotation.y = Math.cos(time * 0.2) * 0.2;
    }
  });

  return (
    <group>
      {/* Core Glow */}
      <Sphere args={[0.8, 32, 32]}>
        <meshBasicMaterial color="#ff6600" transparent opacity={0.1} />
      </Sphere>

      {/* Main Globe */}
      <Sphere ref={globeRef} args={[1, 64, 64]}>
        <meshStandardMaterial
          color="#050505"
          transparent
          opacity={0.9}
          roughness={0.1}
          metalness={1}
        />
      </Sphere>

      {/* Triangular Grid Overlay */}
      <Sphere args={[1.01, 20, 20]}>
        <meshBasicMaterial
          color="#ff6600"
          wireframe
          transparent
          opacity={0.15}
        />
      </Sphere>

      {/* Rotating Rings */}
      <Torus ref={ringRef} args={[1.3, 0.01, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#ff6600" transparent opacity={0.3} />
      </Torus>
      
      <Torus ref={ring2Ref} args={[1.4, 0.005, 16, 100]} rotation={[Math.PI / 2.5, 0, 0]}>
        <meshBasicMaterial color="#ff6600" transparent opacity={0.1} />
      </Torus>

      {/* Threat Points */}
      <group ref={pointsRef}>
        {points.map((pos, i) => (
          <group key={i} position={pos}>
            <mesh>
              <sphereGeometry args={[0.015, 8, 8]} />
              <meshBasicMaterial color="#ff6600" />
            </mesh>
            
            {/* Pulsing Glow for points */}
            <Float speed={2} rotationIntensity={0} floatIntensity={0.5}>
              <mesh scale={[2.5, 2.5, 2.5]}>
                <sphereGeometry args={[0.015, 8, 8]} />
                <meshBasicMaterial color="#ff6600" transparent opacity={0.2} />
              </mesh>
            </Float>
          </group>
        ))}
      </group>

      {/* Outer Atmosphere */}
      <Sphere args={[1.2, 32, 32]}>
        <meshBasicMaterial
          color="#ff6600"
          transparent
          opacity={0.03}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  );
};
