import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin, Code2,
  Database, Braces, Terminal, Menu, X, GraduationCap, BriefcaseBusiness, FileDown
} from "lucide-react";

const skills = [
  // Programming
  { name: "Python", icon: Code2, group: "Programming" },
  { name: "JavaScript", icon: Braces, group: "Programming" },
  { name: "Java", icon: Code2, group: "Programming" },

  // Backend Development
  { name: "Node.js", icon: Terminal, group: "Backend" },
  { name: "Express.js", icon: Terminal, group: "Backend" },
  { name: "Flask", icon: Terminal, group: "Backend" },
  { name: "REST APIs", icon: Braces, group: "Backend" },

  // Frontend Development
  { name: "React.js", icon: Code2, group: "Frontend" },
  { name: "HTML5", icon: Code2, group: "Frontend" },
  { name: "CSS3", icon: Code2, group: "Frontend" },

  // Database
  { name: "MongoDB", icon: Database, group: "Database" },
  { name: "Mongoose", icon: Database, group: "Database" },

  // Tools
  { name: "Git & GitHub", icon: Github, group: "Tools" },
  { name: "VS Code", icon: Terminal, group: "Tools" },
];

const projects = [
  {
    number: "01",
    title: "Internship Recommendation Portal",
    type: "ACADEMIC PROJECT",
    description:
      "A web-based internship recommendation portal that helps students discover relevant internship opportunities based on their skills and areas of interest.",
    details: [
      "Developed application logic using Python and Flask",
      "Implemented internship recommendation functionality",
      "Created result cards to display recommendations",
      "Worked on the user interface and design"
    ],
    stack: ["Python", "Flask", "HTML", "CSS"],
    link: "https://github.com/mnshaikh2208/internship-recommendation-portal",
    linkLabel: "View repository"
  },
  {
    number: "02",
    title: "RentSphere",
    type: "FULL-STACK GROUP PROJECT",
    description:
      "A full-stack rental platform prototype designed to connect property owners with renters, supporting property and vehicle rentals through one platform.",
    details: [
      "Property and vehicle listing management",
      "User authentication and authorization",
      "Search, filtering and sorting functionality",
      "Booking and property visit requests",
      "Saved listings and image uploads",
      "Owner approval and admin functionality"
    ],
    stack: [
      "React.js",
      "React Router",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "CSS"
    ],
    link: "https://github.com/mnshaikh2208",
    linkLabel: "Explore GitHub"
  }
];

function SectionHeading({ eyebrow, title, number }) {
  return <div className="section-heading">
    <span className="eyebrow">{number} / {eyebrow}</span>
    <h2>{title}<span className="accent">.</span></h2>
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Education", "#education"], ["Contact", "#contact"]];

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="navbar">
      <a className="brand" href="#home" onClick={closeMenu}>MM<span>.</span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="mailto:mnshaikh2208@gmail.com" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <motion.div className="hero-copy" initial={{opacity:0, y:24}} animate={{opacity:1, y:0}} transition={{duration:.7}}>
          <div className="availability"><span className="status-dot"/> OPEN TO 6-MONTH INTERNSHIP OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>Mohammad<br/><span>Meraj</span><i>.</i></h1>
          <div className="role-line"><span className="role-bar"/> Backend Developer Intern</div>
          <p className="hero-description">I’m a Computer Engineering student who enjoys building useful web experiences and learning how things work behind the scenes.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-quiet" href="/Mohammad_Meraj_Resume.pdf" download>Resume <FileDown size={17}/></a>
          </div>
          <div className="hero-social">
            <a href="https://github.com/mnshaikh2208" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
            <span>·</span>
            <a href="https://www.linkedin.com/in/YOUR-LINKEDIN-HANDLE" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>
            <span>·</span>
            <a href="mailto:mnshaikh2208@gmail.com"><Mail size={16}/> Email</a>
          </div>
        </motion.div>
        <motion.div className="hero-art" initial={{opacity:0, scale:.94}} animate={{opacity:1, scale:1}} transition={{duration:.8, delay:.15}}>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="code-card">
            <div className="code-top"><div><b/><b/><b/></div><span>meraj.py</span></div>
            <div className="code-body">
              <p><span className="line-no">01</span><span className="code-purple">class</span> <span className="code-yellow">Developer</span>:</p>
              <p><span className="line-no">02</span>&nbsp;&nbsp;<span className="code-purple">def</span> <span className="code-blue">__init__</span>(self):</p>
              <p><span className="line-no">03</span>&nbsp;&nbsp;&nbsp;&nbsp;self.name = <span className="code-green">"Meraj"</span></p>
              <p><span className="line-no">04</span>&nbsp;&nbsp;&nbsp;&nbsp;self.focus = <span className="code-green">"Backend"</span></p>
              <p><span className="line-no">05</span>&nbsp;&nbsp;&nbsp;&nbsp;self.city = <span className="code-green">"Mumbai"</span></p>
              <p><span className="line-no">06</span>&nbsp;&nbsp;&nbsp;&nbsp;self.always_learning = <span className="code-orange">True</span></p>
              <p className="code-cursor"><span className="line-no">07</span> <span>▍</span></p>
            </div>
            <div className="code-footer"><span><i/> BUILDING & LEARNING</span><span>PYTHON</span></div>
          </div>
          <div className="floating-tag tag-python">Python <span>●</span></div>
          <div className="floating-tag tag-flask">Flask <span>✳</span></div>
          <div className="hero-index">01 — 05</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
      </section>

      <section className="section-wrap about-section" id="about">
        <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title="Building my foundation"/>
        <div className="about-grid">
          <div className="about-lead"><p>Curious by nature.<br/><span>Backend by interest.</span></p></div>
          <div className="about-content">
            <p className="large-copy">I’m a third-year Diploma in Computer Engineering student at Government Polytechnic Mumbai, with a strong interest in backend development.</p>
            <p>I’ve built academic projects using Python and Flask, including a portal with recommendation logic, and have also worked on front-end interfaces using HTML and CSS. I’m eager to learn from real-world teams, contribute thoughtfully, and grow as a developer.</p>
            <div className="about-facts">
              <div><strong>06</strong><span>MONTH INTERNSHIP</span></div>
              <div><strong>03<small>rd</small></strong><span>DIPLOMA YEAR</span></div>
              <div><strong>89.2<span>%</span></strong><span>SSC SCORE</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <SectionHeading number="02" eyebrow="MY TOOLKIT" title="Skills & technologies"/>
        <p className="section-intro">Tools and technologies I’ve worked with through coursework and projects.</p>
        <div className="skills-grid">
          {skills.map((skill, i) => <motion.div className="skill-card" key={skill.name} initial={{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05}}>
            <div className="skill-icon"><skill.icon size={21}/></div><div><strong>{skill.name}</strong><span>{skill.group}</span></div><ArrowUpRight className="skill-arrow" size={16}/>
          </motion.div>)}
        </div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <SectionHeading number="03" eyebrow="SELECTED WORK" title="Projects I've built"/>
        <p className="section-intro">A look at the academic projects where I’ve applied my skills and learned by building.</p>
        <div className="project-list">
          {projects.map((project) => <article className="project-card" key={project.number}>
            <div className="project-number">{project.number}</div>
            <div className="project-main">
              <span className="eyebrow">{project.type}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul>{project.details.map(item => <li key={item}>{item}</li>)}</ul>
              <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
            </div>
            <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={project.linkLabel}><ArrowUpRight size={22}/><span>{project.linkLabel}</span></a>
          </article>)}
        </div>
      </section>

      <section className="section-wrap education-section" id="education">
        <SectionHeading number="04" eyebrow="EDUCATION" title="Where I'm learning"/>
        <div className="education-card">
          <div className="education-icon"><GraduationCap size={27}/></div>
          <div className="education-info"><span className="eyebrow">DIPLOMA · COMPUTER ENGINEERING</span><h3>Government Polytechnic Mumbai</h3><p>Sandwich Pattern · Third Year · 6th Semester</p></div>
          <div className="education-date">CURRENT</div>
        </div>
        <div className="education-card secondary">
          <div className="education-icon"><BriefcaseBusiness size={25}/></div>
          <div className="education-info"><span className="eyebrow">SECONDARY SCHOOL CERTIFICATE</span><h3>SSC</h3><p>Completed with 89.20%</p></div>
          <div className="education-date">89.20%</div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <span className="eyebrow">05 / GET IN TOUCH</span>
          <h2>Have an opportunity<br/>or an idea<span className="accent">?</span></h2>
          <p>I’m looking for a 6-month Backend Developer Internship. Let’s connect.</p>
          <a className="button button-primary contact-button" href="mailto:mnshaikh2208@gmail.com">Say hello <ArrowUpRight size={18}/></a>
          <div className="contact-details">
            <a href="mailto:mnshaikh2208@gmail.com"><Mail size={17}/> mnshaikh2208@gmail.com</a>
            <a href="tel:+919403570134"><Phone size={17}/> +91 9403570134</a>
            <span><MapPin size={17}/> Mumbai, Maharashtra, India</span>
            <a href="https://github.com/mnshaikh2208" target="_blank" rel="noreferrer"><Github size={17}/> github.com/mnshaikh2208</a>
            <a href="https://www.linkedin.com/in/YOUR-LINKEDIN-HANDLE" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home">MM<span>.</span></a><span>Designed & built by Mohammad Meraj</span><a href="#home">BACK TO TOP ↑</a></footer>
  </div>;
}




