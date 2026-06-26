function GitHubSection() {
  return (
    <section className="section dark-section">
      <p className="section-label">Open Source & Development</p>
      <h2>GitHub Activity</h2>

      <div className="github-box">
        <p>
          I use GitHub to document my growth as a software developer, organize
          my projects, and showcase applications built with React, TypeScript,
          Node.js, PostgreSQL, REST APIs, and AI tools.
        </p>

        <a
          href="https://github.com/Codebymaurica"
          target="_blank"
          rel="noreferrer"
          className="github-button"
        >
          View My GitHub →
        </a>
      </div>
    </section>
  );
}

export default GitHubSection;