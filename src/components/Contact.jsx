import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#020617] text-white py-24 px-6"
    >
      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-5xl font-bold mb-4">
          Contact Me
        </h2>

        <p className="text-gray-400 mb-12">
          I'm open to internships, full-time opportunities and collaborations.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-700 text-left space-y-6">

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-violet-400 text-xl" />
              <span>umamanikat22@gmail.com</span>
            </div>

            <div className="flex items-center gap-4">
              <FaPhone className="text-violet-400 text-xl" />
              <span>+91 7633060344</span>
            </div>

            <div className="flex items-center gap-4">
              <FaGithub className="text-violet-400 text-xl" />
              <a
                href="https://github.com/umaa2404"
                target="_blank"
                rel="noreferrer"
                className="hover:text-violet-400"
              >
                github.com/umaa2404
              </a>
            </div>

            <div className="flex items-center gap-4">
              <FaLinkedin className="text-violet-400 text-xl" />
              <a
                href="https://linkedin.com/in/umamani-singh-96a46328"
                target="_blank"
                rel="noreferrer"
                className="hover:text-violet-400"
              >
                LinkedIn Profile
              </a>
            </div>

          </div>

          <form className="bg-slate-900 p-8 rounded-2xl border border-slate-700 space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-slate-800 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg bg-slate-800 outline-none"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-3 rounded-lg bg-slate-800 outline-none"
            />

            <button
              className="w-full bg-violet-600 hover:bg-violet-700 py-3 rounded-lg transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;