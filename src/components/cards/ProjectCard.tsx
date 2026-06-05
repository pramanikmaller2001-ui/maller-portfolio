import { motion } from "framer-motion";
import type { Project } from "../../types";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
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
      whileHover={{
        y: -6,
      }}
      transition={{
        duration: 0.4,
      }}
      className="
        rounded-3xl
        border
        border-slate-200
        dark:border-slate-800
        bg-white
        dark:bg-slate-900
        p-8
        shadow-sm
      "
    >
      <div className="flex items-center justify-between">
        <span
          className="
            text-sm
            px-3
            py-1
            rounded-full
            bg-blue-100
            text-blue-700
            dark:bg-blue-900/30
            dark:text-blue-300
          "
        >
          {project.category}
        </span>
      </div>

      <h3
        className="
        text-2xl
        font-bold
        mt-6
      "
      >
        {project.title}
      </h3>

      <p
        className="
        mt-4
        text-slate-600
        dark:text-slate-400
        leading-7
      "
      >
        {project.description}
      </p>

      <div
        className="
        flex
        flex-wrap
        gap-2
        mt-6
      "
      >
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="
              px-3
              py-1
              text-sm
              rounded-lg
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
        mt-6
        pt-6
        border-t
        border-slate-200
        dark:border-slate-800
      "
      >
        <p
          className="
          text-sm
          font-medium
          text-primary
        "
        >
          Impact
        </p>

        <p
          className="
          mt-2
          text-slate-600
          dark:text-slate-400
        "
        >
          {project.impact}
        </p>
      </div>
    </motion.div>
  );
}