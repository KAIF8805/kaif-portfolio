import React from "react";
import { useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail,
  Menu, X, Code2, Database, Globe2, Layers3, Terminal, Sparkles,
  MapPin, ExternalLink
} from "lucide-react";

const navItems = ["Home", "About", "Skills", "Projects", "Contact"];

const skills = [
  { title: "Frontend", icon: Globe2, items: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Backend", icon: Terminal, items: ["Node.js", "Express.js", "REST APIs", "JWT", "OAuth"] },
  { title: "Database & Tools", icon: Database, items: ["MongoDB", "MySQL", "Firebase", "Git & GitHub", "Cloudinary"] },
  { title: "AI & Computer Vision", icon: Layers3, items: ["Python", "OpenCV", "MediaPipe", "Scikit-learn", "TensorFlow"] },
];

const projects = [
  {
    number: "01",
    name: "Quick Hire",
    type: "Full-stack job portal",
    description: "A job portal experience connecting candidates and recruiters, with authentication, job listings and cloud-based media handling.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
    color: "violet",
    link: "https://github.com/"
  },
  {
    number: "02",
    name: "Finding Missing Person Using AI",
    type: "AI • Computer vision",
    description: "An AI-assisted concept for comparing facial landmarks and helping organize missing-person records through a simple dashboard.",
    stack: ["Python", "MediaPipe", "OpenCV", "SQLite", "Streamlit"],
    color: "cyan",
    link: "https://github.com/"
  },
  {
    number: "03",
    name: "NetflixGPT",
    type: "Movie recommendation app",
    description: "A movie discovery interface with AI-powered recommendation support and a clean, responsive browsing experience.",
    stack: ["React", "GPT API", "Redux Toolkit", "Tailwind CSS"],
    color: "pink",
    link: "https://github.com/"
  },
];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">Md</span><span>Kaif<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22}/> : <Menu size={22}/>}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="tel:+916202914155" >Let's talk <ArrowUpRight size={15}/></a>
          <img src="/profile.jpg" alt="MD Kaif" className="nav-profile"/>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse"></span> Available for opportunities</div>
            <p className="hero-kicker">HELLO, I'M MD KAIF</p>
            <h1>Building digital<br/><span className="gradient-text">experiences</span><br/>that matter.</h1>
            <p className="hero-description">I'm a developer focused on creating modern web applications, thoughtful user experiences, and practical technology solutions.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-ghost" href="#contact">Get in touch <ArrowRight size={17}/></a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={15}/> Lucknow, India</span>
              <span className="meta-divider"></span>
              <span>Full-Stack Developer</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract developer illustration">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="art-glow"></div>
            <div className="code-window">
              <div className="window-top"><div className="window-dots"><i></i><i></i><i></i></div><span>kaif.dev</span><span className="window-lock">●</span></div>
              <div className="code-content">
                <div><span className="code-muted">01</span> <span className="code-purple">const</span> <span className="code-blue">developer</span> = {"{"}</div>
                <div className="indent"><span className="code-pink">name</span>: <span className="code-green">"MD Kaif"</span>,</div>
                <div className="indent"><span className="code-pink">focus</span>: <span className="code-green">"Full-stack"</span>,</div>
                <div className="indent"><span className="code-pink">passion</span>: <span className="code-green">"Building"</span></div>
                <div>{"};"}</div>
                <div className="code-space"></div>
                <div><span className="code-purple">function</span> <span className="code-blue">create</span>() {"{"}</div>
                <div className="indent"><span className="code-purple">return</span> <span className="code-green">"Something great"</span>;</div>
                <div>{"}"}</div>
                <div className="code-cursor"></div>
              </div>
            </div>
            <div className="floating-chip chip-react"><Code2 size={15}/> React.js</div>
            <div className="floating-chip chip-node"><Terminal size={15}/> Node.js</div>
            <div className="floating-chip chip-ai"><Sparkles size={15}/> AI / ML</div>
            <div className="hero-badge"><span>✳</span><div><strong>Curious mind.</strong><small>Creative builder.</small></div></div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15}/> Scroll to explore</a>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Turning ideas into <span className="gradient-text">real products.</span></>} />
          <div className="about-grid">
            <div className="about-intro"><span className="big-quote">“</span><p>I enjoy solving problems through code and bringing ideas to life on the web. My interests span full-stack development, AI, and building products that are useful, intuitive, and reliable.</p></div>
            <div className="about-details">
              <div className="detail-row"><span>01 / CURRENTLY</span><p>B.Sc. Computer Science student</p></div>
              <div className="detail-row"><span>02 / WHAT I DO</span><p>Web development · API integration · AI projects</p></div>
              <div className="detail-row"><span>03 / APPROACH</span><p>Learn continuously, build thoughtfully, improve every day.</p></div>
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-pad" id="skills">
          <SectionHeading eyebrow="MY TOOLKIT" title={<>Skills & <span className="gradient-text">technologies.</span></>} text="A practical mix of tools I use to design, develop, and bring applications to life."/>
          <div className="skill-grid">
            {skills.map(({title, icon: Icon, items}, index) => <article className="skill-card" key={title}>
              <div className="skill-card-top"><span className="skill-icon"><Icon size={20}/></span><span className="skill-index">0{index + 1}</span></div>
              <h3>{title}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div>
            </article>)}
          </div>
        </section>

        <section className="projects section-wrap section-pad" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title={<>Things I've <span className="gradient-text">built.</span></>} text="A few projects that reflect my interests in web development and applied AI."/>
          <div className="project-list">
            {projects.map(project => <article className={`project-card ${project.color}`} key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-main"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div>
              <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.name}`}><ArrowUpRight size={21}/></a>
              <div className="project-visual"><div className="visual-orb"></div><div className="visual-lines"></div><span>{project.number}</span></div>
            </article>)}
          </div>
        </section>

        <section className="journey section-wrap section-pad">
          <SectionHeading eyebrow="THE JOURNEY" title={<>Learning, building, <span className="gradient-text">growing.</span></>}/>
          <div className="timeline">
            <div className="timeline-item"><span className="timeline-dot"></span><div><span className="timeline-date">2022 — 2026</span><h3>B.Tech Computer Science & Engineering (AIML)</h3><p>Babu Banarasi Das Institute of Technology and Management Lucknow · AKTU Lucknow</p></div><span className="timeline-label">EDUCATION</span></div>
            <div className="timeline-item"><span className="timeline-dot"></span><div><span className="timeline-date">2024</span><h3>Web Development Internship</h3><p>Oasis Infobyte · Virtual internship program</p></div><span className="timeline-label">EXPERIENCE</span></div>
            <div className="timeline-item"><span className="timeline-dot"></span><div><span className="timeline-date">2025</span><h3>MERN Stack Training</h3><p>ShapeMySkills by Ducat · Noida</p></div><span className="timeline-label">TRAINING</span></div>
          </div>
        </section>

        <section className="contact section-wrap section-pad" id="contact">
          <div className="contact-panel">
            <div className="contact-orb"></div>
            <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
            <h2>Let's build something<br/><span className="gradient-text">meaningful together.</span></h2>
            <p>I'm open to opportunities, collaborations, and interesting conversations.</p>
            <a className="button button-primary" href="https://mail.google.com/mail/?view=cm&fs=1&to=tjkaif40@gmail.com">Say hello <Mail size={17}/></a>
            <div className="social-links">
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=kaifnew8805@gmail.com" target="_blank"rel="noreferrer"><Mail size={17} /> Email <ExternalLink size={13} /></a>
               <a href="https://github.com/KAIF8805" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ExternalLink size={13}/></a>
              <a href="https://www.linkedin.com/in/md-kaif-76a2a3288/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={13}/></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">Md</span><span>Kaif<span className="brand-dot">.</span></span></a><span>Designed & built with curiosity.</span><span>© {new Date().getFullYear()} Md Kaif</span></footer>
    </>
  );
}
