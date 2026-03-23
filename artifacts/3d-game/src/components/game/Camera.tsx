import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useGame } from "../../context/GameContext";

const CAMERA_DISTANCE = 18;
const CAMERA_HEIGHT = 12;
const LERP_SPEED = 5;

export default function Camera() {
  const { camera } = useThree();
  const { playerPosition } = useGame();
  const targetRef = useRef(new THREE.Vector3());
  const cameraRef = useRef(new THREE.Vector3(0, CAMERA_HEIGHT, CAMERA_DISTANCE));

  useFrame((_, delta) => {
    const pp = new THREE.Vector3(...playerPosition);
    targetRef.current.lerp(pp, LERP_SPEED * delta);

    const desiredCam = new THREE.Vector3(
      targetRef.current.x,
      targetRef.current.y + CAMERA_HEIGHT,
      targetRef.current.z + CAMERA_DISTANCE
    );

    cameraRef.current.lerp(desiredCam, LERP_SPEED * delta);
    camera.position.copy(cameraRef.current);
    camera.lookAt(targetRef.current.x, targetRef.current.y + 1, targetRef.current.z);
  });

  return null;
}
