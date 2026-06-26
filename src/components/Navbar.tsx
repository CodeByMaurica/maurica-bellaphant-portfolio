function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="logo">MB</a>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#projects">Projects</a>
        <a href="/Maurica-Bellaphant-Resume.pdf" download>Resume</a>
        <a href="https://github.com/Codebymaurica" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://linkedin.com/in/msbellaphant" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="#contact">Contact</a>
      </div>

      <a className="nav-button" href="mailto:M.bellaphant@icloud.com">
        Hire Me
      </a>
    </nav>
  );
}

export default Navbar;