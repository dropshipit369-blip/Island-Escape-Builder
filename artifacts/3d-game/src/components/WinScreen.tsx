import { useGame } from "../context/GameContext";

export default function WinScreen() {
  const { resetGame } = useGame();

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(180deg, #0a1628 0%, #0a3d6b 30%, #1a78c2 60%, #87ceeb 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', 'Arial', sans-serif",
        overflow: "hidden",
      }}
    >
      {["🌟", "⭐", "✨", "🌟", "✨", "⭐", "🌟", "✨"].map((star, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: `${Math.random() * 80 + 5}%`,
            left: `${(i / 8) * 100 + 5}%`,
            fontSize: `${20 + i * 4}px`,
            opacity: 0.7,
            animation: `float ${2 + i * 0.3}s ease-in-out infinite alternate`,
          }}
        >
          {star}
        </div>
      ))}

      <div
        style={{
          background: "rgba(0,0,0,0.8)",
          border: "3px solid #ffd700",
          borderRadius: 24,
          padding: "50px 70px",
          textAlign: "center",
          maxWidth: 550,
          zIndex: 10,
        }}
      >
        <div style={{ fontSize: 80, marginBottom: 8 }}>🏆</div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 900,
            color: "#ffd700",
            letterSpacing: 2,
            textShadow: "0 0 40px rgba(255,215,0,0.6)",
            lineHeight: 1.1,
          }}
        >
          YOU ESCAPED!
        </div>
        <div style={{ fontSize: 20, color: "#87ceeb", marginTop: 8, marginBottom: 24 }}>
          Your raft is complete — freedom awaits! 🚣
        </div>

        <div
          style={{
            background: "rgba(255,215,0,0.08)",
            border: "1px solid rgba(255,215,0,0.3)",
            borderRadius: 12,
            padding: "20px",
            marginBottom: 28,
          }}
        >
          <div style={{ fontSize: 16, color: "#ddd", lineHeight: 1.9 }}>
            🪵 Bamboo Base — <span style={{ color: "#4caf50" }}>Built!</span><br />
            🛢️ Float Barrels — <span style={{ color: "#4caf50" }}>Built!</span><br />
            🌿 Leaf Sail — <span style={{ color: "#4caf50" }}>Built!</span><br />
            🪢 Rope Bindings — <span style={{ color: "#4caf50" }}>Built!</span>
          </div>
        </div>

        <div style={{ fontSize: 18, color: "#aaa", marginBottom: 28 }}>
          🌊 You sail off into the horizon, leaving the island behind!
        </div>

        <button
          onClick={resetGame}
          style={{
            padding: "16px 48px",
            fontSize: 18,
            fontWeight: 700,
            background: "linear-gradient(135deg, #ffd700, #ff8f00)",
            color: "#000",
            border: "none",
            borderRadius: 12,
            cursor: "pointer",
            letterSpacing: 1,
            boxShadow: "0 4px 20px rgba(255,215,0,0.4)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          🔄 Play Again
        </button>
      </div>
    </div>
  );
}
