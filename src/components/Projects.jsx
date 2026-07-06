import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Delhi Metro Route Finder",
    description:
      "A smart metro route finder that calculates the shortest path, fare estimation, and travel details between stations.",
    tech: ["React", "JavaScript", "CSS"],

    // CHANGE THIS TO YOUR ACTUAL REPOSITORY NAME
    github: "https://github.com/umaa2404/Delhi-Metro-Route-Finder",

    live: "https://umaa2404.github.io/Delhi-Metro-Route-Finder/",
  },

  {
    title: "Dockerized Node.js Application",
    description:
      "Containerized Node.js application with Docker Compose and CI/CD pipeline.",
    tech: ["Node.js", "Docker", "GitHub Actions"],

    github: "https://github.com/umaa2404/dockerized-node-app",

  },

  {
    title: "Monitoring & Logging System",
    description:
      "Application monitoring using Prometheus, Grafana and Morgan logging.",
    tech: ["Prometheus", "Grafana", "Node.js"],

    // CHANGE THIS IF YOUR REPO NAME IS DIFFERENT
    github: "https://github.com/umaa2404/monitoring-logging-system",

  },

  {
    title: "Math Quiz Game",
    description:
      "Interactive quiz game with timer, score tracking and responsive UI.",
    tech: ["React", "JavaScript", "CSS"],

    // CHANGE THIS TO YOUR ACTUAL REPOSITORY NAME
    github: "https://github.com/umaa2404/mini-project",

  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#020617] text-white py-28 px-8"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-[#0F172A] border border-white/10 rounded-3xl p-8 shadow-xl"
            >
              <h3 className="text-3xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-violet-700 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-5 mt-8">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-violet-600 px-5 py-2 rounded-lg hover:bg-violet-700 transition"
                >
                  <FaGithub />
                  GitHub
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 border border-violet-500 px-5 py-2 rounded-lg hover:bg-violet-700 transition"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                )}

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;