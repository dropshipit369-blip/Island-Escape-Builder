import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { KeyboardControls } from "@react-three/drei";
import Game from "./components/Game";
import HUD from "./components/HUD";
import StartScreen from "./components/StartScreen";
import WinScreen from "./components/WinScreen";
import { GameProvider, useGame } from "./context/GameContext";

enum Controls {
  forward = "forward",
  back = "back",
  left = "left",
  right = "right",
  interact = "interact",
}

const keyMap = [
  { name: Controls.forward, keys: ["ArrowUp", "KeyW"] },
  { name: Controls.back, keys: ["ArrowDown", "KeyS"] },
  { name: Controls.left, keys: ["ArrowLeft", "KeyA"] },
  { name: Controls.right, keys: ["ArrowRight", "KeyD"] },
  { name: Controls.interact, keys: ["KeyE", "Space"] },
];

function GameScene() {
  const { gameState } = useGame();

  if (gameState === "start") {
    return <StartScreen />;
  }

  if (gameState === "won") {
    return <WinScreen />;
  }

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      <KeyboardControls map={keyMap}>
        <Canvas
          shadows
          camera={{ position: [0, 15, 20], fov: 60 }}
          style={{ background: "#87ceeb" }}
          gl={{ antialias: true, alpha: false }}
        >
          <Game />
        </Canvas>
        <HUD />
      </KeyboardControls>
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <div style={{ position: "relative", width: "100vw", height: "100vh", overflow: "hidden" }}>
        <GameScene />
      </div>
    </GameProvider>
  );
}
