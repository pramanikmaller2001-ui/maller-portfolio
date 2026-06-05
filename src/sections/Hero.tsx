import {
    FiGithub,
    FiLinkedin,
    FiMail,
  } from "react-icons/fi";
  
  import Container from "../components/common/Container";
  import { personalInfo } from "../data/portfolioData";
  
  const technologies = [
    "React.js",
    "TypeScript",
    "Java",
    "Spring Boot",
    "Microservices",
    "WebRTC",
  ];
  
  export default function Hero() {
    return (
      <section
        id="home"
        className="min-h-[90vh] flex items-center py-20"
      >
        <Container>
          <div
            className="
              grid
              lg:grid-cols-2
              gap-16
              items-center
            "
          >
            {/* Left Content */}
            <div>
              <div
                className="
                  inline-flex
                  items-center
                  rounded-full
                  px-4
                  py-2
                  text-sm
                  font-medium
                  bg-blue-100
                  text-blue-700
                  dark:bg-blue-900/30
                  dark:text-blue-300
                "
              >
                Software Engineer
              </div>
              <div
                className="
                  mt-4
                  inline-flex
                  items-center
                  rounded-full
                  px-4
                  py-2
                  text-sm
                  font-medium
                  border
                  border-slate-300
                  dark:border-slate-700
                "
              >
                🚀 2+ Years Professional Experience
              </div>
  
              <h1
                className="
                  mt-6
                  text-5xl
                  lg:text-7xl
                  font-bold
                  leading-tight
                "
              >
                Building Real-Time Systems,
                <br />
                Enterprise Applications &
                <br />
                Modern Web Experiences
              </h1>
  
              <p
                className="
                  mt-6
                  text-xl
                  font-semibold
                "
              >
                Maller Pramanik
              </p>
  
              <p
                className="
                  mt-2
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {personalInfo.title}
              </p>
  
              <p
                className="
                  mt-6
                  text-lg
                  leading-relaxed
                  text-slate-600
                  dark:text-slate-300
                  max-w-2xl
                "
              >
                {personalInfo.heroDescription}
              </p>
  
              <div
                className="
                  flex
                  flex-wrap
                  gap-3
                  mt-8
                "
              >
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="
                      px-4
                      py-2
                      rounded-full
                      text-sm
                      bg-slate-100
                      dark:bg-slate-800
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>
  
              <div
                className="
                  flex
                  flex-wrap
                  gap-4
                  mt-10
                "
              >
                <a
                  href="#projects"
                  className="
                    px-6
                    py-3
                    rounded-xl
                    bg-primary
                    text-white
                    font-medium
                    shadow-lg
                    hover:scale-105
                    transition
                  "
                >
                  View Projects
                </a>
  
                <a
                  href="/resume/Maller_Pramanik_Resume.pdf"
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
                    transition
                  "
                >
                  Download Resume
                </a>
              </div>
  
              <div
                className="
                  flex
                  gap-6
                  mt-10
                "
              >
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary transition"
                >
                  <FiGithub size={24} />
                </a>
  
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary transition"
                >
                  <FiLinkedin size={24} />
                </a>
  
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="hover:text-primary transition"
                >
                  <FiMail size={24} />
                </a>
              </div>
            </div>
  
            {/* Right Image */}
            <div className="flex justify-center">
              <div
                className="
                  relative
                  p-2
                  rounded-[2rem]
                  bg-gradient-to-br
                  from-blue-500
                  via-purple-500
                  to-cyan-500
                "
              >
                <img
                src={`${import.meta.env.BASE_URL}profile.jpg`}
                alt="Maller Pramanik"
                className="
                    w-[340px]
                    lg:w-[420px]
                    h-auto
                    rounded-[1.7rem]
                    shadow-2xl
                "
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    );
  }