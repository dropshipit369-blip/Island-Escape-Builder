import { useState, useEffect } from "react";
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

function WebGLFallback() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(180deg, #0a3d6b 0%, #1a78c2 60%, #87ceeb 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', sans-serif",
        color: "white",
        textAlign: "center",
        padding: 24,
      }}
    >
      <div style={{ fontSize: 60, marginBottom: 16 }}>🎮</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: "#ffd700", marginBottom: 12 }}>
        Island Escape
      </div>
      <div style={{ fontSize: 16, color: "#87ceeb", maxWidth: 400, lineHeight: 1.6 }}>
        Your browser doesn't support WebGL (3D graphics). Please try opening this game
        in Chrome, Firefox, or Edge for the full experience!
      </div>
      <div style={{ marginTop: 24, fontSize: 40 }}>🌴🏝️🚣</div>
    </div>
  );
}

function GameScene() {
  const { gameState } = useGame();
  const [webglError, setWebglError] = useState(false);

  if (webglError) return <WebGLFallback />;
  if (gameState === "start") return <StartScreen />;
  if (gameState === "won") return <WinScreen />;

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      <KeyboardControls map={keyMap}>
        <Canvas
          shadows
          camera={{ position: [0, 15, 20], fov: 60 }}
          style={{ background: "#87ceeb" }}
          onCreated={({ gl }) => {
            if (!gl) setWebglError(true);
          }}
          gl={{ antialias: true, alpha: false }}
          frameloop="always"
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
      <GameScene />
    </GameProvider>
  );
}
