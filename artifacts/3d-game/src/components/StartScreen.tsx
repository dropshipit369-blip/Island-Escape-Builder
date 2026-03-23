import { useGame } from "../context/GameContext";

export default function StartScreen() {
  const { startGame } = useGame();

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(180deg, #0a3d6b 0%, #1a78c2 40%, #87ceeb 70%, #e8c87a 85%, #c2a45c 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', 'Arial', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "35%",
          background: "linear-gradient(180deg, transparent, #87ceeb 30%, #1a78c2 100%)",
          opacity: 0.5,
        }}
      />

      <div style={{ position: "absolute", top: "15%", left: "10%", fontSize: 60, opacity: 0.7 }}>🌴</div>
      <div style={{ position: "absolute", top: "20%", right: "12%", fontSize: 50, opacity: 0.6 }}>🌴</div>
      <div style={{ position: "absolute", bottom: "25%", left: "5%", fontSize: 40, opacity: 0.6 }}>🏝️</div>
      <div style={{ position: "absolute", top: "10%", left: "45%", fontSize: 35, opacity: 0.5 }}>☀️</div>
      <div style={{ position: "absolute", bottom: "30%", right: "8%", fontSize: 45, opacity: 0.7 }}>🚣</div>

      <div
        style={{
          background: "rgba(0,0,0,0.75)",
          border: "3px solid #ffd700",
          borderRadius: 20,
          padding: "40px 60px",
          textAlign: "center",
          maxWidth: 600,
          zIndex: 10,
          backdropFilter: "blur(10px)",
        }}
      >
        <div style={{ fontSize: 56, fontWeight: 900, color: "#ffd700", letterSpacing: 2, textShadow: "0 0 30px rgba(255,215,0,0.5)", lineHeight: 1.1 }}>
          🏝️ ISLAND ESCAPE
        </div>
        <div style={{ fontSize: 20, color: "#87ceeb", marginTop: 6, marginBottom: 20, fontWeight: 500 }}>
          Build a Boat — Survive & Escape!
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.06)",
            borderRadius: 12,
            padding: "16px 20px",
            marginBottom: 24,
            textAlign: "left",
          }}
        >
          <div style={{ color: "#ffd700", fontWeight: 700, marginBottom: 10, fontSize: 15 }}>📖 HOW TO PLAY</div>
          <div style={{ color: "#ddd", fontSize: 14, lineHeight: 1.8 }}>
            🗺️ You're stranded on a tropical island — escape is the only option!<br />
            🪵 Walk near glowing resources to collect them automatically<br />
            🛠️ Visit the crafting table (marked with golden glow) at <strong style={{ color: "#ffd700" }}>(-8, 0, -5)</strong><br />
            🚣 Build all 4 raft parts to complete your escape!<br />
            🏆 Collect: Wood (🪵), Barrels (🛢️), Rope (🪢), Leaves (🌿)
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginBottom: 24 }}>
          {[
            { icon: "🪵", name: "Wood", count: "8", desc: "Logs" },
            { icon: "🛢️", name: "Barrel", count: "4", desc: "Float" },
            { icon: "🪢", name: "Rope", count: "5", desc: "Bind" },
            { icon: "🌿", name: "Leaf", count: "7", desc: "Sail" },
          ].map((r) => (
            <div
              key={r.name}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: 8,
                padding: "10px 6px",
                textAlign: "center",
                border: "1px solid rgba(255,215,0,0.2)",
              }}
            >
              <div style={{ fontSize: 28 }}>{r.icon}</div>
              <div style={{ fontSize: 12, color: "#ddd", fontWeight: 600 }}>{r.name}</div>
              <div style={{ fontSize: 11, color: "#888" }}>{r.desc}</div>
            </div>
          ))}
        </div>

        <button
          onClick={startGame}
          style={{
            padding: "16px 48px",
            fontSize: 20,
            fontWeight: 700,
            background: "linear-gradient(135deg, #ffd700, #ff8f00)",
            color: "#000",
            border: "none",
            borderRadius: 12,
            cursor: "pointer",
            letterSpacing: 2,
            boxShadow: "0 4px 20px rgba(255,215,0,0.4)",
            transition: "transform 0.1s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          🚀 START GAME
        </button>

        <div style={{ marginTop: 16, color: "#666", fontSize: 12 }}>
          WASD / Arrow Keys to move • Walk near items to collect
        </div>
      </div>
    </div>
  );
}
