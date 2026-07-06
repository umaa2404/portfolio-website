import { motion } from "framer-motion";
import { FaAward } from "react-icons/fa";

const certificates = [
  {
    title: "DevOps Internship",
    issuer: "Alfido Tech",
    year: "2026",
  },
  {
    title: "Docker & CI/CD",
    issuer: "Alfido Tech",
    year: "2026",
  },
  {
    title: "Full Stack Development",
    issuer: "Self Learning",
    year: "2026",
  },
  {
    title: "Power BI",
    issuer: "Microsoft / Course",
    year: "2026",
  },
];

function Certificates() {
  return (
    <section
      id="certificates"
      className="bg-[#020617] text-white py-28 px-8"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {certificates.map((certificate, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="bg-[#0F172A] rounded-3xl border border-white/10 p-8 text-center shadow-xl"
            >
              <div className="text-5xl text-violet-400 flex justify-center mb-6">
                <FaAward />
              </div>

              <h3 className="text-xl font-bold">
                {certificate.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {certificate.issuer}
              </p>

              <p className="text-violet-400 mt-4">
                {certificate.year}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certificates;