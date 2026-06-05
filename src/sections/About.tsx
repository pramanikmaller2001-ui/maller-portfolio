import { motion } from "framer-motion";

import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";

export default function About() {
  return (
    <section
      id="about"
      className="py-24"
    >
      <Container>
        <SectionHeading
          title="About Me"
          subtitle="Software engineer focused on real-time systems, enterprise applications and modern web technologies."
        />

        <div
          className="
          grid
          lg:grid-cols-2
          gap-12
        "
        >
          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <p
              className="
              text-lg
              leading-8
              text-slate-600
              dark:text-slate-300
            "
            >
              I'm a Full-Stack Software Engineer
              with experience building
              production-grade applications
              across real-time video analytics,
              enterprise authentication
              systems, traffic monitoring
              platforms, and large-scale data
              management solutions.
            </p>

            <p
              className="
              mt-6
              text-lg
              leading-8
              text-slate-600
              dark:text-slate-300
            "
            >
              My expertise spans React,
              TypeScript, WebRTC,
              Spring Boot, Microservices,
              MongoDB and modern frontend
              architecture. I enjoy solving
              complex engineering challenges
              and delivering reliable software
              that operates at scale.
            </p>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
            className="
            rounded-3xl
            border
            border-slate-200
            dark:border-slate-800
            p-8
            bg-slate-50
            dark:bg-slate-900
          "
          >
            <h3
              className="
              text-2xl
              font-semibold
              mb-6
            "
            >
              Engineering Focus
            </h3>

            <ul
              className="
              space-y-4
              text-slate-600
              dark:text-slate-300
            "
            >
              <li>
                • Real-Time Video Analytics
              </li>

              <li>
                • Enterprise Applications
              </li>

              <li>
                • WebRTC Streaming
              </li>

              <li>
                • React & TypeScript
              </li>

              <li>
                • Java Microservices
              </li>

              <li>
                • AI-Assisted Development
              </li>
            </ul>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}