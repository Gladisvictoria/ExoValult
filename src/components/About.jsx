import { useEffect, useRef } from "react";

const FEATURES = [
  { icon: "🎯", title: "Smart Task Generation", desc: "AI crafts practical, real-world tasks based on your skill level, domain, and learning pace — no more tutorial paralysis." },
  { icon: "🗺️", title: "Learning Roadmaps", desc: "Get a clear, sequential roadmap with topics, prerequisites, and timelines tailored specifically to your goals." },
  { icon: "📚", title: "Resource Recommendations", desc: "Curated docs, articles, video tutorials, and project ideas — everything you need to complete each task." },
  { icon: "📊", title: "Progress Tracking", desc: "Visualize your growth with streaks, completed tasks, and skill badges that keep you motivated." },
  { icon: "🏆", title: "Achievements & Rewards", desc: "Earn points, badges, and milestones as you complete tasks and hit your learning goals." },
  { icon: "🤖", title: "AI Mentor", desc: "Ask questions, get hints, review project ideas — your personal AI assistant guides every step of the way." },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Choose Your Field", desc: "Select from 7+ domains like Web Dev, AI/ML, UI/UX, Cybersecurity and more." },
  { step: "02", title: "Set Your Level", desc: "Pick Beginner, Intermediate, or Advanced — or let AI assess your current skills." },
  { step: "03", title: "Get Your Task", desc: "Receive a detailed, practical task with objectives, deadlines, and scoring points." },
  { step: "04", title: "Learn & Build", desc: "Follow your step-by-step guide, access resources, and submit your work." },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, inView];
}

import { useState } from "react";

function FeatureCard({ icon, title, desc, delay }) {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(false);
  return (
    <div ref={ref} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{
      background: hovered ? "rgba(188,111,40,0.07)" : "rgba(255,255,255,0.03)",
      border: `1px solid ${hovered ? "rgba(188,111,40,0.35)" : "rgba(255,255,255,0.07)"}`,
      borderRadius: 16, padding: "28px 24px",
      transition: "all 0.3s ease",
      transform: inView ? "translateY(0)" : "translateY(32px)",
      opacity: inView ? 1 : 0,
      transitionDelay: `${delay}ms`,
      cursor: "default",
      boxShadow: hovered ? "0 8px 32px rgba(188,111,40,0.12)" : "none",
    }}>
      <div style={{ fontSize: 32, marginBottom: 14 }}>{icon}</div>
      <h3 style={{
        fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 17,
        color: "#f0ece4", margin: "0 0 10px",
      }}>{title}</h3>
      <p style={{
        fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#8a8278",
        lineHeight: 1.7, margin: 0,
      }}>{desc}</p>
    </div>
  );
}

export default function About() {
  const [titleRef, titleInView] = useInView();
  const [howRef, howInView] = useInView();

  return (
    <section id="about" style={{
      background: "linear-gradient(180deg, #1a1814 0%, #1c1a16 100%)",
      padding: "100px 24px",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Section header */}
        <div ref={titleRef} style={{
          textAlign: "center", marginBottom: 64,
          opacity: titleInView ? 1 : 0, transform: titleInView ? "translateY(0)" : "translateY(24px)",
          transition: "all 0.6s ease",
        }}>
          <span style={{
            fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600,
            color: "#7a8c3a", letterSpacing: 2, textTransform: "uppercase",
          }}>Why TaskGen?</span>
          <h2 style={{
            fontFamily: "'Inter', sans-serif", fontWeight: 800,
            fontSize: "clamp(28px, 4vw, 44px)", color: "#f0ece4",
            margin: "12px 0 16px", lineHeight: 1.2,
          }}>
            Everything You Need to <span style={{
              background: "linear-gradient(90deg, #bc6f28, #d4a44c)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>Level Up</span>
          </h2>
          <p style={{
            fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#7a7062",
            maxWidth: 520, margin: "0 auto", lineHeight: 1.7,
          }}>
            Stop consuming. Start creating. TaskGen turns passive learning into active skill-building with AI-powered guidance.
          </p>
        </div>

        {/* Feature grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 20, marginBottom: 100,
        }}>
          {FEATURES.map((f, i) => <FeatureCard key={f.title} {...f} delay={i * 80} />)}
        </div>

        {/* How it works */}
        <div ref={howRef} style={{
          opacity: howInView ? 1 : 0, transform: howInView ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.6s ease",
        }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <span style={{
              fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600,
              color: "#7a8c3a", letterSpacing: 2, textTransform: "uppercase",
            }}>The Process</span>
            <h2 style={{
              fontFamily: "'Inter', sans-serif", fontWeight: 800,
              fontSize: "clamp(26px, 3.5vw, 40px)", color: "#f0ece4",
              margin: "12px 0 0", lineHeight: 1.2,
            }}>How It <span style={{
              background: "linear-gradient(90deg, #7a8c3a, #a3b84a)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>Works</span></h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 0, position: "relative",
          }}>
            {HOW_IT_WORKS.map((h, i) => (
              <div key={h.step} style={{
                padding: "32px 28px", position: "relative", textAlign: "center",
                borderRight: i < HOW_IT_WORKS.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
              }}>
                <div style={{
                  fontFamily: "'Inter', sans-serif", fontWeight: 900, fontSize: 48,
                  color: "rgba(188,111,40,0.15)", lineHeight: 1, marginBottom: 16,
                }}>{h.step}</div>
                <h3 style={{
                  fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 16,
                  color: "#f0ece4", margin: "0 0 10px",
                }}>{h.title}</h3>
                <p style={{
                  fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#7a7062",
                  lineHeight: 1.65, margin: 0,
                }}>{h.desc}</p>
                {i < HOW_IT_WORKS.length - 1 && (
                  <div style={{
                    position: "absolute", right: -14, top: "50%", transform: "translateY(-50%)",
                    color: "#bc6f28", fontSize: 20, display: "none",
                  }} className="step-arrow">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}