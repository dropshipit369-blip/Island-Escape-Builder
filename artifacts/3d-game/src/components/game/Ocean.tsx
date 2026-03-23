import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Ocean() {
  const meshRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);

  useFrame((_, delta) => {
    timeRef.current += delta;
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(timeRef.current * 0.5) * 0.15 - 0.3;
    }
  });

  return (
    <group>
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]} receiveShadow>
        <planeGeometry args={[300, 300, 60, 60]} />
        <meshStandardMaterial
          color="#1a78c2"
          transparent
          opacity={0.88}
          roughness={0.1}
          metalness={0.2}
          envMapIntensity={1}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
        <planeGeometry args={[400, 400]} />
        <meshStandardMaterial color="#0a4a8a" roughness={1} />
      </mesh>
    </group>
  );
}
