import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import { useGame } from "../../context/GameContext";

const ISLAND_RADIUS = 23;
const MOVE_SPEED = 7;
const COLLECT_RANGE = 2.5;
const CRAFT_RANGE = 5;

export default function Player() {
  const meshRef = useRef<THREE.Mesh>(null);
  const posRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 1, 0));
  const rotRef = useRef(0);
  const [, getKeys] = useKeyboardControls();
  const { camera } = useThree();
  const { resources, collectResource, setPlayerPosition, setNearCraftingTable } = useGame();

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    const keys = getKeys() as { forward: boolean; back: boolean; left: boolean; right: boolean; interact: boolean };
    const { forward, back, left, right } = keys;

    const camDir = new THREE.Vector3();
    camera.getWorldDirection(camDir);
    camDir.y = 0;
    camDir.normalize();

    const rightDir = new THREE.Vector3();
    rightDir.crossVectors(camDir, new THREE.Vector3(0, 1, 0)).normalize();

    const moveDir = new THREE.Vector3(0, 0, 0);
    if (forward) moveDir.add(camDir);
    if (back) moveDir.sub(camDir);
    if (right) moveDir.add(rightDir);
    if (left) moveDir.sub(rightDir);

    if (moveDir.lengthSq() > 0) {
      moveDir.normalize();
      rotRef.current = Math.atan2(moveDir.x, moveDir.z);
    }

    const nextPos = posRef.current.clone().addScaledVector(moveDir, MOVE_SPEED * delta);

    const flatDist = Math.sqrt(nextPos.x * nextPos.x + nextPos.z * nextPos.z);
    if (flatDist < ISLAND_RADIUS) {
      posRef.current.copy(nextPos);
    }
    posRef.current.y = 1;

    meshRef.current.position.copy(posRef.current);
    meshRef.current.rotation.y = rotRef.current;

    setPlayerPosition([posRef.current.x, posRef.current.y, posRef.current.z]);

    resources.forEach((r) => {
      if (!r.collected) {
        const dist = posRef.current.distanceTo(new THREE.Vector3(...r.position));
        if (dist < COLLECT_RANGE) {
          collectResource(r.id);
        }
      }
    });

    const craftTablePos = new THREE.Vector3(-8, 0, -5);
    const distToCraft = posRef.current.distanceTo(craftTablePos);
    setNearCraftingTable(distToCraft < CRAFT_RANGE);
  });

  return (
    <group ref={meshRef} position={[0, 1, 0]}>
      <mesh castShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 1.2, 8]} />
        <meshStandardMaterial color="#f5d0a9" roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0, 0.8, 0]}>
        <sphereGeometry args={[0.35, 10, 10]} />
        <meshStandardMaterial color="#f5d0a9" roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.4, 0.38, 0.15, 8]} />
        <meshStandardMaterial color="#a0522d" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[-0.5, 0.1, 0]} rotation={[0, 0, 0.4]}>
        <cylinderGeometry args={[0.1, 0.1, 0.8, 6]} />
        <meshStandardMaterial color="#f5d0a9" roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0.5, 0.1, 0]} rotation={[0, 0, -0.4]}>
        <cylinderGeometry args={[0.1, 0.1, 0.8, 6]} />
        <meshStandardMaterial color="#f5d0a9" roughness={0.7} />
      </mesh>
      <mesh castShadow position={[-0.2, -0.8, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.8, 6]} />
        <meshStandardMaterial color="#4a3020" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0.2, -0.8, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.8, 6]} />
        <meshStandardMaterial color="#4a3020" roughness={0.9} />
      </mesh>
    </group>
  );
}
