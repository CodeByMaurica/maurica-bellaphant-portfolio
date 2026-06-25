const skills = [
  "HTML & CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Express",
  "PostgreSQL",
  "REST APIs",
  "Git & GitHub",
  "AI Tools",
  "Responsive Design",
  "Vercel Deployment",
];

function Skills() {
  return (
    <section id="skills" className="section">
      <p className="section-label">What I Work With</p>
      <h2>My Tech Stack</h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            <h3>{skill}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;