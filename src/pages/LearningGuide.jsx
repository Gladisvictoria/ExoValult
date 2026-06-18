import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Button from "../components/Button";

const DEFAULT_GUIDE = {
  title: "Build a Responsive Landing Page",
  steps: [
    {
      title: "Set Up Your Project",
      time: "30 min",
      desc: "Initialize a new React project with Vite. Install dependencies and set up your folder structure with components, pages, and assets.",
      tips: ["Use `npm create vite@latest` for fastest setup", "Install React Router for navigation"],
      tag: "Setup",
    },
    {
      title: "Design Your Layout",
      time: "1 hour",
      desc: "Sketch out the sections: Navbar, Hero, Features, Testimonials, Footer. Plan your color palette, typography, and spacing system before writing code.",
      tips: ["Use Figma or even pen & paper for wireframes", "Keep mobile-first in mind from the start"],
      tag: "Design",
    },
    {
      title: "Build the Navbar",
      time: "45 min",
      desc: "Create a responsive navigation bar with a logo, nav links, and a CTA button. Implement a hamburger menu that appears on smaller screens.",
      tips: ["Use CSS media queries or Tailwind breakpoints", "Test on real device or browser dev tools"],
      tag: "Code",
    },
    {
      title: "Create the Hero Section",
      time: "1 hour",
      desc: "Build a compelling hero with a headline, subheading, CTA button, and optional background image or gradient. Add entrance animations.",
      tips: ["Use CSS animations or Framer Motion", "Headline should answer 'What does this product do?'"],
      tag: "Code",
    },
    {
      title: "Add the Features Section",
      time: "45 min",
      desc: "Create a grid or flex layout displaying 3-6 feature cards. Each card should have an icon, title, and short description.",
      tips: ["Keep descriptions under 2 sentences", "Use consistent icon style (emojis, SVGs, or icon libraries)"],
      tag: "Code",
    },
    {
      title: "Deploy & Submit",
      time: "30 min",
      desc: "Push your project to GitHub, then deploy to Vercel or Netlify with one click. Share the live URL and GitHub link for review.",
      tips: ["Free deployments on Vercel are instant", "Check for console errors before submitting"],
      tag: "Deploy",
    },
  ],
  youtubeLinks: [
    { title: "React Full Course — freeCodeCamp", channel: "freeCodeCamp", url: "https://youtube.com" },
    { title: "CSS Responsive Design — Kevin Powell", channel: "Kevin Powell", url: "https://youtube.com" },
    { title: "Deploy React App on Vercel — Fireship", channel: "Fireship", url: "https://youtube.com" },
  ],
};

const TAG_COLORS = {
  Setup: { color: "#a3b84a", bg: "rgba(122,140,58,0.12)" },
  Design: { color: "#bc6f28", bg: "rgba(188,111,40,0.12)" },
  Code: { color: "#6baed6", bg: "rgba(107,174,214,0.10)" },
  Deploy: { color: "#d4a44c", bg: "rgba(212,164,76,0.12)" },
};

export default function LearningGuide() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const guide = DEFAULT_GUIDE;
  const [activeStep, setActiveStep] = useState(0);
  const [completed, setCompleted] = useState([]);
  const [visible, setVisible] = useState(false);

  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);

  const toggleDone = i => setCompleted(c => c.includes(i) ? c.filter(x => x !== i) : [...c, i]);
  const progress = Math.round((completed.length / guide.steps.length) * 100);

  return (
    <div style={{ minHeight: "100vh", background: "#1a1814", paddingTop: 90, paddingBottom: 80, fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: 1060, margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{
          marginBottom: 40,
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.5s ease",
        }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#7a8c3a", letterSpacing: 2, textTransform: "uppercase" }}>
            Step-by-Step Guide
          </span>
          <h1 style={{
            fontWeight: 800, fontSize: "clamp(24px, 4vw, 38px)", color: "#f0ece4",
            margin: "10px 0 12px", lineHeight: 1.2,
          }}>{state?.task?.title || guide.title}</h1>

          {/* Overall progress */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 18 }}>
            <div style={{
              flex: 1, height: 8, borderRadius: 8, background: "rgba(255,255,255,0.07)", overflow: "hidden", maxWidth: 340,
            }}>
              <div style={{
                height: "100%", borderRadius: 8, width: `${progress}%`,
                background: "linear-gradient(90deg, #7a8c3a, #bc6f28)",
                transition: "width 0.4s ease",
              }} />
            </div>
            <span style={{ fontSize: 14, color: "#bc6f28", fontWeight: 700 }}>
              {completed.length}/{guide.steps.length} steps done
            </span>
            {progress === 100 && (
              <span style={{ fontSize: 14, color: "#a3b84a", fontWeight: 700, animation: "pulse 1.5s infinite" }}>
                🎉 Task Complete!
              </span>
            )}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 24 }} className="guide-grid">

          {/* Sidebar / step list */}
          <div style={{
            opacity: visible ? 1 : 0, transition: "all 0.5s ease 0.1s",
          }}>
            <div style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 16, padding: "20px 16px", position: "sticky", top: 100,
            }}>
              <div style={{ fontSize: 12, color: "#7a7062", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 16 }}>
                Steps
              </div>
              {guide.steps.map((s, i) => (
                <button key={i} onClick={() => setActiveStep(i)} style={{
                  width: "100%", textAlign: "left", background: activeStep === i ? "rgba(188,111,40,0.10)" : "transparent",
                  border: "none", borderRadius: 10, padding: "10px 12px", cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 10, marginBottom: 4,
                  transition: "all 0.2s",
                  borderLeft: activeStep === i ? "3px solid #bc6f28" : "3px solid transparent",
                }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
                    background: completed.includes(i) ? "#7a8c3a" : activeStep === i ? "rgba(188,111,40,0.25)" : "rgba(255,255,255,0.07)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 10, color: completed.includes(i) ? "#fff" : "#bc6f28", fontWeight: 800,
                  }}>{completed.includes(i) ? "✓" : i + 1}</div>
                  <span style={{
                    fontSize: 13, fontWeight: 500,
                    color: activeStep === i ? "#f0ece4" : "#8a8278",
                    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                  }}>{s.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main step content */}
          <div style={{
            opacity: visible ? 1 : 0, transition: "all 0.5s ease 0.15s",
          }}>
            {guide.steps.map((s, i) => (
              <div key={i} style={{
                display: activeStep === i ? "block" : "none",
                animation: "fadeSlide 0.3s ease",
              }}>
                <div style={{
                  background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 16, padding: "32px 28px", marginBottom: 20,
                }}>
                  {/* Step header */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18, flexWrap: "wrap", gap: 10 }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: "#7a7062" }}>STEP {i + 1} OF {guide.steps.length}</span>
                        <span style={{
                          fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 50,
                          color: TAG_COLORS[s.tag]?.color || "#bc6f28",
                          background: TAG_COLORS[s.tag]?.bg || "rgba(188,111,40,0.12)",
                        }}>{s.tag}</span>
                        <span style={{ fontSize: 12, color: "#7a7062" }}>⏱ {s.time}</span>
                      </div>
                      <h2 style={{ fontWeight: 800, fontSize: 22, color: "#f0ece4", margin: 0 }}>{s.title}</h2>
                    </div>
                    <button onClick={() => toggleDone(i)} style={{
                      background: completed.includes(i) ? "rgba(122,140,58,0.15)" : "transparent",
                      border: `1.5px solid ${completed.includes(i) ? "#7a8c3a" : "rgba(255,255,255,0.15)"}`,
                      borderRadius: 10, padding: "8px 16px", cursor: "pointer",
                      fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600,
                      color: completed.includes(i) ? "#a3b84a" : "#8a8278",
                      transition: "all 0.2s",
                    }}>
                      {completed.includes(i) ? "✓ Done" : "Mark Done"}
                    </button>
                  </div>

                  <p style={{ color: "#c8c2b5", fontSize: 15, lineHeight: 1.75, margin: "0 0 24px" }}>{s.desc}</p>

                  {/* Tips */}
                  <div style={{
                    background: "rgba(188,111,40,0.07)", border: "1px solid rgba(188,111,40,0.18)",
                    borderRadius: 12, padding: "16px 18px",
                  }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#bc6f28", marginBottom: 10 }}>💡 Pro Tips</div>
                    {s.tips.map((t, j) => (
                      <div key={j} style={{ display: "flex", gap: 8, marginBottom: j < s.tips.length - 1 ? 8 : 0 }}>
                        <span style={{ color: "#bc6f28", flexShrink: 0 }}>•</span>
                        <span style={{ color: "#a09890", fontSize: 13.5, lineHeight: 1.6 }}>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Navigation */}
                <div style={{ display: "flex", gap: 12, justifyContent: "space-between" }}>
                  <Button variant="ghost" size="md" onClick={() => setActiveStep(Math.max(0, i - 1))} disabled={i === 0}>
                    ← Previous
                  </Button>
                  {i < guide.steps.length - 1 ? (
                    <Button variant="primary" size="md" onClick={() => setActiveStep(i + 1)}>
                      Next Step →
                    </Button>
                  ) : (
                    <Button variant="olive" size="md" onClick={() => navigate("/generate")}>
                      🎉 Complete — New Task
                    </Button>
                  )}
                </div>
              </div>
            ))}

            {/* YouTube resources */}
            <div style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 16, padding: "24px 28px", marginTop: 8,
            }}>
              <h3 style={{ fontWeight: 700, fontSize: 16, color: "#f0ece4", margin: "0 0 18px" }}>🎬 Learning Videos for This Task</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {guide.youtubeLinks.map((v, i) => (
                  <a key={i} href={v.url} target="_blank" rel="noreferrer" style={{
                    display: "flex", alignItems: "center", gap: 14, textDecoration: "none",
                    background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: "14px 16px",
                    border: "1px solid rgba(255,255,255,0.07)", transition: "all 0.2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(188,111,40,0.3)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; }}
                  >
                    <div style={{
                      width: 36, height: 36, borderRadius: 8, background: "#ff0000",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14, flexShrink: 0,
                    }}>▶</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: "#f0ece4" }}>{v.title}</div>
                      <div style={{ fontSize: 12, color: "#7a7062", marginTop: 2 }}>{v.channel}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Download PDF mock */}
            <div style={{ marginTop: 20 }}>
              <Button variant="secondary" size="md">
                ⬇ Download Guide as PDF
              </Button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlide { from{opacity:0;transform:translateX(12px)} to{opacity:1;transform:translateX(0)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.6} }
        @media (max-width: 680px) { .guide-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
export default LearningGuide;