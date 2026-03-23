import { useState, useEffect } from "react";
import { useGame } from "../context/GameContext";

export default function StartScreen() {
  const { startGame } = useGame();
  const [phase, setPhase] = useState<"idle" | "zooming" | "flash" | "done">("idle");
  const [titleVisible, setTitleVisible] = useState(false);
  const [uiVisible, setUiVisible] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setTitleVisible(true), 300);
    const t2 = setTimeout(() => setUiVisible(true), 800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const handleStart = () => {
    if (phase !== "idle") return;
    setPhase("zooming");
    setTimeout(() => setPhase("flash"), 1000);
    setTimeout(() => setPhase("done"), 1400);
    setTimeout(() => startGame(), 1500);
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        position: "relative",
        fontFamily: "'Segoe UI', 'Arial Black', sans-serif",
        cursor: phase === "idle" ? "default" : "default",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/thumbnail.png')",
          backgroundSize: "cover",
          backgroundPosition: "center 20%",
          transformOrigin: "center center",
          transition: phase === "zooming" ? "transform 1.1s cubic-bezier(0.25, 0, 0.5, 1), filter 1.1s ease" : "none",
          transform: phase === "zooming" || phase === "flash" || phase === "done"
            ? "scale(1.25)"
            : "scale(1.0)",
          filter: phase === "zooming"
            ? "brightness(1.4) blur(2px)"
            : phase === "flash" || phase === "done"
            ? "brightness(3) blur(6px)"
            : "brightness(0.85)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.0) 30%, rgba(0,0,0,0.05) 60%, rgba(0,0,0,0.75) 100%)",
          transition: phase === "zooming" ? "opacity 1.0s ease" : "none",
          opacity: phase === "zooming" || phase === "flash" || phase === "done" ? 0 : 1,
        }}
      />

      {(phase === "flash" || phase === "done") && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "white",
            opacity: phase === "flash" ? 1 : 0,
            transition: phase === "done" ? "opacity 0.4s ease" : "none",
            zIndex: 100,
          }}
        />
      )}

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingBottom: 60,
          zIndex: 10,
        }}
      >
        <div
          style={{
            textAlign: "center",
            transition: "opacity 0.8s ease, transform 0.8s cubic-bezier(0.34,1.56,0.64,1)",
            opacity: titleVisible && phase === "idle" ? 1 : 0,
            transform: titleVisible && phase === "idle" ? "translateY(0) scale(1)" : "translateY(30px) scale(0.95)",
          }}
        >
          <div
            style={{
              fontSize: "clamp(52px, 9vw, 96px)",
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: 4,
              lineHeight: 1.0,
              textShadow: `
                0 0 0px #000,
                3px 3px 0px #ff6b00,
                6px 6px 0px #cc4400,
                0 0 40px rgba(255,140,0,0.8),
                0 0 80px rgba(255,100,0,0.4)
              `,
              textTransform: "uppercase",
            }}
          >
            ISLAND
          </div>
          <div
            style={{
              fontSize: "clamp(52px, 9vw, 96px)",
              fontWeight: 900,
              color: "#FFD700",
              letterSpacing: 4,
              lineHeight: 1.05,
              textShadow: `
                3px 3px 0px #b8860b,
                6px 6px 0px #8B6914,
                0 0 40px rgba(255,215,0,0.9),
                0 0 80px rgba(255,180,0,0.5)
              `,
              textTransform: "uppercase",
            }}
          >
            ESCAPE
          </div>
        </div>

        <div
          style={{
            marginTop: 10,
            fontSize: "clamp(14px, 2.2vw, 20px)",
            color: "#fff",
            fontWeight: 600,
            letterSpacing: 3,
            textTransform: "uppercase",
            textShadow: "0 2px 12px rgba(0,0,0,0.9), 0 0 30px rgba(0,0,0,0.7)",
            transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
            opacity: titleVisible && phase === "idle" ? 1 : 0,
            transform: titleVisible && phase === "idle" ? "translateY(0)" : "translateY(20px)",
          }}
        >
          🏝️ Build a Raft · Survive · Escape 🚣
        </div>

        <div
          style={{
            marginTop: 32,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            transition: "opacity 0.8s ease, transform 0.8s ease",
            opacity: uiVisible && phase === "idle" ? 1 : 0,
            transform: uiVisible && phase === "idle" ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <button
            onClick={handleStart}
            style={{
              padding: "18px 64px",
              fontSize: "clamp(16px, 2.5vw, 22px)",
              fontWeight: 900,
              background: "linear-gradient(135deg, #FFD700 0%, #FF8C00 50%, #FF4500 100%)",
              color: "#000",
              border: "3px solid rgba(255,255,255,0.6)",
              borderRadius: 50,
              cursor: "pointer",
              letterSpacing: 3,
              textTransform: "uppercase",
              boxShadow: `
                0 0 0 4px rgba(255,140,0,0.3),
                0 8px 32px rgba(255,100,0,0.5),
                0 2px 8px rgba(0,0,0,0.5)
              `,
              transition: "transform 0.15s ease, box-shadow 0.15s ease",
              animation: "pulse 2s ease-in-out infinite",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.08)";
              e.currentTarget.style.boxShadow = "0 0 0 6px rgba(255,140,0,0.4), 0 12px 40px rgba(255,100,0,0.7), 0 2px 8px rgba(0,0,0,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 0 0 4px rgba(255,140,0,0.3), 0 8px 32px rgba(255,100,0,0.5), 0 2px 8px rgba(0,0,0,0.5)";
            }}
          >
            🚀 START GAME
          </button>

          <div
            style={{
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(8px)",
              borderRadius: 10,
              padding: "10px 24px",
              fontSize: 13,
              color: "rgba(255,255,255,0.8)",
              letterSpacing: 1,
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          >
            WASD / Arrow Keys to move &nbsp;·&nbsp; Walk near items to collect &nbsp;·&nbsp; Craft at the golden table
          </div>

          <div style={{ display: "flex", gap: 16, marginTop: 4 }}>
            {[
              { icon: "🪵", label: "Wood" },
              { icon: "🛢️", label: "Barrel" },
              { icon: "🪢", label: "Rope" },
              { icon: "🌿", label: "Leaf" },
            ].map((r) => (
              <div
                key={r.label}
                style={{
                  background: "rgba(0,0,0,0.45)",
                  backdropFilter: "blur(6px)",
                  border: "1px solid rgba(255,215,0,0.3)",
                  borderRadius: 10,
                  padding: "8px 14px",
                  textAlign: "center",
                  fontSize: 11,
                  color: "rgba(255,255,255,0.85)",
                  fontWeight: 600,
                  letterSpacing: 0.5,
                }}
              >
                <div style={{ fontSize: 22, marginBottom: 3 }}>{r.icon}</div>
                {r.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 4px rgba(255,140,0,0.3), 0 8px 32px rgba(255,100,0,0.5), 0 2px 8px rgba(0,0,0,0.5); }
          50% { box-shadow: 0 0 0 8px rgba(255,140,0,0.5), 0 12px 48px rgba(255,100,0,0.7), 0 2px 8px rgba(0,0,0,0.5); }
        }
      `}</style>
    </div>
  );
}
