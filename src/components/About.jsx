import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaBriefcase,
  FaCertificate,
} from "react-icons/fa";

function About() {
  const stats = [
    {
      icon: <FaLaptopCode />,
      number: "15+",
      title: "Projects",
    },
    {
      icon: <FaBriefcase />,
      number: "3",
      title: "Internships",
    },
    {
      icon: <FaCertificate />,
      number: "10+",
      title: "Technologies",
    },
    {
      icon: <FaGraduationCap />,
      number: "2027",
      title: "Graduation",
    },
  ];

  return (
    <section
      id="about"
      className="bg-[#020617] text-white py-28 px-8"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{opacity:0,y:40}}
          whileInView={{opacity:1,y:0}}
          transition={{duration:0.8}}
          className="text-5xl font-bold text-center"
        >
          About Me
        </motion.h2>

        <motion.p
          initial={{opacity:0}}
          whileInView={{opacity:1}}
          transition={{delay:.3}}
          className="max-w-4xl mx-auto mt-8 text-center text-gray-400 text-lg leading-9"
        >
          I'm a Final-year Computer Science undergraduate passionate about
          Full Stack Development, DevOps, Cloud Computing and Data Analytics.

          I enjoy building scalable web applications, automating deployments,
          and creating modern software solutions using technologies like
          React.js, Node.js, Express.js, MongoDB, Docker, Terraform,
          Prometheus, Grafana, Git and Power BI.

          I'm actively looking for Software Development and DevOps
          opportunities where I can contribute, learn and grow.
        </motion.p>

        <div className="grid md:grid-cols-4 gap-8 mt-20">

          {stats.map((item,index)=>(
            <motion.div
            key={index}
            initial={{opacity:0,y:50}}
            whileInView={{opacity:1,y:0}}
            transition={{delay:index*0.2}}
            whileHover={{scale:1.05}}
            className="bg-[#0F172A] border border-white/10 rounded-3xl p-8 text-center shadow-xl hover:border-violet-500 transition">

                <div className="text-5xl text-violet-400 flex justify-center mb-5">
                    {item.icon}
                </div>

                <h1 className="text-4xl font-bold">
                    {item.number}
                </h1>

                <p className="mt-3 text-gray-400">
                    {item.title}
                </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default About;