import { motion } from "framer-motion";

const experiences = [
  {
    company: "Alfido Tech",
    role: "DevOps Intern",
    duration: "2026",
    description:
      "Worked on Docker, Terraform, Prometheus, Grafana, CI/CD and monitoring projects.",
  },
  {
    company: "Personal Projects",
    role: "Full Stack Developer",
    duration: "2025 - Present",
    description:
      "Built MERN stack applications, AI tools, portfolio website, and REST APIs.",
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#020617] text-white py-28 px-8"
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-20">
          Experience
        </h2>

        <div className="relative border-l-2 border-violet-500">

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-16 ml-8"
            >
              <div className="absolute w-5 h-5 bg-violet-500 rounded-full -left-[11px]"></div>

              <h3 className="text-2xl font-bold">
                {exp.role}
              </h3>

              <h4 className="text-violet-400 mt-2">
                {exp.company}
              </h4>

              <p className="text-gray-500 mt-1">
                {exp.duration}
              </p>

              <p className="text-gray-400 mt-4 leading-7">
                {exp.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;