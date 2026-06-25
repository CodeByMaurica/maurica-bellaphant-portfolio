const reasons = [
  "Software Development with AI Certified",
  "Built multiple full-stack applications",
  "Experience with React, TypeScript, Node.js, and PostgreSQL",
  "Founder of LTM AI Studio",
  "Strong business, customer service, and leadership background",
  "Fast learner ready to contribute on day one",
];

function WhyHireMe() {
  return (
    <section className="section dark-section">
      <p className="section-label">Why Hire Me</p>
      <h2>More Than Just Code</h2>

      <div className="why-grid">
        {reasons.map((reason) => (
          <div className="why-card" key={reason}>
            ✓ {reason}
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyHireMe;