import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function CraftingTable() {
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (glowRef.current) {
      const m = glowRef.current.material as THREE.MeshStandardMaterial;
      m.emissiveIntensity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <group position={[-8, 0, -5]}>
      <mesh castShadow receiveShadow position={[0, 0.5, 0]}>
        <boxGeometry args={[2.5, 1, 1.8]} />
        <meshStandardMaterial color="#8B6914" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[0, 1.05, 0]}>
        <boxGeometry args={[2.7, 0.1, 2]} />
        <meshStandardMaterial color="#a07820" roughness={0.7} />
      </mesh>
      {[[-0.9, -0.25, -0.6], [0.9, -0.25, -0.6], [-0.9, -0.25, 0.6], [0.9, -0.25, 0.6]].map((p, i) => (
        <mesh key={i} castShadow position={p as [number, number, number]}>
          <cylinderGeometry args={[0.1, 0.1, 0.5, 6]} />
          <meshStandardMaterial color="#5a3a10" roughness={0.9} />
        </mesh>
      ))}
      <mesh castShadow position={[0, 0.6, 0.2]}>
        <boxGeometry args={[1.5, 0.5, 0.05]} />
        <meshStandardMaterial color="#c4a35a" roughness={1} />
      </mesh>

      <mesh ref={glowRef} position={[0, 1.3, 0]}>
        <sphereGeometry args={[0.25, 12, 12]} />
        <meshStandardMaterial
          color="#ffd700"
          emissive="#ffd700"
          emissiveIntensity={0.5}
          transparent
          opacity={0.7}
        />
      </mesh>
      <pointLight position={[0, 1.5, 0]} color="#ffd700" intensity={1} distance={6} />

      <mesh position={[0, 2.5, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.05, 2, 0.05]} />
        <meshStandardMaterial color="#888888" />
      </mesh>
      <mesh position={[0, 3.5, 0]}>
        <boxGeometry args={[1.2, 0.6, 0.05]} />
        <meshStandardMaterial color="#f5f5dc" />
      </mesh>
    </group>
  );
}
