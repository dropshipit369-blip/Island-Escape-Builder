import { useState } from "react";
import { useGame } from "../context/GameContext";

export default function HUD() {
  const { inventory, boatParts, buildPart, boatProgress, nearCraftingTable } = useGame();
  const [showCrafting, setShowCrafting] = useState(false);
  const [buildFeedback, setBuildFeedback] = useState<string | null>(null);

  const handleBuild = (id: string) => {
    const success = buildPart(id);
    if (success) {
      setBuildFeedback("Built successfully!");
    } else {
      setBuildFeedback("Not enough resources!");
    }
    setTimeout(() => setBuildFeedback(null), 2000);
  };

  const builtCount = boatParts.filter((p) => p.built).length;

  return (
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 16,
          left: 16,
          background: "rgba(0,0,0,0.75)",
          border: "2px solid #ffd700",
          borderRadius: 12,
          padding: "12px 16px",
          color: "white",
          fontFamily: "'Segoe UI', sans-serif",
          minWidth: 180,
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 700, color: "#ffd700", marginBottom: 8, letterSpacing: 1 }}>
          🎒 INVENTORY
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 12px", fontSize: 13 }}>
          <span>🪵 Wood</span><span style={{ color: "#8B4513", fontWeight: 700 }}>{inventory.wood}</span>
          <span>🛢️ Barrel</span><span style={{ color: "#1a5276", fontWeight: 700 }}>{inventory.barrel}</span>
          <span>🪢 Rope</span><span style={{ color: "#c4a35a", fontWeight: 700 }}>{inventory.rope}</span>
          <span>🌿 Leaf</span><span style={{ color: "#3a8c28", fontWeight: 700 }}>{inventory.leaf}</span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          background: "rgba(0,0,0,0.75)",
          border: "2px solid #4fc3f7",
          borderRadius: 12,
          padding: "12px 16px",
          color: "white",
          fontFamily: "'Segoe UI', sans-serif",
          minWidth: 200,
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 700, color: "#4fc3f7", marginBottom: 8 }}>
          🚣 BOAT PROGRESS
        </div>
        <div
          style={{
            background: "#333",
            borderRadius: 8,
            height: 14,
            marginBottom: 8,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${boatProgress * 100}%`,
              height: "100%",
              background: "linear-gradient(90deg, #4fc3f7, #0288d1)",
              borderRadius: 8,
              transition: "width 0.5s ease",
            }}
          />
        </div>
        <div style={{ fontSize: 12, color: "#aaa" }}>
          {builtCount}/{boatParts.length} parts built
        </div>
        {boatParts.map((p) => (
          <div key={p.id} style={{ fontSize: 11, marginTop: 2, color: p.built ? "#4caf50" : "#aaa" }}>
            {p.built ? "✅" : "⬜"} {p.name}
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 20,
          left: "50%",
          transform: "translateX(-50%)",
          background: "rgba(0,0,0,0.7)",
          borderRadius: 8,
          padding: "6px 16px",
          color: "white",
          fontFamily: "'Segoe UI', sans-serif",
          fontSize: 13,
          textAlign: "center",
        }}
      >
        <span style={{ color: "#aaa" }}>WASD / Arrow Keys: Move</span>
        <span style={{ margin: "0 12px", color: "#555" }}>|</span>
        <span style={{ color: "#ffd700" }}>Walk near glowing items to collect</span>
        {nearCraftingTable && (
          <>
            <span style={{ margin: "0 12px", color: "#555" }}>|</span>
            <span style={{ color: "#4fc3f7" }}>📋 Press C to open crafting</span>
          </>
        )}
      </div>

      {nearCraftingTable && (
        <div
          style={{
            position: "absolute",
            bottom: 60,
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(0,80,160,0.9)",
            border: "2px solid #4fc3f7",
            borderRadius: 10,
            padding: "8px 20px",
            color: "white",
            fontFamily: "'Segoe UI', sans-serif",
            fontSize: 14,
            fontWeight: 700,
            cursor: "pointer",
            pointerEvents: "auto",
          }}
          onClick={() => setShowCrafting(!showCrafting)}
        >
          🛠️ {showCrafting ? "Close" : "Open"} Crafting Table
        </div>
      )}

      {showCrafting && nearCraftingTable && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "rgba(10,20,40,0.97)",
            border: "2px solid #ffd700",
            borderRadius: 16,
            padding: 24,
            color: "white",
            fontFamily: "'Segoe UI', sans-serif",
            minWidth: 340,
            pointerEvents: "auto",
          }}
        >
          <div style={{ fontSize: 20, fontWeight: 700, color: "#ffd700", marginBottom: 16, textAlign: "center" }}>
            🛠️ CRAFTING TABLE
          </div>
          <div style={{ fontSize: 12, color: "#aaa", marginBottom: 12, textAlign: "center" }}>
            Build all 4 parts to complete your escape raft!
          </div>

          {buildFeedback && (
            <div
              style={{
                background: buildFeedback.includes("success") ? "#1b5e20" : "#7f0000",
                borderRadius: 6,
                padding: "6px 12px",
                marginBottom: 10,
                textAlign: "center",
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              {buildFeedback}
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {boatParts.map((part) => {
              const canAfford =
                inventory.wood >= part.cost.wood &&
                inventory.barrel >= part.cost.barrel &&
                inventory.rope >= part.cost.rope &&
                inventory.leaf >= part.cost.leaf;

              return (
                <div
                  key={part.id}
                  style={{
                    background: part.built ? "rgba(30,80,30,0.5)" : "rgba(40,40,60,0.7)",
                    border: `1px solid ${part.built ? "#4caf50" : canAfford ? "#ffd700" : "#555"}`,
                    borderRadius: 8,
                    padding: "10px 14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>
                      {part.built ? "✅ " : ""}{part.name}
                    </div>
                    <div style={{ fontSize: 11, color: "#aaa", marginBottom: 4 }}>{part.description}</div>
                    <div style={{ fontSize: 11, display: "flex", gap: 8 }}>
                      {part.cost.wood > 0 && (
                        <span style={{ color: inventory.wood >= part.cost.wood ? "#8B4513" : "#f44336" }}>
                          🪵{part.cost.wood}
                        </span>
                      )}
                      {part.cost.barrel > 0 && (
                        <span style={{ color: inventory.barrel >= part.cost.barrel ? "#1a5276" : "#f44336" }}>
                          🛢️{part.cost.barrel}
                        </span>
                      )}
                      {part.cost.rope > 0 && (
                        <span style={{ color: inventory.rope >= part.cost.rope ? "#c4a35a" : "#f44336" }}>
                          🪢{part.cost.rope}
                        </span>
                      )}
                      {part.cost.leaf > 0 && (
                        <span style={{ color: inventory.leaf >= part.cost.leaf ? "#3a8c28" : "#f44336" }}>
                          🌿{part.cost.leaf}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    disabled={part.built || !canAfford}
                    onClick={() => handleBuild(part.id)}
                    style={{
                      padding: "8px 16px",
                      background: part.built
                        ? "#4caf50"
                        : canAfford
                        ? "linear-gradient(135deg, #ffd700, #ff8f00)"
                        : "#444",
                      color: part.built ? "white" : canAfford ? "#000" : "#888",
                      border: "none",
                      borderRadius: 6,
                      fontWeight: 700,
                      fontSize: 13,
                      cursor: part.built || !canAfford ? "not-allowed" : "pointer",
                      minWidth: 70,
                    }}
                  >
                    {part.built ? "Built!" : "Build"}
                  </button>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => setShowCrafting(false)}
            style={{
              marginTop: 16,
              width: "100%",
              padding: "8px",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid #555",
              borderRadius: 6,
              color: "#aaa",
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
