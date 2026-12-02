import { motion } from "framer-motion";

const groups = [
  { title: "Programming", items: ["Java", "JavaScript", "Python", "C"] },
  { title: "Frontend", items: ["HTML", "CSS", "React.js"] },
  { title: "Backend", items: ["Spring Boot", "Node.js", "Express.js", "REST APIs"] },
  { title: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB"] },
  { title: "Tools & Platforms", items: ["Git", "GitHub", "Docker", "Postman", "VS Code"] },
  { title: "AI & Data", items: ["Generative AI", "OpenAI API", "Hugging Face API", "Power BI"] },
  { title: "Core Concepts", items: ["DSA", "OOP", "DBMS"] },
];

export default function Skills() {
  return (
    <section id="skills" className="section-shell section-alt">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-heading">
          <span className="eyebrow">My toolkit</span>
          <h2>Skills & <span className="gradient-text">technologies</span></h2>
          <p>A practical toolkit built through coursework, internships and hands-on projects.</p>
        </motion.div>
        <div className="skills-grid">
          {groups.map((group, index) => (
            <motion.div key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="skill-card">
              <h3>{group.title}</h3>
              <div className="tech-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
