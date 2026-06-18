import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Button from "../components/Button";

// Mock task data keyed by field
const TASK_DATA = {
  web: {
    title: "Build a Responsive Landing Page",
    domain: "Web Development",
    deadline: "3 Days",
    points: 120,
    description: "Design and build a fully responsive landing page for a fictional SaaS product using HTML, CSS, and React. The page must work flawlessly across desktop, tablet, and mobile.",
    objectives: [
      "Implement a responsive navbar with mobile hamburger menu",
      "Create a hero section with CTA button",
      "Add a features section with icon cards",
      "Include a footer with social links",
      "Achieve 90+ Lighthouse performance score",
    ],
    checklist: [
      "HTML/CSS structure complete",
      "Mobile responsiveness tested",
      "React components created",
      "Deployed to Vercel or Netlify",
      "GitHub repo submitted",
    ],
    resources: [
      { icon: "📖", label: "MDN Web Docs", url: "#" },
      { icon: "⚛️", label: "React Documentation", url: "#" },
      { icon: "🎬", label: "Traversy Media — React Crash Course", url: "#" },
    ],
  },
  ai: {
    title: "Train a Simple Image Classifier",
    domain: "AI & Machine Learning",
    deadline: "5 Days",
    points: 180,
    description: "Build and train a convolutional neural network to classify images from the CIFAR-10 dataset. Document your experiments and tune hyperparameters for best accuracy.",
    objectives: [
      "Load and preprocess the CIFAR-10 dataset",
      "Build a CNN with at least 3 convolutional layers",
      "Train the model for 20+ epochs",
      "Achieve 70%+ test accuracy",
      "Plot training/validation loss curves",
    ],
    checklist: [
      "Dataset loaded and preprocessed",
      "Model architecture defined",
      "Training completed",
      "Accuracy metrics logged",
      "Jupyter notebook submitted",
    ],
    resources: [
      { icon: "📖", label: "TensorFlow Docs", url: "#" },
      { icon: "📊", label: "Kaggle CIFAR-10", url: "#" },
      { icon: "🎬", label: "3Blue1Brown — Neural Networks", url: "#" },
    ],
  },
  default: {
    title: "Build Your First Portfolio Project",
    domain: "General Tech",
    deadline: "4 Days",
    points: 100,
    description: "Create a personal portfolio website that showcases your skills, projects, and contact information. This is your first impression to future employers.",
    objectives: [
      "Design a clean, modern layout",
      "Add an About Me section",
      "List at least 2 projects with descriptions",
      "Include a contact form",
      "Deploy and share the live link",
    ],
    checklist: [
      "Layout designed",
      "All sections complete",
      "Responsive on mobile",
      "Live deployment done",
      "GitHub link submitted",
    ],
    resources: [
      { icon: "📖", label: "HTML & CSS Basics — MDN", url: "#" },
      { icon: "🎨", label: "Figma — Free Design Tool", url: "#" },
      { icon: "🎬", label: "Kevin Powell — CSS Tutorial", url: "#" },
    ],
  },
};

export default function TaskResult() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [checkedItems, setCheckedItems] = useState([]);

  const fieldId = state?.fields?.[0] || "default";
  const task = TASK_DATA[fieldId] || TASK_DATA.default;
  const levelLabel = state?.levelLabel || "Beginner";

  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);

  const toggleCheck = i => setCheckedItems(c => c.includes(i) ? c.filter(x => x !== i) : [...c, i]);
  const progress = Math.round((checkedItems.length / task.checklist.length) * 100);

  return (
    <div style={{ minHeight: "100vh", background: "#1a1814", paddingTop: 90, paddingBottom: 80, fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.5s ease", marginBottom: 36,
        }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
            <Chip label={task.domain} color="#bc6f28" bg="rgba(188,111,40,0.12)" />
            <Chip label={levelLabel} color="#a3b84a" bg="rgba(122,140,58,0.12)" />
            <Chip label={`⏱ ${task.deadline}`} color="#b0a898" bg="rgba(255,255,255,0.06)" />
            <Chip label={`⭐ ${task.points} pts`} color="#d4a44c" bg="rgba(212,164,76,0.1)" />
          </div>
          <h1 style={{
            fontWeight: 800, fontSize: "clamp(24px, 4vw, 38px)", color: "#f0ece4",
            margin: "0 0 14px", lineHeight: 1.2,
          }}>{task.title}</h1>
          <p style={{ color: "#8a8278", fontSize: 15.5, lineHeight: 1.7, maxWidth: 680, margin: 0 }}>
            {task.description}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="task-grid">

          {/* Objectives */}
          <Card title="🎯 Objectives" delay={100} visible={visible}>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {task.objectives.map((o, i) => (
                <li key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span style={{ color: "#bc6f28", fontWeight: 700, flexShrink: 0, marginTop: 1 }}>→</span>
                  <span style={{ color: "#c8c2b5", fontSize: 14, lineHeight: 1.6 }}>{o}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Resources */}
          <Card title="📚 Resources" delay={150} visible={visible}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {task.resources.map((r, i) => (
                <a key={i} href={r.url} style={{
                  display: "flex", alignItems: "center", gap: 12, textDecoration: "none",
                  background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "12px 14px",
                  border: "1px solid rgba(255,255,255,0.07)", transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(188,111,40,0.35)"; e.currentTarget.style.background = "rgba(188,111,40,0.07)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
                >
                  <span style={{ fontSize: 20 }}>{r.icon}</span>
                  <span style={{ color: "#c8c2b5", fontSize: 14, fontWeight: 500 }}>{r.label}</span>
                  <span style={{ marginLeft: "auto", color: "#bc6f28", fontSize: 13 }}>→</span>
                </a>
              ))}
            </div>
          </Card>
        </div>

        {/* Progress + Checklist */}
        <div style={{
          marginTop: 20,
          background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 16, padding: "28px 28px",
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "all 0.5s ease 0.25s",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h3 style={{ fontWeight: 700, fontSize: 16, color: "#f0ece4", margin: 0 }}>✅ Submission Checklist</h3>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#bc6f28", fontWeight: 700 }}>{progress}% done</span>
          </div>
          {/* Progress bar */}
          <div style={{
            height: 6, borderRadius: 6, background: "rgba(255,255,255,0.07)", marginBottom: 22, overflow: "hidden",
          }}>
            <div style={{
              height: "100%", borderRadius: 6, width: `${progress}%`,
              background: "linear-gradient(90deg, #7a8c3a, #bc6f28)",
              transition: "width 0.4s ease",
            }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {task.checklist.map((item, i) => (
              <label key={i} style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
                <div
                  onClick={() => toggleCheck(i)}
                  style={{
                    width: 20, height: 20, borderRadius: 6, flexShrink: 0,
                    background: checkedItems.includes(i) ? "#7a8c3a" : "transparent",
                    border: `2px solid ${checkedItems.includes(i) ? "#7a8c3a" : "rgba(255,255,255,0.18)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.2s", fontSize: 11, color: "#fff", fontWeight: 800,
                  }}
                >{checkedItems.includes(i) && "✓"}</div>
                <span style={{
                  color: checkedItems.includes(i) ? "#7a8278" : "#c8c2b5",
                  fontSize: 14, textDecoration: checkedItems.includes(i) ? "line-through" : "none",
                  transition: "all 0.2s",
                }}>{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div style={{
          display: "flex", gap: 14, marginTop: 32, flexWrap: "wrap",
          opacity: visible ? 1 : 0, transition: "all 0.5s ease 0.35s",
        }}>
          <Button variant="primary" size="lg" onClick={() => navigate("/guide", { state: { task, levelLabel } })}>
            📋 View Step-by-Step Guide
          </Button>
          <Button variant="olive" size="lg" onClick={() => navigate("/generate")}>
            🔄 Generate New Task
          </Button>
          <Button variant="secondary" size="md" onClick={() => navigate("/")}>
            ← Home
          </Button>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) { .task-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}

function Card({ title, children, delay, visible }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 16, padding: "24px",
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)",
      transition: `all 0.5s ease ${delay}ms`,
    }}>
      <h3 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 16, color: "#f0ece4", margin: "0 0 18px" }}>{title}</h3>
      {children}
    </div>
  );
}

function Chip({ label, color, bg }) {
  return (
    <span style={{
      fontFamily: "'Inter', sans-serif", fontSize: 12.5, fontWeight: 600, color,
      background: bg, border: `1px solid ${color}44`, borderRadius: 50, padding: "4px 12px",
    }}>{label}</span>
  );
}
export default TaskResult;