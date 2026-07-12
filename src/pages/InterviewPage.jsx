import { useState, useEffect } from "react";
const INTERVIEW_QS = [
  {
    q: "Explain your project idea in simple terms",
    tag: "Concept",
    a: "Describe the problem your project solves in 2-3 sentences."
  },
  {
    q: "What tech stack did you use and why?",
    tag: "Tech",
    a: "Mention React, Node, or whatever you used and explain why it fits."
  },
  {
    q: "What was the biggest challenge you faced?",
    tag: "Problem Solving",
    a: "Talk about one bug or issue and how you fixed it."
  },
  {
    q: "How would you improve this project?",
    tag: "Growth",
    a: "Mention scaling, UI improvements, or performance optimization."
  }
];
function InterviewPage() {
  const [open, setOpen] = useState(null);
  const [score, setScore] = useState(null);

  const [index, setIndex] = useState(0);
const [answers, setAnswers] = useState([]);


  return (
    <div className="interview page-enter">
      <div style={{marginBottom:32}}>
                  <div className="hero-badge">
    <span className="glow-dot"></span>
    INTERVIEW PRACTICE
   </div>
        <h1 className="section-title" style={{marginBottom:6}}>Ace Your <span className="orange-glow">Technical Interview</span></h1>
        <p style={{color:"var(--text-dim)",fontSize:15}}>Upload your project and practice with AI-generated questions tailored to what you built.</p>
      </div>

      <div className="interview-upload" onClick={()=>{}}>
        <div className="upload-icon">📁</div>
        <div className="upload-title">Upload Your Project (PDF or ZIP)</div>
        <div className="upload-sub">We'll generate custom interview questions based on your work</div>
        <button className="btn-primary" style={{margin:"18px auto 0",display:"inline-flex"}}>Choose File</button>
      </div>

      <div style={{marginBottom:20,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
        <h2 style={{fontSize:18,fontWeight:700,color:"var(--text)"}}>Practice Questions</h2>
        {score ? (
          <div style={{background:"rgba(196,98,45,.12)",border:"1px solid rgba(196,98,45,.2)",borderRadius:10,padding:"8px 16px",fontSize:14,color:"var(--rust-light)",fontWeight:600}}>
            Your Score: {score}/5 ✦
          </div>
        ) : (
          <button className="btn-secondary" style={{fontSize:13,padding:"8px 16px"}} onClick={()=>setScore(Math.floor(Math.random()*2)+4)}>
            📊 Show My Score
          </button>
        )}
      </div>

      <div className="q-list">
        {INTERVIEW_QS.map((q,i) => (
          <div className="q-card" key={i}>
            <div className="q-header" onClick={()=>setOpen(open===i?null:i)}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <span style={{color:"var(--rust-light)",fontWeight:700,fontSize:15}}>Q{i+1}.</span>
                <span className="q-text">{q.q}</span>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span className="q-tag">{q.tag}</span>
                <span style={{color:"var(--text-dim)",fontSize:13,transition:"transform .2s",transform:open===i?"rotate(90deg)":"none"}}>›</span>
              </div>
            </div>
            <div className={`q-answer${open===i?" open":""}`}>
              <div style={{background:"rgba(107,112,65,.08)",border:"1px solid rgba(107,112,65,.15)",borderRadius:8,padding:"12px 16px"}}>
                {q.a}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{marginTop:32,background:"var(--card)",border:"1px solid var(--border)",borderRadius:16,padding:"24px 28px"}}>
        <div className="result-section-title" style={{marginBottom:14}}>🎤 Presentation Tips</div>
        {["Explain your tech stack choices clearly — why X over Y?","Walk through one challenging bug and how you debugged it","Quantify impact: 'reduced load time by 40%' beats 'made it faster'","Mention what you'd improve with more time — shows growth mindset"].map(t => (
          <div style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:10}} key={t}>
            <span style={{color:"var(--rust-light)",marginTop:2}}>✦</span>
            <span style={{fontSize:14,color:"var(--text-dim)",lineHeight:1.6}}>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
export default InterviewPage;