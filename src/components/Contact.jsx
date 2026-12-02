
import {
  Code2,
  Network,
  Mail,
  Phone,
  ArrowUpRight
} from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="section-shell section-alt">
      <div className="section-container contact-container">

        <div className="section-heading">
          <span className="eyebrow">Let's connect</span>

          <h2>
            Have an opportunity or an idea?
            <span className="gradient-text"> Let's talk.</span>
          </h2>

          <p>
            I'm interested in entry-level software development
            roles, internships and meaningful collaborations.
          </p>
        </div>

        <div className="contact-links">

          <a href="mailto:umamanikat22@gmail.com">
            <Mail />
            <span>
              <small>Email</small>
              umamanikat22@gmail.com
            </span>
            <ArrowUpRight />
          </a>

          <a href="tel:+917633060344">
            <Phone />
            <span>
              <small>Phone</small>
              +91 7633060344
            </span>
            <ArrowUpRight />
          </a>

          <a
            href="https://github.com/umaa2404"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 />
            <span>
              <small>GitHub</small>
              github.com/umaa2404
            </span>
            <ArrowUpRight />
          </a>

          <a
            href="https://www.linkedin.com/in/umamani-singh-96a4a6328/"
            target="_blank"
            rel="noreferrer"
          >
            <Network />
            <span>
              <small>LinkedIn</small>
              Connect with me
            </span>
            <ArrowUpRight />
          </a>

        </div>
      </div>
    </section>
  );
}
