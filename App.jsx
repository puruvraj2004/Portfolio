import { useEffect, useState } from 'react';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'light';
    setTheme(saved);
    document.documentElement.dataset.theme = saved;
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.style.opacity = '1';
            e.target.style.transform = 'translateY(0)';
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.project-card, .skill-group, .contact-row').forEach((el, index) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = `opacity 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.1}s, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.1}s`;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav>
        <a href="#" className="nav-logo">PD</a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <button 
            className="theme-toggle" 
            id="themeToggle" 
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
          ></button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-bg-text" aria-hidden="true">PD</div>
        <p className="hero-eyebrow">Frontend Developer</p>
        <h1 className="hero-name">Pururaj<br /><em>Deora</em></h1>
        <p className="hero-tagline">Building modern web experiences — clean code, refined interfaces, lasting impressions.</p>
        <div className="hero-cta">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-ghost">Get in Touch</a>
        </div>
        <div className="hero-scroll" aria-hidden="true">Scroll</div>
      </section>

      <section id="about">
        <p className="section-label">01 — About</p>
        <div className="about-content">
          <h2 className="section-title">Crafting the web, one pixel at a time.</h2>
          <div className="about-body">
            <p>I'm a frontend developer passionate about turning ideas into polished, performant digital experiences. I care deeply about the details — from smooth animations to accessible markup — because great products are built in the margins.</p>
            <p>Whether it's a sleek landing page or a complex interactive application, I approach every project with curiosity and a commitment to quality. I believe the best interfaces are ones users don't think about — they just work.</p>
            <p>When I'm not coding, I'm exploring design systems, experimenting with creative CSS, or learning what's next in the web platform.</p>
          </div>
        </div>
      </section>

      <section id="skills">
        <p className="section-label">02 — Skills</p>
        <div className="skills-layout">
          <div className="skills-desc">
            <h2 className="section-title">Tools & technologies I work with.</h2>
            <p>A focused stack, used with depth rather than breadth. I prefer knowing fewer things well over knowing many things superficially.</p>
          </div>
          <div>
            <div className="skill-group">
              <p className="skill-group-label">Languages</p>
              <div className="skill-tags">
                <span className="skill-tag featured">HTML5</span>
                <span className="skill-tag featured">CSS3</span>
                <span className="skill-tag featured">JavaScript (ES6+)</span>
              </div>
            </div>
            <div className="skill-group">
              <p className="skill-group-label">Framework & Library</p>
              <div className="skill-tags">
                <span className="skill-tag featured">React</span>
                <span className="skill-tag">React Hooks</span>
                <span className="skill-tag">React Router</span>
                <span className="skill-tag">Context API</span>
              </div>
            </div>
            <div className="skill-group">
              <p className="skill-group-label">Styling</p>
              <div className="skill-tags">
                <span className="skill-tag">CSS Grid</span>
                <span className="skill-tag">Flexbox</span>
                <span className="skill-tag">CSS Animations</span>
                <span className="skill-tag">Responsive Design</span>
                <span className="skill-tag">CSS Variables</span>
              </div>
            </div>
            <div className="skill-group">
              <p className="skill-group-label">Tooling</p>
              <div className="skill-tags">
                <span className="skill-tag">Git & GitHub</span>
                <span className="skill-tag">VS Code</span>
                <span className="skill-tag">npm / yarn</span>
                <span className="skill-tag">Vite</span>
                <span className="skill-tag">Chrome DevTools</span>
              </div>
            </div>
            <div className="skill-group">
              <p className="skill-group-label">Principles</p>
              <div className="skill-tags">
                <span className="skill-tag">Web Accessibility (a11y)</span>
                <span className="skill-tag">Performance Optimization</span>
                <span className="skill-tag">Mobile-First Design</span>
                <span className="skill-tag">Clean Code</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects">
        <p className="section-label">03 — Projects</p>
        <h2 className="section-title" style={{ marginBottom: '3rem' }}>Selected work.</h2>
        <div className="projects-grid">
          <div className="project-card">
            <div className="project-num">01</div>
            <div>
              <h3 className="project-title">Gym & Fitness Management Platform</h3>
              <p className="project-desc">A modern fitness web application focused on delivering a smooth and engaging user experience through responsive design, dynamic dashboards, and interactive UI components. Built with performance optimization, clean architecture, and scalable frontend practices in mind.</p>
              <div className="project-tags">
                <span className="project-tag">React</span>
                <span className="project-tag">CSS Grid</span>
                <span className="project-tag">JavaScript</span>
              </div>
            </div>
            <a href="https://progress-gym.netlify.app/" className="project-link" target="_blank"
  rel="noopener noreferrer" >View Project</a>
          </div>
        </div>
      </section>

      <section id="contact">
        <p className="section-label">04 — Contact</p>
        <div className="contact-inner">
          <div>
            <h2 className="contact-heading">Let's build something <em>great</em> together.</h2>
          </div>
          <div>
            <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', fontWeight: 300, lineHeight: 1.7, marginBottom: '2rem' }}>
              Open to freelance projects, full-time roles, and interesting collaborations. Drop me a message — I reply to everything.
            </p>
            <div className="contact-links">
              <div className="contact-row">
                <span className="contact-type">Email</span>
                <a href="mailto:purvrajdeora@gmail.com" className="contact-value">purvrajdeora@gmail.com</a>
              </div>
              <div className="contact-row">
                <span className="contact-type">GitHub</span>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="contact-value">github.com/purvrajdeora</a>
              </div>
              <div className="contact-row">
                <span className="contact-type">LinkedIn</span>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="contact-value">linkedin.com/in/purvrajdeora</a>
              </div>
              <div className="contact-row">
                <span className="contact-type">Location</span>
                <span className="contact-value">Rajasthan, India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <span className="footer-copy">© 2025 Purvraj Deora. All rights reserved.</span>
        <span className="footer-mark">PD</span>
      </footer>
    </>
  );
}
