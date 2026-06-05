import { motion } from "framer-motion";

import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className="py-24"
    >
      <Container>
        <SectionHeading
          title="Engineering in the AI Era"
          subtitle="Adapting, learning and leveraging modern tools to create greater impact."
        />

        <motion.div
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
          <p
            className="
            text-lg
            leading-8
            text-slate-600
            dark:text-slate-300
          "
          >
            Software engineering is evolving rapidly with the rise of AI.
            Rather than viewing AI as a replacement, I see it as a force
            multiplier that enables engineers to move faster, learn more
            effectively, and focus on solving higher-value problems.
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
            I actively explore AI-assisted development workflows,
            rapid prototyping techniques, and human-AI collaboration
            practices. This portfolio itself is an example of using
            modern AI tools responsibly to accelerate development while
            maintaining engineering judgment and ownership.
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
            My goal is simple: continuously adapt to emerging
            technologies and combine them with strong engineering
            fundamentals to build better products and deliver
            greater impact.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}