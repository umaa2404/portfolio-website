
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { Code2, Network, Download, ArrowDown, Mail } from "lucide-react";
import profile from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="hero-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="hero-copy"
        >
          <span className="availability">
            <span /> Open to opportunities
          </span>

          <p className="hero-kicker">Hello, I'm</p>

          <h1>
            Umamani <span className="gradient-text">Singh</span>
          </h1>

          <div className="hero-role">
            <TypeAnimation
              sequence={[
                "Java Full Stack Developer",
                1800,
                "Frontend & Backend Developer",
                1800,
                "Problem Solver & Builder",
                1800,
              ]}
              wrapper="span"
              speed={48}
              repeat={Infinity}
            />
          </div>

          <p className="hero-description">
            I build responsive web experiences and practical software
            solutions, combining Java, Spring Boot, React.js and
            modern development tools.
          </p>

          <div className="hero-actions">
            <a
              className="button-primary"
              href="/portfolio-website/resume.pdf"
              download
            >
              <Download size={17} />
              Download Resume
            </a>

            <a className="button-secondary" href="#projects">
              Explore Projects
              <ArrowDown size={16} />
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/umaa2404"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 />
            </a>

            <a
              href="https://www.linkedin.com/in/umamani-singh-96a4a6328/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Network />
            </a>

            <a
              href="mailto:umamanikat22@gmail.com"
              aria-label="Email"
            >
              <Mail />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="hero-visual"
        >
          <div className="portrait-ring">
            <img src={profile} alt="Portrait of Umamani Singh" />
          </div>

          <div className="floating-tag tag-top">
            Java · Spring Boot
          </div>

          <div className="floating-tag tag-bottom">
            React · APIs · SQL
          </div>
        </motion.div>
      </div>

      <a className="scroll-cue" href="#about">
        Scroll to explore <ArrowDown size={14} />
      </a>
    </section>
  );
}
