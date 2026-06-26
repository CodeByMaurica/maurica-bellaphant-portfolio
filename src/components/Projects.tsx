const projects = [
  {
    type: "Career Platform",
    title: "Pivot Tech Connect",
    description:
      "A career support platform for technology students and alumni. It helps track job openings, industry research, alumni outreach, and career resources.",
    tags: ["React", "TypeScript", "Responsive Design"],
    demo: "#",
    github: "https://github.com/Codebymaurica",
  },
  {
    type: "Full Stack CRM",
    title: "Client CRM System",
    description:
      "A full-stack CRM app for managing clients, business details, contact information, notes, and client status using a real backend and PostgreSQL database.",
    tags: ["React", "Node.js", "Express", "PostgreSQL"],
    demo: "#",
    github: "https://github.com/Codebymaurica",
  },
  {
    type: "AI Business Website",
    title: "LTM AI Studio",
    description:
      "A professional website for my AI automation company focused on helping businesses streamline workflows with AI, websites, and custom systems.",
    tags: ["React", "TypeScript", "AI", "Business Automation"],
    demo: "#",
    github: "https://github.com/Codebymaurica",
  },
];

function Projects() {
  return (
    <section id="projects" className="section dark-section">
      <p className="section-label">What I've Built</p>
      <h2>Featured Projects</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <p className="project-type">{project.type}</p>
            <span className="status completed">Completed</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="project-links">
              <a href={project.demo}>Live Demo →</a>
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;