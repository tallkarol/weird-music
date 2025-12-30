import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export function ContactTypeCard({ title, description, selected, onClick, className }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative rounded-xl border-2 p-6 text-left transition-all",
        "hover:shadow-md",
        selected
          ? "border-deep-wax-purple bg-soft-lavender/30 shadow-sm"
          : "border-gray-200 bg-pulp-ivory hover:border-soft-lavender",
        className
      )}
    >
      {selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-deep-wax-purple"
        >
          <svg
            className="h-4 w-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </motion.div>
      )}
      <div className="pr-8">
        <h3
          className={cn(
            "mb-1 font-semibold font-display",
            selected ? "text-graphite-ink" : "text-gray-700"
          )}
        >
          {title}
        </h3>
        {description && (
          <p className="text-sm text-gray-600 font-body">{description}</p>
        )}
      </div>
    </motion.button>
  )
}

