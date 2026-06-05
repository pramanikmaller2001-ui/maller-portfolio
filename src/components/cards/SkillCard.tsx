import { motion } from "framer-motion";
import type { SkillCategory } from "../../types";

interface SkillCardProps {
  category: SkillCategory;
}

export default function SkillCard({
  category,
}: SkillCardProps) {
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
        y: -5,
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
        p-6
      "
    >
      <h3
        className="
        text-xl
        font-bold
        mb-4
      "
      >
        {category.title}
      </h3>

      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="
              px-3
              py-2
              rounded-lg
              text-sm
              bg-slate-100
              dark:bg-slate-800
            "
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}