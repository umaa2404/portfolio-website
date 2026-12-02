import { motion } from "framer-motion";
import { GraduationCap, Code2, Layers3, MapPin } from "lucide-react";

const highlights = [
  { icon: GraduationCap, value: "2027", label: "Expected graduation" },
  { icon: Code2, value: "7", label: "Featured projects" },
  { icon: Layers3, value: "Full Stack", label: "Development focus" },
  { icon: MapPin, value: "Prayagraj", label: "Uttar Pradesh, India" },
];

export default function About() {
  return (
    <section id="about" className="section-shell">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">A little about me</span>
          <h2>Building useful things with <span className="gradient-text">technology.</span></h2>
        </div>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="about-copy">
          I’m a final-year B.Tech Computer Science and Engineering student at BBS College of Engineering and Technology, Prayagraj. I enjoy building responsive web applications, exploring AI-powered tools and turning data into useful insights. My current focus is growing as a Java Full Stack Developer, with hands-on experience across Java, Spring Boot, React.js, databases, REST APIs and developer tools.
        </motion.p>
        <div className="highlight-grid">
          {highlights.map(({ icon: Icon, value, label }, index) => (
            <motion.div key={label} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="highlight-card">
              <Icon size={22} />
              <strong>{value}</strong>
              <span>{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
