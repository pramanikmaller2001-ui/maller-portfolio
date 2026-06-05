import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle: string;
}

export default function SectionHeading({
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
      }}
      className="mb-12"
    >
      <h2
        className="
        text-4xl
        font-bold
      "
      >
        {title}
      </h2>

      <p
        className="
        mt-3
        text-slate-600
        dark:text-slate-400
        max-w-2xl
      "
      >
        {subtitle}
      </p>
    </motion.div>
  );
}