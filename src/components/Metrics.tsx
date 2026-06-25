const metrics = [
  "Software Development with AI Certified",
  "6+ Applications Built",
  "12+ Technologies Practiced",
  "Founder of LTM AI Studio",
  "Open to Full-Time & Contract Roles",
];

function Metrics() {
  return (
    <section className="metrics-section">
      {metrics.map((metric) => (
        <div className="metric-card" key={metric}>
          {metric}
        </div>
      ))}
    </section>
  );
}

export default Metrics;