import { useState, useEffect, useRef } from "react";
import { useGame } from "../context/GameContext";

type Phase = "static" | "awakening" | "alive" | "starting" | "flash" | "done";

export default function StartScreen() {
  const { startGame } = useGame();
  const [phase, setPhase] = useState<Phase>("static");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);

  interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    opacity: number;
    color: string;
    life: number;
    maxLife: number;
    type: "leaf" | "drop" | "spark";
  }

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("awakening"), 800);
    const t2 = setTimeout(() => setPhase("alive"), 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || phase === "static" || phase === "flash" || phase === "done") return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#4caf50", "#81c784", "#a5d6a7", "#ffeb3b", "#fff9c4", "#ffffff"];

    function spawnParticle() {
      const type = Math.random() < 0.5 ? "leaf" : Math.random() < 0.5 ? "drop" : "spark";
      particlesRef.current.push({
        x: Math.random() * canvas!.width,
        y: type === "drop" ? Math.random() * canvas!.height * 0.4 : canvas!.height * (0.5 + Math.random() * 0.5),
        vx: (Math.random() - 0.5) * (type === "leaf" ? 1.5 : 0.3),
        vy: type === "leaf" ? -(Math.random() * 1.5 + 0.5) : (type === "drop" ? Math.random() * 2 + 1 : -(Math.random() * 3 + 1)),
        size: type === "spark" ? Math.random() * 3 + 1 : Math.random() * 8 + 4,
        opacity: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0,
        maxLife: Math.random() * 120 + 60,
        type,
      });
    }

    let frame = 0;
    function animate() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (frame % 3 === 0 && particlesRef.current.length < 80) spawnParticle();

      particlesRef.current = particlesRef.current.filter((p) => p.life < p.maxLife);
      particlesRef.current.forEach((p) => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx += (Math.random() - 0.5) * 0.1;
        p.opacity = p.life < 10 ? p.life / 10 : Math.max(0, 1 - (p.life - p.maxLife * 0.6) / (p.maxLife * 0.4));

        ctx.save();
        ctx.globalAlpha = p.opacity * 0.85;

        if (p.type === "leaf") {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.life * 0.05);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.4, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === "drop") {
          ctx.fillStyle = "rgba(100,180,255,0.7)";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 6;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      if (phase === "alive" || phase === "awakening") {
        const t = Date.now() / 1000;
        const rays = 6;
        for (let i = 0; i < rays; i++) {
          const angle = (i / rays) * Math.PI * 2 + t * 0.08;
          const cx = canvas.width * 0.62;
          const cy = canvas.height * 0.22;
          const grd = ctx.createLinearGradient(cx, cy, cx + Math.cos(angle) * 900, cy + Math.sin(angle) * 900);
          grd.addColorStop(0, "rgba(255,230,100,0.09)");
          grd.addColorStop(1, "rgba(255,200,50,0)");
          ctx.save();
          ctx.globalAlpha = 0.7;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, 900, angle - 0.08, angle + 0.08);
          ctx.closePath();
          ctx.fillStyle = grd;
          ctx.fill();
          ctx.restore();
        }

        const waveCount = 4;
        for (let w = 0; w < waveCount; w++) {
          const yBase = canvas.height * (0.62 + w * 0.055);
          ctx.save();
          ctx.globalAlpha = 0.06 + w * 0.015;
          ctx.strokeStyle = `rgba(120,200,255,1)`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = 0; x <= canvas.width; x += 4) {
            const y = yBase + Math.sin((x / 80) + t * (1.2 + w * 0.3)) * (5 + w * 3);
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.restore();
        }
      }

      frame++;
      animFrameRef.current = requestAnimationFrame(animate);
    }

    animate();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [phase]);

  const handleStart = () => {
    if (phase === "starting" || phase === "flash" || phase === "done") return;
    setPhase("starting");
    setTimeout(() => setPhase("flash"), 1100);
    setTimeout(() => { setPhase("done"); startGame(); }, 1700);
  };

  const isAlive = phase === "alive" || phase === "awakening";
  const isStarting = phase === "starting" || phase === "flash" || phase === "done";

  return (
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden", position: "relative", fontFamily: "'Segoe UI', 'Arial Black', sans-serif" }}>

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/thumbnail-cartoon.png')",
          backgroundSize: "cover",
          backgroundPosition: "center 20%",
          transformOrigin: "60% 30%",
          willChange: "transform, filter",
          transition: isStarting
            ? "transform 1.2s cubic-bezier(0.2, 0, 0.4, 1), filter 1.2s ease, opacity 0.8s ease"
            : phase === "awakening" || phase === "alive"
            ? "filter 1.5s ease"
            : "none",
          animation: phase === "alive" ? "kenburns 18s ease-in-out infinite alternate" : phase === "awakening" ? "kenburns-start 1.4s ease-out forwards" : "none",
          transform: isStarting ? "scale(1.6) translateY(-5%)" : undefined,
          filter: isStarting
            ? "brightness(2.5) saturate(1.5) blur(8px)"
            : phase === "alive" || phase === "awakening"
            ? "brightness(1.05) saturate(1.15)"
            : "brightness(0.82) saturate(0.9)",
          opacity: phase === "done" ? 0 : 1,
        }}
      />

      {phase !== "static" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 70% 50% at 62% 22%, rgba(255,220,80,0.18) 0%, transparent 70%)",
            pointerEvents: "none",
            animation: "sunpulse 3s ease-in-out infinite",
            opacity: isStarting ? 0 : 1,
            transition: "opacity 0.6s ease",
          }}
        />
      )}

      {phase !== "static" && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "40%",
            background: "linear-gradient(to top, rgba(0,40,100,0.55) 0%, rgba(10,80,180,0.25) 40%, transparent 100%)",
            pointerEvents: "none",
            opacity: isStarting ? 0 : 1,
            transition: "opacity 0.6s ease",
          }}
        />
      )}

      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: isStarting ? 0 : 1,
          transition: "opacity 0.5s ease",
        }}
      />

      {(phase === "flash") && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "white",
            zIndex: 90,
            animation: "flashin 0.6s ease-out forwards",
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
          paddingBottom: 52,
          zIndex: 10,
        }}
      >
        <div
          style={{
            textAlign: "center",
            transition: "opacity 0.9s ease, transform 0.9s cubic-bezier(0.34,1.56,0.64,1)",
            opacity: phase !== "static" && !isStarting ? 1 : 0,
            transform: phase !== "static" && !isStarting ? "translateY(0) scale(1)" : "translateY(40px) scale(0.9)",
          }}
        >
          <div style={{
            fontSize: "clamp(58px, 10vw, 104px)",
            fontWeight: 900,
            color: "#fff",
            letterSpacing: 5,
            lineHeight: 1.0,
            textShadow: "3px 3px 0 #e65000, 6px 6px 0 #a03000, 0 0 50px rgba(255,120,0,0.9), 0 0 100px rgba(255,80,0,0.5)",
            textTransform: "uppercase",
          }}>ISLAND</div>
          <div style={{
            fontSize: "clamp(58px, 10vw, 104px)",
            fontWeight: 900,
            color: "#FFD700",
            letterSpacing: 5,
            lineHeight: 1.05,
            textShadow: "3px 3px 0 #b8860b, 6px 6px 0 #7a5800, 0 0 50px rgba(255,220,0,1), 0 0 100px rgba(255,180,0,0.6)",
            textTransform: "uppercase",
          }}>ESCAPE</div>
        </div>

        <div style={{
          marginTop: 8,
          fontSize: "clamp(13px, 2vw, 18px)",
          color: "#fff",
          fontWeight: 700,
          letterSpacing: 3,
          textTransform: "uppercase",
          textShadow: "0 2px 16px rgba(0,0,0,1)",
          transition: "opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s",
          opacity: isAlive && !isStarting ? 1 : 0,
          transform: isAlive && !isStarting ? "translateY(0)" : "translateY(20px)",
        }}>
          🏝️ Build a Raft · Survive · Escape 🚣
        </div>

        <div style={{
          marginTop: 28,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          transition: "opacity 0.9s ease 0.5s, transform 0.9s ease 0.5s",
          opacity: isAlive && !isStarting ? 1 : 0,
          transform: isAlive && !isStarting ? "translateY(0)" : "translateY(30px)",
        }}>
          <button
            onClick={handleStart}
            style={{
              padding: "18px 72px",
              fontSize: "clamp(17px, 2.5vw, 24px)",
              fontWeight: 900,
              background: "linear-gradient(135deg, #FFD700 0%, #FF8C00 60%, #FF4500 100%)",
              color: "#000",
              border: "3px solid rgba(255,255,255,0.7)",
              borderRadius: 60,
              cursor: "pointer",
              letterSpacing: 3,
              textTransform: "uppercase",
              boxShadow: "0 0 0 5px rgba(255,140,0,0.35), 0 10px 40px rgba(255,100,0,0.6), 0 2px 10px rgba(0,0,0,0.6)",
              animation: "pulse 2.2s ease-in-out infinite",
              transition: "transform 0.15s ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.07)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
          >
            ▶ PLAY NOW
          </button>

          <div style={{
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(10px)",
            borderRadius: 10,
            padding: "9px 22px",
            fontSize: 12,
            color: "rgba(255,255,255,0.8)",
            letterSpacing: 1,
            border: "1px solid rgba(255,255,255,0.15)",
          }}>
            WASD to move &nbsp;·&nbsp; Collect resources &nbsp;·&nbsp; Build your raft &nbsp;·&nbsp; Escape!
          </div>
        </div>
      </div>

      <style>{`
        @keyframes kenburns-start {
          from { transform: scale(1.0); }
          to   { transform: scale(1.06); }
        }
        @keyframes kenburns {
          0%   { transform: scale(1.06) translate(0%, 0%); }
          33%  { transform: scale(1.10) translate(-1%, 0.5%); }
          66%  { transform: scale(1.08) translate(0.5%, -0.5%); }
          100% { transform: scale(1.06) translate(-0.5%, 0.3%); }
        }
        @keyframes sunpulse {
          0%, 100% { opacity: 0.8; }
          50%       { opacity: 1.0; }
        }
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 5px rgba(255,140,0,0.35), 0 10px 40px rgba(255,100,0,0.6), 0 2px 10px rgba(0,0,0,0.6); }
          50%       { box-shadow: 0 0 0 10px rgba(255,140,0,0.55), 0 14px 55px rgba(255,100,0,0.8), 0 2px 10px rgba(0,0,0,0.6); }
        }
        @keyframes flashin {
          0%   { opacity: 0; }
          30%  { opacity: 1; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
