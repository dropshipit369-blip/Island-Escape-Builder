import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useGame } from "../../context/GameContext";

function WoodLog({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 1.2;
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.15;
    }
  });
  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.18, 0.18, 0.9, 8]} />
        <meshStandardMaterial color="#8B4513" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.46, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.02, 8]} />
        <meshStandardMaterial color="#a05a2c" />
      </mesh>
      <mesh position={[0, -0.46, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.02, 8]} />
        <meshStandardMaterial color="#a05a2c" />
      </mesh>
      <pointLight color="#f0a050" intensity={0.4} distance={3} />
    </group>
  );
}

function Barrel({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.8;
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5 + 1) * 0.15;
    }
  });
  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.55, 10]} />
        <meshStandardMaterial color="#1a5276" roughness={0.5} metalness={0.3} />
      </mesh>
      {[-0.2, 0, 0.2].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.06, 10]} />
          <meshStandardMaterial color="#555555" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
      <pointLight color="#4fc3f7" intensity={0.5} distance={3} />
    </group>
  );
}

function RopeCoil({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 1.5;
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2.5 + 2) * 0.15;
    }
  });
  return (
    <group ref={ref} position={position}>
      <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.22, 0.06, 6, 16]} />
        <meshStandardMaterial color="#c4a35a" roughness={1} />
      </mesh>
      <mesh castShadow rotation={[Math.PI / 2, 0.4, 0]}>
        <torusGeometry args={[0.15, 0.05, 6, 12]} />
        <meshStandardMaterial color="#b8943e" roughness={1} />
      </mesh>
      <pointLight color="#ffd700" intensity={0.4} distance={3} />
    </group>
  );
}

function Leaf({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 1.0;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 2 + 3) * 0.2;
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2 + 3) * 0.15;
    }
  });
  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <boxGeometry args={[0.6, 0.04, 0.35]} />
        <meshStandardMaterial color="#3a8c28" roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
      <mesh castShadow rotation={[0, 0.5, 0]}>
        <boxGeometry args={[0.5, 0.04, 0.3]} />
        <meshStandardMaterial color="#2d7020" roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
      <pointLight color="#66bb6a" intensity={0.3} distance={3} />
    </group>
  );
}

export default function ResourceItems() {
  const { resources } = useGame();

  return (
    <>
      {resources.filter((r) => !r.collected).map((r) => {
        switch (r.type) {
          case "wood":
            return <WoodLog key={r.id} position={r.position} />;
          case "barrel":
            return <Barrel key={r.id} position={r.position} />;
          case "rope":
            return <RopeCoil key={r.id} position={r.position} />;
          case "leaf":
            return <Leaf key={r.id} position={r.position} />;
          default:
            return null;
        }
      })}
    </>
  );
}
