import { motion } from "framer-motion";

interface MetricCardProps {
  value: string;
  label: string;
}

export default function MetricCard({
  value,
  label,
}: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="
        rounded-2xl
        border
        border-slate-200
        dark:border-slate-800
        bg-white
        dark:bg-slate-900
        p-6
        text-center
        shadow-sm
      "
    >
      <h3
        className="
          text-4xl
          font-bold
          text-primary
        "
      >
        {value}
      </h3>

      <p
        className="
          mt-2
          text-slate-600
          dark:text-slate-400
        "
      >
        {label}
      </p>
    </motion.div>
  );
}