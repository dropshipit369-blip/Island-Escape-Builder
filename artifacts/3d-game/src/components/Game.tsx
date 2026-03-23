import { Sky } from "@react-three/drei";
import Island from "./game/Island";
import Ocean from "./game/Ocean";
import Player from "./game/Player";
import ResourceItems from "./game/ResourceItems";
import CraftingTable from "./game/CraftingTable";
import Boat from "./game/Boat";
import PalmTrees from "./game/PalmTrees";
import Camera from "./game/Camera";

export default function Game() {
  return (
    <>
      <Sky
        distance={450000}
        sunPosition={[100, 20, 100]}
        inclination={0.6}
        azimuth={0.25}
      />
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[50, 80, 30]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={200}
        shadow-camera-left={-60}
        shadow-camera-right={60}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
      />
      <pointLight position={[-20, 10, -20]} intensity={0.3} color="#ffd700" />

      <Ocean />
      <Island />
      <PalmTrees />
      <ResourceItems />
      <CraftingTable />
      <Boat />
      <Player />
      <Camera />
    </>
  );
}
