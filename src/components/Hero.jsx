import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

const TYPING_TEXTS = [
  "Build a responsive landing page with React.",
  "Train a simple ML model on a dataset.",
  "Design a mobile-first UI for a food app.",
  "Secure an API with JWT authentication.",
  "Deploy a web app on AWS or Vercel.",
];

const STATS = [
  { value: "50+", label: "Skill Domains" },
  { value: "200+", label: "Task Templates" },
  { value: "4", label: "Difficulty Levels" },
  { value: "AI", label: "Powered Engine" },
];

export default function Hero() {
  const navigate = useNavigate();
  const [typedText, setTypedText] = useState("");
  const [txtIdx, setTxtIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [visible, setVisible] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);

  // Typing animation
  useEffect(() => {
    const cur = TYPING_TEXTS[txtIdx];
    let timeout;
    if (!deleting && charIdx <= cur.length) {
      timeout = setTimeout(() => { setTypedText(cur.slice(0, charIdx)); setCharIdx(c => c + 1); }, 42);
    } else if (!deleting && charIdx > cur.length) {
      timeout = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && charIdx >= 0) {
      timeout = setTimeout(() => { setTypedText(cur.slice(0, charIdx)); setCharIdx(c => c - 1); }, 22);
    } else {
      setDeleting(false);
      setTxtIdx(i => (i + 1) % TYPING_TEXTS.length);
    }
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, txtIdx]);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = canvas.width = canvas.offsetWidth;
    let h = canvas.height = canvas.offsetHeight;
    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.35,
      dy: (Math.random() - 0.5) * 0.35,
      o: Math.random() * 0.4 + 0.1,
    }));
    let raf;
    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(188,111,40,${p.o})`;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > w) p.dx *= -1;
        if (p.y < 0 || p.y > h) p.dy *= -1;
      });
      raf = requestAnimationFrame(draw);
    }
    draw();
    const onResize = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);

  return (
    <section style={{
      minHeight: "100vh", position: "relative", display: "flex", alignItems: "center",
      background: "linear-gradient(160deg, #1a1814 0%, #221e18 60%, #1e1c18 100%)",
      overflow: "hidden",
    }}>
      {/* Particle canvas */}
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />

      {/* Glow orbs */}
      <div style={{
        position: "absolute", top: "10%", right: "8%", width: 420, height: 420,
        borderRadius: "50%", background: "radial-gradient(circle, rgba(188,111,40,0.13) 0%, transparent 70%)",
        filter: "blur(40px)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "5%", left: "3%", width: 300, height: 300,
        borderRadius: "50%", background: "radial-gradient(circle, rgba(122,140,58,0.10) 0%, transparent 70%)",
        filter: "blur(32px)", pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: "120px 24px 80px",
        width: "100%", position: "relative", zIndex: 2,
      }}>
        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(188,111,40,0.12)", border: "1px solid rgba(188,111,40,0.28)",
          borderRadius: 50, padding: "6px 16px", marginBottom: 28,
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.6s ease",
        }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#bc6f28", display: "inline-block", animation: "pulse 1.8s infinite" }} />
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#bc6f28", fontWeight: 600 }}>
            AI-Powered Learning Platform
          </span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: "'Inter', sans-serif", fontWeight: 800, lineHeight: 1.12,
          fontSize: "clamp(38px, 6vw, 72px)", color: "#f0ece4", margin: "0 0 12px",
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)",
          transition: "all 0.7s ease 0.1s", maxWidth: 780,
        }}>
          Learn by <span style={{
            background: "linear-gradient(90deg, #bc6f28, #d4a44c)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>Building.</span><br />
          Grow by <span style={{
            background: "linear-gradient(90deg, #7a8c3a, #a3b84a)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>Doing.</span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: "clamp(15px, 2vw, 18px)",
          color: "#9e9689", maxWidth: 560, lineHeight: 1.7, margin: "0 0 36px",
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "all 0.7s ease 0.2s",
        }}>
          Your AI mentor generates personalized, hands-on tasks so you stop watching tutorials and start building real projects.
        </p>

        {/* Typing demo */}
        <div style={{
          background: "rgba(255,255,255,0.04)", border: "1px solid rgba(188,111,40,0.22)",
          borderRadius: 12, padding: "14px 20px", maxWidth: 500, marginBottom: 36,
          opacity: visible ? 1 : 0, transition: "all 0.7s ease 0.3s",
        }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#7a8c3a", fontWeight: 600 }}>✦ Generated Task: </span>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#d4c9b8" }}>{typedText}</span>
          <span style={{ color: "#bc6f28", animation: "blink 1s infinite" }}>|</span>
        </div>

        {/* CTAs */}
        <div style={{
          display: "flex", gap: 14, flexWrap: "wrap",
          opacity: visible ? 1 : 0, transition: "all 0.7s ease 0.4s",
        }}>
          <Button variant="primary" size="lg" onClick={() => navigate("/generate")}>
            ⚡ Generate My Task
          </Button>
          <Button variant="secondary" size="lg" onClick={() => navigate("/generate")}>
            Explore Fields →
          </Button>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", gap: 40, flexWrap: "wrap", marginTop: 64,
          opacity: visible ? 1 : 0, transition: "all 0.7s ease 0.5s",
        }}>
          {STATS.map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 800, fontSize: 28, color: "#bc6f28" }}>{s.value}</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#7a7062", fontWeight: 500, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.4)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
    </section>
  );
}