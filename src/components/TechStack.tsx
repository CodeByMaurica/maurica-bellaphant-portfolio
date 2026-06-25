function TechStack() {
  const tech = [
    "React",
    "TypeScript",
    "JavaScript",
    "HTML",
    "CSS",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Git",
    "GitHub",
    "REST APIs",
    "Vercel",
  ];

  return (
    <section className="section">
      <p className="section-label">Technical Skills</p>
      <h2>Technologies I Use</h2>

      <div className="tech-grid">
        {tech.map((item) => (
          <div className="tech-card" key={item}>
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

export default TechStack;