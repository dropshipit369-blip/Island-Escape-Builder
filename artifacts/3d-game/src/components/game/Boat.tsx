import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useGame } from "../../context/GameContext";

export default function Boat() {
  const { boatParts } = useGame();
  const groupRef = useRef<THREE.Group>(null);

  const hasBase = boatParts.find((p) => p.id === "base")?.built ?? false;
  const hasBarrels = boatParts.find((p) => p.id === "barrels")?.built ?? false;
  const hasSail = boatParts.find((p) => p.id === "sail")?.built ?? false;
  const hasRope = boatParts.find((p) => p.id === "rope")?.built ?? false;

  useFrame((state) => {
    if (groupRef.current && hasBase) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1 - 0.1;
    }
  });

  if (!hasBase) return null;

  return (
    <group ref={groupRef} position={[-5, -0.1, 18]}>
      {[[-0.8, 0, 0], [-0.4, 0, 0], [0, 0, 0], [0.4, 0, 0], [0.8, 0, 0]].map((p, i) => (
        <mesh key={i} castShadow position={p as [number, number, number]}>
          <cylinderGeometry args={[0.16, 0.16, 3.5, 8]} rotation={[Math.PI / 2, 0, 0]} />
          <meshStandardMaterial color="#8B4513" roughness={0.9} />
        </mesh>
      ))}
      {[[-1.2, 0, 0.3], [1.2, 0, 0.3]].map((p, i) => (
        <mesh key={i} castShadow position={p as [number, number, number]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.12, 2.8, 6]} />
          <meshStandardMaterial color="#a05010" roughness={0.9} />
        </mesh>
      ))}

      {hasBarrels && (
        <>
          {[[-1.1, -0.2, 0], [1.1, -0.2, 0], [-1.1, -0.2, -0.8], [1.1, -0.2, -0.8]].map((p, i) => (
            <group key={i} position={p as [number, number, number]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.22, 0.22, 0.5, 10]} />
                <meshStandardMaterial color="#1a5276" roughness={0.5} metalness={0.3} />
              </mesh>
              {[-0.15, 0.15].map((y, j) => (
                <mesh key={j} position={[0, y, 0]}>
                  <cylinderGeometry args={[0.24, 0.24, 0.05, 10]} />
                  <meshStandardMaterial color="#555" metalness={0.8} />
                </mesh>
              ))}
            </group>
          ))}
        </>
      )}

      {hasSail && (
        <group position={[0, 0.3, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.06, 0.06, 4, 6]} />
            <meshStandardMaterial color="#5a3a10" roughness={0.9} />
          </mesh>
          <mesh position={[0.7, 0.8, 0]} rotation={[0, 0, 0.1]}>
            <boxGeometry args={[1.5, 2.2, 0.03]} />
            <meshStandardMaterial color="#f5deb3" roughness={0.8} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0.5, 1.0, 0.2]} rotation={[0.1, 0.3, 0.05]}>
            <boxGeometry args={[1.2, 0.06, 0.6]} />
            <meshStandardMaterial color="#2d6a1e" roughness={0.8} side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}

      {hasRope && (
        <>
          {[
            [[-0.8, 0.12, 0.95], [-0.4, 0.12, 0.95], [0, 0.12, 0.95], [0.4, 0.12, 0.95], [0.8, 0.12, 0.95]],
            [[-0.8, 0.12, -0.95], [-0.4, 0.12, -0.95], [0, 0.12, -0.95], [0.4, 0.12, -0.95], [0.8, 0.12, -0.95]],
          ].flat().map((p, i) => (
            <mesh key={i} position={p as [number, number, number]}>
              <sphereGeometry args={[0.05, 6, 6]} />
              <meshStandardMaterial color="#c4a35a" roughness={1} />
            </mesh>
          ))}
        </>
      )}
    </group>
  );
}
