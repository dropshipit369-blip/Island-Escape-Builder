import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export type GameState = "start" | "playing" | "won";

export interface Resource {
  id: string;
  type: "wood" | "barrel" | "rope" | "leaf";
  position: [number, number, number];
  collected: boolean;
}

export interface BoatPart {
  id: string;
  name: string;
  cost: { wood: number; barrel: number; rope: number; leaf: number };
  built: boolean;
  description: string;
}

export interface GameContextType {
  gameState: GameState;
  setGameState: (state: GameState) => void;
  resources: Resource[];
  collectResource: (id: string) => void;
  inventory: { wood: number; barrel: number; rope: number; leaf: number };
  boatParts: BoatPart[];
  buildPart: (id: string) => boolean;
  boatProgress: number;
  playerPosition: [number, number, number];
  setPlayerPosition: (pos: [number, number, number]) => void;
  nearCraftingTable: boolean;
  setNearCraftingTable: (near: boolean) => void;
  startGame: () => void;
  resetGame: () => void;
}

const initialBoatParts: BoatPart[] = [
  {
    id: "base",
    name: "Bamboo Base",
    cost: { wood: 5, barrel: 0, rope: 1, leaf: 0 },
    built: false,
    description: "The foundation logs of the raft",
  },
  {
    id: "barrels",
    name: "Float Barrels",
    cost: { wood: 0, barrel: 2, rope: 1, leaf: 0 },
    built: false,
    description: "Barrels to keep the raft afloat",
  },
  {
    id: "sail",
    name: "Leaf Sail",
    cost: { wood: 2, barrel: 0, rope: 2, leaf: 4 },
    built: false,
    description: "A sail made from palm leaves",
  },
  {
    id: "rope",
    name: "Rope Bindings",
    cost: { wood: 0, barrel: 0, rope: 3, leaf: 0 },
    built: false,
    description: "Tie everything together",
  },
];

function generateResources(): Resource[] {
  const configs: Array<{ pos: [number, number, number]; type: "wood" | "barrel" | "rope" | "leaf" }> = [
    { pos: [8, 0.5, -3], type: "wood" },
    { pos: [12, 0.5, 5], type: "wood" },
    { pos: [6, 0.5, 8], type: "wood" },
    { pos: [-8, 0.5, 4], type: "wood" },
    { pos: [-12, 0.5, -2], type: "wood" },
    { pos: [15, 0.5, -8], type: "wood" },
    { pos: [-5, 0.5, -10], type: "wood" },
    { pos: [10, 0.5, 12], type: "wood" },
    { pos: [-15, 0.5, 8], type: "barrel" },
    { pos: [4, 0.5, -14], type: "barrel" },
    { pos: [-3, 0.5, 14], type: "barrel" },
    { pos: [18, 0.5, 2], type: "barrel" },
    { pos: [-18, 0.5, -5], type: "rope" },
    { pos: [14, 0.5, -14], type: "rope" },
    { pos: [-14, 0.5, 12], type: "rope" },
    { pos: [3, 0.5, 10], type: "rope" },
    { pos: [-7, 0.5, -6], type: "rope" },
    { pos: [16, 0.5, 8], type: "leaf" },
    { pos: [-10, 0.5, -14], type: "leaf" },
    { pos: [8, 0.5, -18], type: "leaf" },
    { pos: [22, 0.5, -4], type: "leaf" },
    { pos: [-20, 0.5, 3], type: "leaf" },
    { pos: [0, 0.5, 18], type: "leaf" },
    { pos: [12, 0.5, 18], type: "leaf" },
  ];
  return configs.map((c, i) => ({
    id: `resource-${i}`,
    type: c.type,
    position: c.pos,
    collected: false,
  }));
}

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>("start");
  const [resources, setResources] = useState<Resource[]>(generateResources());
  const [inventory, setInventory] = useState({ wood: 0, barrel: 0, rope: 0, leaf: 0 });
  const [boatParts, setBoatParts] = useState<BoatPart[]>(initialBoatParts);
  const [playerPosition, setPlayerPosition] = useState<[number, number, number]>([0, 1, 0]);
  const [nearCraftingTable, setNearCraftingTable] = useState(false);

  const boatProgress = boatParts.filter((p) => p.built).length / boatParts.length;

  const collectResource = useCallback((id: string) => {
    setResources((prev) => {
      const resource = prev.find((r) => r.id === id);
      if (!resource || resource.collected) return prev;
      setInventory((inv) => ({
        ...inv,
        [resource.type]: inv[resource.type] + 1,
      }));
      return prev.map((r) => (r.id === id ? { ...r, collected: true } : r));
    });
  }, []);

  const buildPart = useCallback(
    (id: string): boolean => {
      const part = boatParts.find((p) => p.id === id);
      if (!part || part.built) return false;

      const canAfford =
        inventory.wood >= part.cost.wood &&
        inventory.barrel >= part.cost.barrel &&
        inventory.rope >= part.cost.rope &&
        inventory.leaf >= part.cost.leaf;

      if (!canAfford) return false;

      setInventory((inv) => ({
        wood: inv.wood - part.cost.wood,
        barrel: inv.barrel - part.cost.barrel,
        rope: inv.rope - part.cost.rope,
        leaf: inv.leaf - part.cost.leaf,
      }));

      let newParts: BoatPart[] = [];
      setBoatParts((prev) => {
        newParts = prev.map((p) => (p.id === id ? { ...p, built: true } : p));
        return newParts;
      });

      const allBuilt = boatParts.filter((p) => p.id !== id && p.built).length + 1 === boatParts.length;
      if (allBuilt) {
        setTimeout(() => setGameState("won"), 1200);
      }

      return true;
    },
    [boatParts, inventory]
  );

  const startGame = useCallback(() => {
    setGameState("playing");
  }, []);

  const resetGame = useCallback(() => {
    setResources(generateResources());
    setInventory({ wood: 0, barrel: 0, rope: 0, leaf: 0 });
    setBoatParts(initialBoatParts);
    setPlayerPosition([0, 1, 0]);
    setNearCraftingTable(false);
    setGameState("start");
  }, []);

  return (
    <GameContext.Provider
      value={{
        gameState,
        setGameState,
        resources,
        collectResource,
        inventory,
        boatParts,
        buildPart,
        boatProgress,
        playerPosition,
        setPlayerPosition,
        nearCraftingTable,
        setNearCraftingTable,
        startGame,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}
