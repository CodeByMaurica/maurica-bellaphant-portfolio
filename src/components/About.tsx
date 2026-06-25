import ProfileCard from "./ProfileCard";

function About() {
  return (
    <section id="about" className="section">
      <p className="section-label">My Story</p>
      <h2>About Me</h2>

      <div className="about-layout">
        <ProfileCard />

        <div>
          <p>
            Hi, I’m <strong>Maurica Bellaphant</strong>, a Software Developer
            with AI, entrepreneur, and founder of LTM AI Studio.
          </p>

          <p>
            My background includes customer service, business operations,
            nonprofit leadership, administration, and entrepreneurship. That
            gives me a strong understanding of real users, real problems, and
            how software can make work easier.
          </p>

          <p>
            I recently completed my Software Development with AI certification
            through Pivot Technology School, where I built projects using React,
            TypeScript, Node.js, Express, PostgreSQL, REST APIs, and AI tools.
          </p>

          <div className="roles">
            <span>Junior Software Developer</span>
            <span>Full Stack Developer</span>
            <span>Frontend Developer</span>
            <span>AI Automation Specialist</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;