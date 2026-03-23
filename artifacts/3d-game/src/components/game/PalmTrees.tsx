import { useMemo } from "react";
import * as THREE from "three";

const TREE_POSITIONS: [number, number, number][] = [
  [10, 0, -8], [-10, 0, -8], [14, 0, 2], [-14, 0, 2],
  [6, 0, 12], [-6, 0, 12], [18, 0, -5], [-18, 0, -5],
  [2, 0, -16], [-2, 0, -16], [12, 0, 14], [-12, 0, 14],
  [20, 0, 8], [-20, 0, 8],
];

const TREE_SCALES = [1, 0.85, 1.1, 0.9, 1.05, 0.95, 1.15, 0.8, 1.0, 1.2, 0.88, 1.05, 0.92, 1.0];

function PalmTree({ position, scale }: { position: [number, number, number]; scale: number }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 3 * scale, 0]}>
        <cylinderGeometry args={[0.2, 0.35, 6 * scale, 8]} />
        <meshStandardMaterial color="#8B6914" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0.3, 5.5 * scale, 0.2]} rotation={[0.3, 0.4, 0.3]}>
        <boxGeometry args={[3.5 * scale, 0.08, 0.8 * scale]} />
        <meshStandardMaterial color="#2d6a1e" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh castShadow position={[-0.3, 5.5 * scale, 0.2]} rotation={[0.3, -0.4, -0.3]}>
        <boxGeometry args={[3.5 * scale, 0.08, 0.8 * scale]} />
        <meshStandardMaterial color="#2d6a1e" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh castShadow position={[0, 5.8 * scale, 0.3]} rotation={[0.6, 0, 0]}>
        <boxGeometry args={[0.8 * scale, 0.08, 3.5 * scale]} />
        <meshStandardMaterial color="#3a7a25" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh castShadow position={[0, 5.8 * scale, -0.3]} rotation={[-0.6, 0, 0]}>
        <boxGeometry args={[0.8 * scale, 0.08, 3.5 * scale]} />
        <meshStandardMaterial color="#3a7a25" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh castShadow position={[0, 5.5 * scale, 0]}>
        <boxGeometry args={[0.6 * scale, 0.08, 3.0 * scale]} />
        <meshStandardMaterial color="#4a8a30" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 6.1 * scale, 0]}>
        <sphereGeometry args={[0.35, 6, 6]} />
        <meshStandardMaterial color="#5a6e28" roughness={0.9} />
      </mesh>
    </group>
  );
}

export default function PalmTrees() {
  return (
    <>
      {TREE_POSITIONS.map((pos, i) => (
        <PalmTree key={i} position={pos} scale={TREE_SCALES[i] || 1} />
      ))}
    </>
  );
}
