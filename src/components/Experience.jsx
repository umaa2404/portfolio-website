import { motion } from "framer-motion";

const experiences = [
  {
    role: "Full Stack Web Development Intern",
    company: "SkillHigh",
    period: "Internship",
    points: [
      "Built responsive web applications using React.js, Node.js and MongoDB.",
      "Developed and integrated REST APIs for full-stack application functionality.",
      "Used Git and GitHub for version control and project collaboration.",
    ],
  },
  {
    role: "Power BI Intern",
    company: "CodeAlpha",
    period: "Internship",
    points: [
      "Developed interactive dashboards for Financial Health, HR Analytics and Educational Performance datasets.",
      "Cleaned, transformed and analysed data to identify trends and generate actionable insights.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="section-container narrow-container">
        <div className="section-heading">
          <span className="eyebrow">Learning by building</span>
          <h2>Internship <span className="gradient-text">experience</span></h2>
          <p>Practical experience gained through development and data-analytics internships.</p>
        </div>
        <div className="experience-list">
          {experiences.map((item, index) => (
            <motion.article key={item.company} initial={{ opacity: 0, x: index % 2 ? 24 : -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="experience-card">
              <div className="experience-marker" />
              <div className="experience-meta"><span>{item.company}</span><span>{item.period}</span></div>
              <h3>{item.role}</h3>
              <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
