function FeaturedProject() {
  return (
    <section className="section featured-project-section">
      <p className="section-label">Featured Project</p>
      <h2>Pivot Tech Connect</h2>

      <div className="featured-project">
        <div>
          <img
            src="/projects/project-showcase.png"
            alt="Pivot Tech Connect project preview"
            className="featured-image"
          />
        </div>

        <div>
          <span className="status completed">Completed</span>

          <p>
            Pivot Tech Connect is a career support platform built for technology
            students and alumni. It helps users track job openings, explore
            industry research, manage alumni outreach, and stay connected with
            career resources.
          </p>

          <div className="tags">
            <span>React</span>
            <span>TypeScript</span>
            <span>Responsive Design</span>
            <span>Career Platform</span>
          </div>

          <div className="project-links">
            <a href="#">Live Demo →</a>
            <a
              href="https://github.com/Codebymaurica"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProject;