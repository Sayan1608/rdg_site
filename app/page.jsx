import DigitalTwinChat from "./components/DigitalTwinChat.jsx";

const Arrow = ({ diagonal = false }) => <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;

const career = [
  {
    period: "2025 — NOW",
    company: "Labcorp",
    role: "AWVS Global System Coordinator I",
    description: "Supporting animal welfare compliance across global teams through system administration, UAT, operational reporting and clear stakeholder coordination.",
    tags: ["Global systems", "Power BI", "SharePoint", "UAT"],
  },
  {
    period: "2022 — 2025",
    company: "PointCross Life Sciences",
    role: "Member of Technical Staff · Clinical Data Validation",
    description: "Led quality focused delivery across clinical and non-clinical datasets, applying regulatory standards and validating software workflows for dependable submissions.",
    tags: ["SEND · SDTM · ADaM", "FDA / GCP", "Data quality", "Team leadership"],
  },
  {
    period: "2021 — 2022",
    company: "Excelra",
    role: "Junior Research Analyst",
    description: "Built an early foundation in research, structured information and the careful handling of scientific data.",
    tags: ["Research", "Life sciences"],
  },
];

const skills = ["Clinical & non-clinical data validation", "User acceptance testing", "Regulatory compliance", "Operational reporting", "Stakeholder coordination", "Process improvement", "Power BI", "SharePoint", "Veeva Vault", "Spotfire", "Advanced Excel"];

export default function Home() {
  return (
    <main>
      <nav className="nav wrap" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="Rimjhim Dasgupta home">RD<span>.</span></a>
        <div className="nav-links"><a href="#about">About</a><a href="#journey">Journey</a><a href="#work">Portfolio</a><a href="#digital-twin">Ask AI</a><a href="/themes">Themes</a></div>
        <a className="nav-contact" href="mailto:rdg.141096@gmail.com">Let’s connect <Arrow diagonal /></a>
      </nav>

      <section id="top" className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><i /> CLINICAL DATA · QUALITY SYSTEMS · OPERATIONS</div>
          <h1>Good science<br />needs <em>great</em><br /><span>systems.</span></h1>
          <p className="hero-intro">I’m Rimjhim Dasgupta — bringing clarity to complex data, strengthening the systems behind research, and helping global teams move forward with confidence.</p>
          <div className="hero-actions">
            <a className="button button-bright" href="#journey">Explore my journey <Arrow /></a>
            <a className="text-link" href="https://www.linkedin.com/in/rimjhim-dasgupta/" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Portrait of Rimjhim Dasgupta">
          <div className="art-grid" />
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="portrait-frame"><img src="/rimjhim.png" alt="Rimjhim Dasgupta" /></div>
          <div className="portrait-label"><span className="label-dot" /> KOLKATA, INDIA <span className="label-line" /> 22°34′N</div>
          <div className="art-index">RD / 01</div>
          <div className="art-side">RESEARCH · INTEGRITY · IMPACT</div>
        </div>
        <div className="hero-foot"><span>SCIENCE, MADE OPERATIONAL.</span><span>SCROLL TO DISCOVER <b>↓</b></span></div>
      </section>

      <section id="about" className="about section-pad">
        <div className="wrap about-layout">
          <div className="section-kicker"><span>01 / ABOUT</span><span className="kicker-line" /></div>
          <div className="about-content">
            <h2>At the meeting point<br />of <span>rigor</span> &amp; real-world impact.</h2>
            <div className="about-columns">
              <p>With a master’s in Biotechnology and experience spanning life sciences, clinical data and global systems, I bring scientific thinking into the day-to-day work that makes quality possible.</p>
              <p>My work moves between the detail and the bigger picture: checking data, testing systems, improving workflows and connecting people around reliable information. I care about making complex, regulated work feel clearer and more effective.</p>
            </div>
            <div className="principles"><div><b>01</b><span>Think scientifically</span></div><div><b>02</b><span>Build with integrity</span></div><div><b>03</b><span>Move teams forward</span></div></div>
          </div>
        </div>
      </section>

      <section id="journey" className="journey section-pad wrap">
        <div className="journey-heading">
          <div className="section-kicker"><span>02 / CAREER JOURNEY</span><span className="kicker-line" /></div>
          <h2>Built on detail.<br /><span>Moving with purpose.</span></h2>
          <p>From scientific research to global systems coordination, each chapter has added a new lens on how quality work gets done.</p>
        </div>
        <div className="timeline">
          {career.map((item, i) => <article className="career-card" key={item.company}>
            <div className="career-marker"><span>0{i + 1}</span><i /></div>
            <div className="career-main"><div className="career-top"><span className="period">{item.period}</span><span className="location">INDIA</span></div><h3>{item.company}</h3><h4>{item.role}</h4><p>{item.description}</p><div className="tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
            <span className="career-arrow"><Arrow diagonal /></span>
          </article>)}
        </div>
      </section>

      <section className="expertise section-pad">
        <div className="wrap expertise-layout">
          <div><div className="section-kicker"><span>03 / WHAT I BRING</span><span className="kicker-line" /></div><h2>Thoughtful work.<br /><em>Trusted outcomes.</em></h2><p className="expertise-note">A cross-functional toolkit for the moments where accuracy, collaboration and forward motion matter most.</p></div>
          <div className="skill-list">{skills.map((skill, i) => <div className="skill" key={skill}><span>{String(i + 1).padStart(2, "0")}</span><b>{skill}</b><Arrow diagonal /></div>)}</div>
        </div>
      </section>

      <DigitalTwinChat />

      <section id="work" className="portfolio section-pad wrap">
        <div className="section-kicker"><span>05 / SELECTED WORK</span><span className="kicker-line" /></div>
        <div className="portfolio-card">
          <div className="portfolio-visual"><div className="portfolio-ring ring-a" /><div className="portfolio-ring ring-b" /><div className="portfolio-cross">✳</div><span className="visual-caption">A WORK IN PROGRESS<br />2026 — —</span></div>
          <div className="portfolio-copy"><span className="pill">PORTFOLIO / COMING SOON</span><h2>Making the<br />work <em>visible.</em></h2><p>A considered collection of projects, process improvements and lessons from the intersection of data and life sciences is taking shape.</p><a className="button button-outline" href="mailto:rdg.141096@gmail.com?subject=Portfolio%20enquiry">Ask about my work <Arrow diagonal /></a></div>
        </div>
      </section>

      <footer className="footer section-pad"><div className="wrap"><div className="footer-top"><div><div className="section-kicker"><span>06 / NEXT CHAPTER</span><span className="kicker-line" /></div><h2>Let’s make<br /><em>good work</em> happen.</h2></div><a className="footer-cta" href="mailto:rdg.141096@gmail.com"><span>START A CONVERSATION</span><Arrow diagonal /></a></div><div className="footer-bottom"><a className="wordmark" href="#top">RD<span>.</span></a><span>RIMJHIM DASGUPTA · KOLKATA, INDIA</span><div className="footer-links"><a href="https://www.linkedin.com/in/rimjhim-dasgupta/" target="_blank" rel="noreferrer">LINKEDIN <Arrow diagonal /></a><a href="mailto:rdg.141096@gmail.com">EMAIL <Arrow diagonal /></a></div><span>© 2026</span></div></div></footer>
    </main>
  );
}
