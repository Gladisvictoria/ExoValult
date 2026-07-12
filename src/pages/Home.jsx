import workingWoman from "../assets/working-woman-img-removebg-preview.png";

function HomePage({ setPage }) {
  const features = [
    { icon:"⚡", title:"AI Task Generation", desc:"Describe your skill goals and get personalized, real-world projects generated instantly." },
    { icon:"🗺", title:"Step-by-Step Roadmap", desc:"Every project comes with a detailed roadmap, task checklist, and time estimates." },
    { icon:"📚", title:"Curated Resources", desc:"Get hand-picked YouTube videos, docs, and interactive tools for every task." },
    { icon:"🎯", title:"Progress Tracking", desc:"Track completed tasks, monitor your skill growth, and celebrate milestones." },
    { icon:"🤝", title:"Interview Prep", desc:"Automatically generate interview questions based on your completed projects." },
    { icon:"🏆", title:"Portfolio Builder", desc:"Every project is portfolio-ready — show employers what you've built, not what you watched." }
  ];
  const steps = [
    { n:"01", title:"Choose Your Skill & Level", desc:"Pick from Web Dev, UI/UX, AI/ML, Art, or Calligraphy — and select your current experience level." },
    { n:"02", title:"Generate Your Project", desc:"Our AI crafts a unique, practical project tailored to your goals and available time." },
    { n:"03", title:"Follow the Roadmap", desc:"Complete tasks step by step, check off items, and track your real progress." },
    { n:"04", title:"Build & Ship It", desc:"Finish your project, add it to your portfolio, and ace interviews with confidence." }
  ];
  return (
    <div className="page-enter">
      {/* HERO */}
      <section className="hero">

      {/* <div className="hero-bg-glow g1" />
      <div className="hero-bg-glow g2" /> */}
         <div className="hero-badge">
        <span className="hero-badge-dot"/>
        AI-Powered Learning Platform
         </div>




      <div className="hero-content">

           <div className="hero-left">
             <img src={workingWoman} alt="Learning" />
           </div>

          <div className="hero-right">

                <h1 className="hero-title">
                   <span className="orange-glow">STOP</span>
                   <br/>
                    <span className="accent">Consuming Content</span>
                <br />  
                 <span className="orange-glow">START</span>   <br/>
                    <span className="accent">Creating Value</span>
                </h1>


          </div>

      </div>


<p className="hero-sub">
  ExoVault helps you move beyond tutorials,
  build real-world projects, and create a
  portfolio that showcases what you can
  actually create.
</p>

<div className="hero-actions">
  <button
    className="btn-primary"
    onClick={() => setPage("generate")}
  >
    Generate My Project ✦
  </button>

  <button
    className="btn-secondary"
    onClick={() => setPage("dashboard")}
  >
    View Dashboard →
  </button>
</div>

  <div className="hero-stats">
    {[
      ["2.4k+","Active Learners"],
      ["180+","Projects Generated"],
      ["94%","Completion Rate"],
      ["4.9★","User Rating"]
    ].map(([n,l]) => (
      <div className="stat" key={l}>
        <div className="stat-num">
          <span>{n}</span>
        </div>
        <div className="stat-label">{l}</div>
      </div>
    ))}
  </div>

</section>

      {/* FEATURES */}
      <div className="section">
        <div className="section-header">
          <div className="section-label">✦ Features</div>
          <h2 className="section-title">Everything You Need to<br/>Level Up Your Skills</h2>
          <p className="section-sub">From project generation to interview prep — ExoVault has your entire learning journey covered.</p>
        </div>
        <div className="features-grid">
          {features.map(f => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="section">
        <div className="section-header">
          <div className="section-label">✦ Process</div>
          <h2 className="section-title">How ExoVault Works</h2>
          <p className="section-sub">Four simple steps from picking a skill to building something you're proud of.</p>
        </div>
        <div style={{maxWidth:560}}>
          <div className="steps">
            {steps.map(s => (
              <div className="step" key={s.n}>
                <div className="step-num">{s.n}</div>
                <div className="step-content">
                  <div className="step-title">{s.title}</div>
                  <div className="step-desc">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA BANNER */}
      <div className="section">
        <div style={{background:"linear-gradient(135deg,rgba(196,98,45,.12),rgba(107,112,65,.1))",border:"1px solid rgba(196,98,45,.2)",borderRadius:24,padding:"52px 40px",textAlign:"center"}}>
          <div className="section-label" style={{display:"block",textAlign:"center"}}>✦ Get Started Today</div>
          <h2 className="section-title" style={{textAlign:"center",maxWidth:560,margin:"10px auto 16px"}}>Your First Project is<br/><span className="gradient-text">One Click Away</span></h2>
          <p style={{color:"var(--text-dim)",marginBottom:28,fontSize:"1.05rem"}}>Join thousands of learners building real skills every day.</p>
          <button className="btn-primary" style={{margin:"0 auto",display:"inline-flex"}} onClick={() => setPage("generate")}>Generate My First Project ✦</button>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-logo">Exo<span>Vault</span></div>
        <p>Built to help you learn by doing. © 2025 ExoVault.</p>
      </footer>
    </div>
  );
}
export default HomePage;