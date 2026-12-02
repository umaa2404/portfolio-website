import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certificates = [
  { title: "Power BI Internship Certificate", issuer: "CodeAlpha" },
  { title: "MERN Stack", issuer: "Softronic Automation" },
  { title: "Full Stack Web Development Internship Certificate", issuer: "SkillHigh" },
];

export default function Certificates() {
  return (
    <section id="certificates" className="section-shell">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">Learning milestones</span>
          <h2>Certificates & <span className="gradient-text">learning</span></h2>
        </div>
        <div className="certificate-grid">
          {certificates.map((item, index) => (
            <motion.article key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="certificate-card">
              <Award size={25} />
              <div><h3>{item.title}</h3><p>{item.issuer}</p></div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
