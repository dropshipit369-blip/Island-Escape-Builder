# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── 3d-game/            # Island Escape 3D game (React Three Fiber)
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Artifacts

### `artifacts/3d-game` — Island Escape Game

A 3D browser game built with React Three Fiber. Players are stranded on a tropical island and must collect resources to build a raft and escape.

**Stack:** React, React Three Fiber (@react-three/fiber), Drei (@react-three/drei), Three.js, TypeScript

**Game Features:**
- 3D tropical island environment with ocean, palm trees, and sandy terrain
- 24 collectible resources scattered across the island (Wood, Barrels, Rope, Leaves)
- Automatic resource collection when walking near items
- Crafting table system to build 4 boat parts
- WASD / Arrow Keys movement
- Camera follows the player
- Win screen when all 4 raft parts are built

**Key Files:**
- `src/App.tsx` — Root app with game state routing
- `src/context/GameContext.tsx` — Game state management (inventory, resources, boat progress)
- `src/components/Game.tsx` — Main 3D scene setup
- `src/components/game/Player.tsx` — Player movement + resource collection
- `src/components/game/Island.tsx` — Island terrain
- `src/components/game/Ocean.tsx` — Animated ocean
- `src/components/game/ResourceItems.tsx` — Collectible items (animated, glowing)
- `src/components/game/CraftingTable.tsx` — Crafting station
- `src/components/game/Boat.tsx` — Raft built progressively
- `src/components/HUD.tsx` — Inventory, boat progress, crafting UI
- `src/components/StartScreen.tsx` — Title screen
- `src/components/WinScreen.tsx` — Victory screen

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/`.

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

### `lib/api-spec` (`@workspace/api-spec`)

OpenAPI 3.1 spec + Orval codegen config.
