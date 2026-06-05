import { motion } from "framer-motion";

import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";

import { experiences } from "../data/portfolioData";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24"
    >
      <Container>
        <SectionHeading
          title="Professional Experience"
          subtitle="Building production-grade software for real-world enterprise applications."
        />

        <div className="space-y-8">
          {experiences.map((experience) => (
            <motion.div
              key={experience.company}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="
                rounded-3xl
                border
                border-slate-200
                dark:border-slate-800
                p-8
                bg-white
                dark:bg-slate-900
              "
            >
              <div
                className="
                flex
                flex-col
                lg:flex-row
                lg:items-center
                lg:justify-between
                gap-4
              "
              >
                <div>
                  <h3
                    className="
                    text-2xl
                    font-bold
                  "
                  >
                    {experience.title}
                  </h3>

                  <p
                    className="
                    mt-2
                    text-primary
                    font-medium
                  "
                  >
                    {experience.company}
                  </p>
                </div>

                <div
                  className="
                  px-4
                  py-2
                  rounded-full
                  bg-slate-100
                  dark:bg-slate-800
                  text-sm
                "
                >
                  {experience.period}
                </div>
              </div>

              <ul
                className="
                mt-8
                space-y-4
                text-slate-600
                dark:text-slate-400
              "
              >
                {experience.highlights.map(
                  (highlight) => (
                    <li key={highlight}>
                      • {highlight}
                    </li>
                  )
                )}
              </ul>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}