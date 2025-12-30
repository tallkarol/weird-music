import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export function QuestionCard({ label, selected, onClick, className }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "rounded-lg border-2 px-4 py-3 text-left text-sm font-medium transition-all",
        "hover:shadow-sm",
        selected
          ? "border-deep-wax-purple bg-soft-lavender/30 text-graphite-ink"
          : "border-gray-200 bg-pulp-ivory text-gray-700 hover:border-soft-lavender",
        className
      )}
    >
      {label}
    </motion.button>
  )
}

