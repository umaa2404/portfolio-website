
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, ExternalLink, Sparkles } from "lucide-react";

const projects = [
  {
    title: "Image Captioning Model",
    category: "AI & ML",
    description:
      "A deep-learning project that generates natural-language descriptions for images using a CNN, LSTM and Bahdanau Attention mechanism.",
    tech: ["Python", "TensorFlow", "CNN", "LSTM", "Bahdanau Attention"],
    github: "https://github.com/umaa2404/ImageCaptioningModel",
    featured: true,
  },
  {
    title: "AI Image Generator",
    category: "AI & ML",
    description:
      "A prompt-based image generation application featuring an image gallery, prompt history, favourites and image downloads.",
    tech: ["React.js", "Vite", "Hugging Face API", "JavaScript"],
    github: "https://github.com/umaa2404/ai-image-generator",
    featured: true,
  },
  {
    title: "Student Management System",
    category: "Full Stack",
    description:
      "A full-stack web application designed to organize student information and manage records through an interactive interface.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/umaa2404/Student-Management-System",
    featured: true,
  },
  {
    title: "Delhi Metro Route Finder",
    category: "Web Development",
    description:
      "A browser-based application that helps users select metro stations and explore routes across the Delhi Metro network.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/umaa2404/Delhi-Metro-Route-Finder",
    live: "https://umaa2404.github.io/Delhi-Metro-Route-Finder/",
    featured: true,
  },
  {
    title: "Dockerized Node.js Application",
    category: "DevOps",
    description:
      "A Node.js application packaged with Docker, with MongoDB configured for a consistent local development environment.",
    tech: ["Node.js", "Docker", "MongoDB", "Docker Compose"],
    github: "https://github.com/umaa2404/dockerized-node-app",
  },
  {
    title: "Financial Health Dashboard",
    category: "Data Analytics",
    description:
      "An interactive Power BI dashboard presenting financial indicators and key performance metrics for easier data analysis.",
    tech: ["Power BI", "Data Cleaning", "Data Analysis"],
    github:
      "https://github.com/umaa2404/CodeAlpha_Financial_Health_Dashboard",
  },
  {
    title: "Maths Quiz Game",
    category: "Web Development",
    description:
      "An interactive mathematics quiz application with score tracking and a responsive interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/umaa2404/mini-project",
    featured: true,
  },
];

const filters = [
  "All",
  "AI & ML",
  "Full Stack",
  "Web Development",
  "DevOps",
  "Data Analytics",
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") return projects;

    return projects.filter(
      (project) => project.category === activeFilter
    );
  }, [activeFilter]);

  return (
    <section id="projects" className="section-shell">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          <span className="eyebrow">
            <Sparkles size={15} /> Selected Work
          </span>

          <h2>
            Projects that turn ideas into{" "}
            <span className="gradient-text">working solutions.</span>
          </h2>

          <p>
            Explore projects across AI, full-stack development, web
            applications, DevOps and data analytics.
          </p>
        </motion.div>

        <div
          className="filter-row"
          role="group"
          aria-label="Filter projects by category"
        >
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`filter-chip ${
                activeFilter === filter ? "active" : ""
              }`}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <motion.article
              layout
              key={project.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              whileHover={{ y: -7 }}
              className="project-card"
            >
              <div className="project-card-top">
                <span className="project-category">
                  {project.category}
                </span>

                {project.featured && (
                  <span className="featured-label">Featured</span>
                )}
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="tech-list">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="project-links">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Code2 size={17} />
                    Source code
                    <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <span className="link-pending">
                    Repository link to be added
                  </span>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={16} />
                    Live demo
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <p className="projects-note">
          Some project repository links are not listed until the correct
          public GitHub URLs are confirmed.
        </p>
      </div>
    </section>
  );
}
