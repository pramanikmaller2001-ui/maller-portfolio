import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from "react-icons/fi";

import Container from "../components/common/Container";
import { personalInfo } from "../data/portfolioData";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24"
    >
      <Container>
        <div
          className="
            rounded-[2rem]
            p-10
            lg:p-16
            border
            border-slate-200
            dark:border-slate-800
            bg-slate-100
            dark:bg-slate-900
            text-center
          "
        >
          {/* Heading */}
          <div className="max-w-3xl mx-auto">
            <h2
              className="
                text-4xl
                lg:text-5xl
                font-bold
                tracking-tight
              "
            >
              Let's Connect
            </h2>

            <p
              className="
                mt-4
                text-lg
                text-slate-600
                dark:text-slate-400
              "
            >
              Open to software engineering opportunities,
              collaborations and discussions around
              modern technologies.
            </p>
          </div>

          {/* Description */}
          <p
            className="
              max-w-3xl
              mx-auto
              mt-8
              text-lg
              leading-relaxed
              text-slate-600
              dark:text-slate-300
            "
          >
            I'm passionate about building scalable
            applications, real-time systems and
            continuously learning emerging technologies.
            Whether you have an exciting opportunity,
            a challenging problem to solve or simply
            want to connect, I'd love to hear from you.
          </p>

          {/* CTA Buttons */}
          <div
            className="
              flex
              flex-wrap
              justify-center
              gap-4
              mt-10
            "
          >
            <a
              href={`mailto:${personalInfo.email}`}
              className="
                px-6
                py-3
                rounded-xl
                bg-primary
                text-white
                font-medium
                hover:scale-105
                transition-all
                duration-300
              "
            >
              Email Me
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="
                px-6
                py-3
                rounded-xl
                border
                border-slate-300
                dark:border-slate-700
                hover:scale-105
                transition-all
                duration-300
              "
            >
              <span className="flex items-center gap-2">
                <FiLinkedin />
                LinkedIn
              </span>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="
                px-6
                py-3
                rounded-xl
                border
                border-slate-300
                dark:border-slate-700
                hover:scale-105
                transition-all
                duration-300
              "
            >
              <span className="flex items-center gap-2">
                <FiGithub />
                GitHub
              </span>
            </a>
          </div>

          {/* Contact Info */}
          <div
            className="
              flex
              flex-wrap
              justify-center
              gap-4
              mt-12
            "
          >
            <div
              className="
                flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                bg-white
                dark:bg-slate-800
                border
                border-slate-200
                dark:border-slate-700
              "
            >
              <FiMapPin />
              <span>{personalInfo.location}</span>
            </div>

            <div
              className="
                flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                bg-white
                dark:bg-slate-800
                border
                border-slate-200
                dark:border-slate-700
              "
            >
              <FiMail />
              <span>{personalInfo.email}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}