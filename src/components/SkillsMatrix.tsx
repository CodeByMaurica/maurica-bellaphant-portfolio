function SkillsMatrix() {
  return (
    <section className="section dark-section">
      <p className="section-label">Skills Matrix</p>
      <h2>Technical Expertise</h2>

      <div className="skills-matrix">

        <div className="matrix-card">
          <h3>Frontend</h3>

          <ul>
            <li>React</li>
            <li>TypeScript</li>
            <li>JavaScript</li>
            <li>HTML</li>
            <li>CSS</li>
          </ul>
        </div>

        <div className="matrix-card">
          <h3>Backend</h3>

          <ul>
            <li>Node.js</li>
            <li>Express</li>
            <li>REST APIs</li>
          </ul>
        </div>

        <div className="matrix-card">
          <h3>Database</h3>

          <ul>
            <li>PostgreSQL</li>
            <li>SQL</li>
          </ul>
        </div>

        <div className="matrix-card">
          <h3>Tools</h3>

          <ul>
            <li>Git</li>
            <li>GitHub</li>
            <li>Vercel</li>
            <li>Postman</li>
          </ul>
        </div>

        <div className="matrix-card">
          <h3>AI</h3>

          <ul>
            <li>OpenAI</li>
            <li>Prompt Engineering</li>
            <li>AI Automation</li>
          </ul>
        </div>

      </div>
    </section>
  );
}

export default SkillsMatrix;