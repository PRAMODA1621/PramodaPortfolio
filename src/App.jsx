import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./index.css";
import heroImg from "./assets/hero.jpg";

/* === RIPPLE EFFECT (particles removed) === */
function ParticleCanvas() {
  const canvasRef = useRef(null);
  const ripples = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ripples.current = ripples.current.filter((r) => r.alpha > 0);
      for (const r of ripples.current) {
        r.radius += 2.2;
        r.alpha -= 0.018;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, 2 * Math.PI);
        ctx.strokeStyle = `hsla(${r.hue}, 100%, 70%, ${r.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    const addRipple = (e) => {
      ripples.current.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        alpha: 0.6,
        hue: 200 + Math.random() * 60,
      });
    };
    window.addEventListener("click", addRipple);
    return () => window.removeEventListener("click", addRipple);
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" />;
}

export default function App() {
  const sections = ["home", "about", "projects", "skills", "contact"];
  const refs = useRef({});
  sections.forEach((s) => (refs.current[s] = refs.current[s] || React.createRef()));

  const [active, setActive] = useState("home");
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.dataset.section)),
      { rootMargin: "-40% 0px -40% 0px" }
    );
    Object.values(refs.current).forEach((r) => r.current && observer.observe(r.current));
    return () => observer.disconnect();
  }, []);

  const glideTo = (id) =>
    refs.current[id]?.current?.scrollIntoView({ behavior: "smooth", block: "center" });

  /* === PROJECTS WITH CLICKABLE LINKS === */
  const domains = {
    NLP: [
      {
        title: "Fake News Detector",
        desc: "Detecting fake or misleading news using NLP techniques.",
        link: "https://github.com/PRAMODA1621/NLPProjects/blob/main/NLPMainApp.py",
      },
    ],
    "Machine Learning": [
      {
        title: "Advanced House Price Prediction",
        desc: "Predicting house prices with advanced feature engineering.",
        link: "https://github.com/PRAMODA1621/MLProject/blob/main/MLProject1.py",
      },
      {
        title: "Customer Segmentation",
        desc: "Segmenting customers using clustering and PCA.",
        link: "https://github.com/PRAMODA1621/MLProject/blob/main/MLProject2.py",
      },
    ],
    "Statistical Modelling": [],
    "Advanced Deep Learning": [
      {
        title: "Detecting Brain Tumor",
        desc: "CNN model for detecting brain tumors from MRI scans.",
        link: "https://github.com/PRAMODA1621/BrainTumorProject",
      },
      {
        title: "Creating ANN from Scratch",
        desc: "Neural network implemented from first principles.",
        link: "https://github.com/PRAMODA1621/RNNProjects/blob/main/RNNFromScratch.py",
      },
      {
        title: "Predict Sine Wave",
        desc: "LSTM network to predict a sine wave pattern.",
        link: "https://github.com/PRAMODA1621/RNNProjects/blob/main/PredictSineWaveRNN",
      },
      {
        title: "Predicting Sales Data",
        desc: "Forecasting sales using time series deep learning models.",
      },
    ],
    "Reinforcement Learning": [],
    "Research Projects": [],
  };

  const backdropClick = (e) => {
    if (e.target.classList.contains("panel-backdrop")) setSelectedDomain(null);
  };

  const openProject = (url) => {
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={`holo-root ${mounted ? "fade-in" : ""}`}>
      <ParticleCanvas />
      <div className="holo-bg" />

      {/* NAVBAR */}
      <header className="navbar">
        <div className="brand" onClick={() => glideTo("home")}>
          <div className="brand-dot" />
          <div className="brand-text">
            <div className="brand-name">Pramoda N P</div>
            <div className="brand-tag">AI • ML • Research</div>
          </div>
        </div>
        <nav className="nav-right">
          {sections.map((s) => (
            <button
              key={s}
              className={`nav-link ${active === s ? "active" : ""}`}
              onClick={() => glideTo(s)}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </nav>
      </header>

      {/* HERO */}
      <section id="home" ref={refs.current["home"]} data-section="home" className="hero-section">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-intro">Hello — I’m</div>
            <h1 className="hero-name">
              <span className="hero-first">Pramoda</span>
              <span className="hero-last"> N P</span>
            </h1>
            <p className="hero-tagline">
              Building elegant ML & NLP systems — research-first, production-ready.
            </p>
            <div className="hero-ctas">
              <button className="btn-primary" onClick={() => glideTo("projects")}>
                Explore Projects
              </button>
              <button className="btn-ghost" onClick={() => glideTo("skills")}>
                Skills
              </button>
            </div>
          </div>
          <div className="hero-right">
            <div className="portrait-frame">
              <img src={heroImg} alt="Pramoda portrait" className="portrait-img" />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" ref={refs.current["about"]} data-section="about" className="section about-section">
        <div className="glass-panel">
          <h2>About</h2>
          <p>
            I am a dedicated student at St. Joseph's University, pursuing Computer Science and Statistics.
            My academic journey focuses on Machine Learning, Deep Learning, LLMs, and Transformers —
            striving to build robust, interpretable AI solutions.
          </p>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" ref={refs.current["projects"]} data-section="projects" className="section projects-section">
        <h2 className="section-title">Projects by Domain</h2>
        <div className="domain-grid">
          {Object.keys(domains).map((domain) => (
            <motion.div
              key={domain}
              className="domain-card"
              whileHover={{ scale: 1.03 }}
              onClick={() => setSelectedDomain(domain)}
            >
              <h3 className="domain-title">{domain}</h3>
              <p className="domain-count">{domains[domain].length} projects</p>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedDomain && (
            <>
              <motion.div
                className="panel-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={backdropClick}
              />
              <motion.div
                className="floating-panel"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
              >
                <div className="floating-header">
                  <h3>{selectedDomain}</h3>
                  <button className="close-btn" onClick={() => setSelectedDomain(null)}>✕</button>
                </div>
                <div className="floating-content">
                  {domains[selectedDomain].map((p, i) => (
                    <motion.div
                      key={i}
                      className="floating-item"
                      whileHover={{ translateY: -6 }}
                      onClick={() => openProject(p.link)}
                      style={{ cursor: p.link ? "pointer" : "default" }}
                    >
                      <h4>{p.title}</h4>
                      <p>{p.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </section>

      {/* SKILLS */}
      <section id="skills" ref={refs.current["skills"]} data-section="skills" className="section skills-section">
        <h2 className="section-title">Skills</h2>
        <div className="skills-row">
          {["tensorflow", "python", "java", "r", "mysql"].map((s) => (
            <div key={s} className="skill-chip">
              <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${s}/${s}-original.svg`} alt={s} />
            </div>
          ))}
          <div className="skill-chip">
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" alt="scikit-learn" />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" ref={refs.current["contact"]} data-section="contact" className="section contact-section">
        <div className="glass-panel contact-console">
          <h2>Let’s Connect</h2>
          <p>Reach out directly — happy to collaborate on research & projects.</p>
          <div className="contact-buttons">
            <a className="console-btn" href="mailto:nppramodaofficial@gmail.com">Email</a>
            <a className="console-btn" href="https://www.linkedin.com/in/pramoda-np-01167522b/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="console-btn" href="https://medium.com/@pramoda.krishna108" target="_blank" rel="noreferrer">Blog</a>
          </div>
        </div>
      </section>

      <footer className="site-footer">© {new Date().getFullYear()} Pramoda N P</footer>
    </div>
  );
}
