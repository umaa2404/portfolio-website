import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-10 bg-[#020617] text-white"
    >
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-violet-400 text-xl mb-2">
            Hi, I'm
          </p>

          <h1 className="text-6xl font-bold leading-tight">
            Umamani Singh
          </h1>

          <div className="text-3xl font-semibold mt-5 text-violet-300">
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "DevOps Enthusiast",
                2000,
                "Cloud Learner",
                2000,
                "Power BI Developer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-400 mt-6 leading-8 text-lg">
            Final-year Computer Science undergraduate passionate about
            Full Stack Development, DevOps, Cloud Computing, and building
            scalable applications with modern technologies.
          </p>

          <div className="flex gap-5 mt-8">

            <a
              href="/resume.pdf"
              download
              className="bg-violet-600 hover:bg-violet-700 px-7 py-3 rounded-xl flex items-center gap-2 transition"
            >
              <FaDownload />
              Resume
            </a>

            <a
              href="https://github.com/umaa2404"
              target="_blank"
              rel="noreferrer"
              className="border border-violet-500 px-7 py-3 rounded-xl hover:bg-violet-700 transition flex items-center gap-2"
            >
              <FaGithub />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/umamani-singh-96a46328/"
              target="_blank"
              rel="noreferrer"
              className="border border-violet-500 px-7 py-3 rounded-xl hover:bg-violet-700 transition flex items-center gap-2"
            >
              <FaLinkedin />
              LinkedIn
            </a>

          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative">

            <div className="absolute inset-0 bg-violet-600 blur-[90px] rounded-full opacity-50"></div>

            <img
              src={profile}
              alt="profile"
              className="relative w-[380px] h-[380px] object-cover rounded-full border-4 border-violet-500 shadow-[0_0_60px_rgba(139,92,246,0.6)]"
            />

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;