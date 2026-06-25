function Hero() {
  return (
    <section className="hero">
      <p className="eyebrow">Available for hire · Open to full-time & remote</p>

      <h1>Maurica Bellaphant</h1>
      <h2>Software Developer with AI</h2>

      <p className="hero-text">
        I build full-stack web applications, responsive user interfaces,
        backend APIs, and AI-powered business tools. Certified in Software
        Development with AI through Pivot Technology School.
      </p>

      <div className="hero-buttons">
        <a href="#projects">View My Work</a>
        <a href="#contact" className="gold-btn">
          Get In Touch
        </a>
        <a
          href="https://github.com/Codebymaurica"
          target="_blank"
          rel="noreferrer"
          className="outline-btn"
        >
          GitHub ↗
        </a>
      </div>

      <div className="stats">
        <div>
          <strong>12+</strong>
          <span>Technologies</span>
        </div>
        <div>
          <strong>6+</strong>
          <span>Projects Built</span>
        </div>
        <div>
          <strong>AI</strong>
          <span>Certified</span>
        </div>
        <div>
          <strong>100%</strong>
          <span>Ready to Build</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;