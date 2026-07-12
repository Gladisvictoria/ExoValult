import { useState,useEffect } from "react";
const ACTIVITY = [
  { text: "Created first project", time: "Today" },
  { text: "Completed 3 tasks", time: "Today" },
  { text: "Explored dashboard", time: "Yesterday" }
];
function DashboardPage({ setPage }) {


  const [tasks, setTasks] = useState([
    {text:"Initialize Vite + React project",done:true},
    {text:"Design TaskCard components",done:true},
    {text:"Implement drag-and-drop logic",done:false},
    {text:"Add filter & search",done:false},
    {text:"Deploy to Vercel",done:false}
  ]);
  const doneCount = tasks.filter(t=>t.done).length;
  const pct = Math.round((doneCount/tasks.length)*100);

  return (
    <div className="dashboard page-enter">
      <div style={{marginBottom:32}}>
          <div className="hero-badge">
    <span className="glow-dot"></span>
    DASHBOARD
   </div>
        <h1 className="section-title" style={{marginBottom:6}}>Welcome back, <span className="orange-glow">Builder</span> 👋</h1>
        <p style={{color:"var(--text-dim)",fontSize:15}}>Here's your learning progress at a glance.</p>
      </div>

      {/* Stats */}
      <div className="dash-grid">
        {[
          {label:"Current Streak",value:"7",unit:" days",sub:"Keep it up! 🔥",cls:"rust"},
          {label:"Projects Completed",value:"3",sub:"2 in portfolio",cls:""},
          {label:"Tasks Done",value:"24",sub:"This month",cls:"olive"},
          {label:"Overall Progress",value:`${pct}%`,sub:"Active project",cls:"rust"}
        ].map(c => (
          <div className="dash-card" key={c.label}>
            <div className="dash-card-label">{c.label}</div>
            <div className={`dash-card-value ${c.cls}`}>{c.value}{c.unit||""}</div>
            <div className="dash-card-sub">{c.sub}</div>
          </div>
        ))}
      </div>

      {/* Current Project */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:28,flexWrap:"wrap"}}>
        <div className="dash-card" style={{gridColumn:"span 1"}}>
          <div className="dash-card-label">📌 Current Project</div>
          <div style={{fontSize:17,fontWeight:700,color:"var(--text)",marginBottom:8}}>Interactive Task Manager ⚡</div>
          <div style={{marginBottom:12}}>
            <div className="progress-bar-wrap"><div className="progress-bar" style={{width:`${pct}%`}}/></div>
            <div className="progress-label" style={{marginTop:5}}>{doneCount}/{tasks.length} tasks · {pct}% complete</div>
          </div>
          <div className="task-checklist">
            {tasks.map((t,i) => (
              <div className={`task-item${t.done?" done":""}`} key={i} onClick={()=>setTasks(ts=>ts.map((x,j)=>j===i?{...x,done:!x.done}:x))}>
                <div className="task-check">{t.done?"✓":""}</div>
                <div className="task-text" style={{fontSize:13}}>{t.text}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="dash-card">
          <div className="dash-card-label">⚡ Recent Activity</div>
          <div className="activity-list">
            {ACTIVITY.map(a => (
              <div className="activity-item" key={a.text}>
                <div className="activity-dot"/>
                <div className="activity-text">{a.text}</div>
                <div className="activity-time">{a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button className="generate-btn" style={{maxWidth:320}} onClick={() => setPage("generate")}>
        ✦ Generate New Project
      </button>
    </div>
  );
}
export default DashboardPage;