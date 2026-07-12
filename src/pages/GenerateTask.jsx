import { useState, useEffect, useRef } from "react";
import workingBoy from "../assets/generateTask-boy-img.png";

const SKILLS = ["Web Development", "AI & ML", "UI/UX", "Cybersecurity"];

const DIFFICULTY = ["Beginner", "Intermediate", "Advanced"];

const PROJECT_TYPES = ["Frontend App", "Full Stack App", "API Project"];

const DEFAULT_PROJECT = {
  title: "Sample Project",
  description: "Default project loaded.",
  duration: "3 days",
  tasks: ["Setup project", "Build UI", "Add logic"],
  outcomes: ["Basic understanding"],
  resources: [{ name: "React Docs", type: "Docs", icon: "📘" }]
};

const SAMPLE_PROJECTS = {
  "Web Development-Beginner-Frontend App": {
    title: "Todo App",
    description: "Simple task manager project",
    duration: "2 days",
    tasks: ["Setup React", "Create UI", "Add state"],
    outcomes: ["React basics", "State handling"],
    resources: [{ name: "React Docs", type: "Docs", icon: "📘" }]
  }
};


function GeneratePage({ setPage, setProject }) {
  const [skill, setSkill] = useState("");
  const [diff, setDiff] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [tasks, setTasks] = useState([]);
  const resultRef = useRef(null);

  const generate = () => {
    if (!skill || !diff || !type) return;
    setLoading(true); setResult(null);
    setTimeout(() => {
      const key = `${skill}-${diff}-${type}`;
      const p = SAMPLE_PROJECTS[key] || DEFAULT_PROJECT;
      setResult(p);
      setTasks(p.tasks.map(t => ({ text: t, done: false })));
      setLoading(false);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior:"smooth", block:"start" }), 100);
    }, 1800);
  };

  const toggleTask = i => setTasks(ts => ts.map((t,idx) => idx===i ? {...t,done:!t.done} : t));
  const doneCount = tasks.filter(t=>t.done).length;
  const pct = tasks.length ? Math.round((doneCount/tasks.length)*100) : 0;

  return (
 <div className="gen-page page-enter">
  <div className="generate-hero">

   <div className="hero-badge">
    <span className="glow-dot"></span>
    AI PROJECT GENERATOR
   </div>

   <div className="hero-main">

    <div className="hero-image">
      <img src={workingBoy} alt="Project Generation" />
    </div>

    <div className="hero-heading">
    <h1 className="hero-title">
  Turn Your Learning Goals
  
  Into <br /> <span className="orange-glow">Real Projects</span>
</h1>
    </div>

  </div>

  <div className="hero-features">

    <div className="feature-item">
      <span>🎯</span>
      <div>
        <h4>Define Your Goals</h4>
        <p>Choose your skill area and experience level.</p>
      </div>
    </div>

    <div className="feature-item">
      <span>⚡</span>
      <div>
        <h4>Get A Personalized Project</h4>
        <p>Receive a project tailored to your interests.</p>
      </div>
    </div>

    <div className="feature-item">
      <span>🚀</span>
      <div>
        <h4>Learn By Building</h4>
        <p>Follow tasks and gain practical experience.</p>
      </div>
    </div>

  </div>


</div>
      <div className="form-card">
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">🎯 Skill Area</label>
            <select className="form-select" value={skill} onChange={e=>setSkill(e.target.value)}>
              <option value="">Select a skill...</option>
              {SKILLS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">📊 Difficulty Level</label>
            <select className="form-select" value={diff} onChange={e=>setDiff(e.target.value)}>
              <option value="">Select difficulty...</option>
              {DIFFICULTY.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="form-group" style={{gridColumn:"1/-1"}}>
            <label className="form-label">🚀 Project Type</label>
            <select className="form-select" value={type} onChange={e=>setType(e.target.value)}>
              <option value="">Select project type...</option>
              {PROJECT_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <button className="generate-btn" onClick={generate} disabled={!skill||!diff||!type||loading}>
          {loading ? <><span className="loader"/>&nbsp;Generating your project...</> : <>✦ Generate My Project</>}
        </button>
      </div>

      {result && (
        <div className="result-section" ref={resultRef}>
          <div className="result-card">
            <div className="result-header">
              <div className="result-badge">✦ Your Project</div>
              <div className="result-title">{result.title}</div>
              <div className="result-desc">{result.description}</div>
              <div className="result-meta">
                <div className="result-meta-item">⏱ Est. Duration: <span>{result.duration}</span></div>
                <div className="result-meta-item">📋 Tasks: <span>{result.tasks.length}</span></div>
                <span className="tag tag-rust">{diff}</span>
                <span className="tag tag-olive">{type}</span>
              </div>
            </div>
            <div className="result-body">
              {/* Learning Outcomes */}
              <div className="result-section-title">🎓 Learning Outcomes</div>
              <ul className="outcomes-list">
                {result.outcomes.map(o => <li key={o}>{o}</li>)}
              </ul>
              {/* Task Checklist */}
              <div className="result-section-title">✅ Task Checklist</div>
              <div className="progress-bar-wrap" style={{marginBottom:6}}>
                <div className="progress-bar" style={{width:`${pct}%`}}/>
              </div>
              <div className="progress-label" style={{marginBottom:14}}>{doneCount}/{tasks.length} tasks completed ({pct}%)</div>
              <div className="task-checklist">
                {tasks.map((t,i) => (
                  <div className={`task-item${t.done?" done":""}`} key={i} onClick={() => toggleTask(i)}>
                    <div className="task-check">{t.done?"✓":""}</div>
                    <div className="task-text">{t.text}</div>
                  </div>
                ))}
              </div>
              {/* Resources */}
              <div className="result-section-title">📚 Resources</div>
              <div className="resources-grid">
                {result.resources.map(r => (
                  <div className="resource-card" key={r.name}>
                    <span className="resource-icon">{r.icon}</span>
                    <div className="resource-info">
                      <div className="resource-name">{r.name}</div>
                      <div className="resource-type">{r.type}</div>
                    </div>
                    <span style={{color:"var(--text-dim)",fontSize:14}}>→</span>
                  </div>
                ))}
              </div>
              <button className="generate-btn" style={{marginTop:8}} onClick={() => setPage("interview")}>
                🎤 Prep for Interview on This Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default GeneratePage;