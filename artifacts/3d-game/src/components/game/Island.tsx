import * as THREE from "three";
import { useMemo } from "react";

export default function Island() {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.ellipse(0, 0, 26, 20, 0, Math.PI * 2);
    return s;
  }, []);

  return (
    <group>
      <mesh receiveShadow castShadow position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <shapeGeometry args={[shape, 32]} />
        <meshStandardMaterial color="#c2a45c" roughness={1} />
      </mesh>

      <mesh receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <shapeGeometry args={[shape, 32]} />
        <meshStandardMaterial color="#5d8a3c" roughness={1} />
      </mesh>

      <mesh receiveShadow castShadow position={[0, -0.1, 0]}>
        <cylinderGeometry args={[24, 28, 1.5, 32]} />
        <meshStandardMaterial color="#c2a45c" roughness={1} />
      </mesh>

      <mesh receiveShadow castShadow position={[0, -1.2, 0]}>
        <cylinderGeometry args={[28, 32, 1.5, 32]} />
        <meshStandardMaterial color="#d4b875" roughness={1} />
      </mesh>

      <mesh receiveShadow castShadow position={[0, 0.2, 0]}>
        <cylinderGeometry args={[18, 22, 0.8, 32]} />
        <meshStandardMaterial color="#6a9e42" roughness={1} />
      </mesh>

      <mesh receiveShadow castShadow position={[0, 0.5, 0]}>
        <cylinderGeometry args={[10, 16, 1.2, 32]} />
        <meshStandardMaterial color="#4a7a2e" roughness={1} />
      </mesh>

      {[
        [12, 0.3, 0], [-12, 0.3, 0], [0, 0.3, 12], [0, 0.3, -12],
        [8, 0.3, 8], [-8, 0.3, 8], [8, 0.3, -8], [-8, 0.3, -8],
        [18, -0.2, 5], [-18, -0.2, 5], [15, -0.2, -10], [-15, -0.2, -10],
      ].map((pos, i) => (
        <mesh key={i} receiveShadow position={pos as [number, number, number]}>
          <cylinderGeometry args={[2.5, 3.5, 0.6, 16]} />
          <meshStandardMaterial color="#d4b875" roughness={1} />
        </mesh>
      ))}

      <mesh receiveShadow position={[0, -0.25, 0]}>
        <cylinderGeometry args={[7, 9, 0.5, 32]} />
        <meshStandardMaterial color="#e8c87a" roughness={0.8} />
      </mesh>
    </group>
  );
}
