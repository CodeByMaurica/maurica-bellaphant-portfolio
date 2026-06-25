function Experience() {
  const experiences = [
    {
      year: "2026",
      title: "Software Development with AI Certification",
      company: "Pivot Technology School",
    },
    {
      year: "2026",
      title: "Founder",
      company: "LTM AI Studio",
    },
    {
      year: "2025 - 2026",
      title: "Accounts Payable Clerk",
      company: "Homemakers Furniture",
    },
    {
      year: "2023 - 2025",
      title: "Service Area Representative",
      company: "Hussmann",
    },
  ];

  return (
    <section className="section">
      <p className="section-label">Career Journey</p>
      <h2>Experience & Education</h2>

      <div className="timeline">
        {experiences.map((item) => (
          <div className="timeline-item" key={item.title}>
            <div className="timeline-year">{item.year}</div>

            <div className="timeline-content">
              <h3>{item.title}</h3>
              <p>{item.company}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;