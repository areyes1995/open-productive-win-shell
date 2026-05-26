import React from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface TaskbarButtonProps {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
  variant?: "default" | "danger";
  isActive?: boolean;
}

export const TaskbarButton: React.FC<TaskbarButtonProps> = ({
  icon: Icon,
  label,
  onClick,
  variant = "default",
  isActive = false,
}) => {
  const isDanger = variant === "danger";

  let colorClasses: string;
  if (isActive) {
    colorClasses = "bg-[#89b4fa]/15 border-[#89b4fa]/30 text-[#89b4fa]";
  } else if (isDanger) {
    colorClasses =
      "bg-transparent border-transparent text-[#585b70] hover:bg-[#f38ba8]/10 hover:border-[#f38ba8]/20 hover:text-[#f38ba8]";
  } else {
    colorClasses =
      "bg-transparent border-transparent text-[#585b70] hover:bg-white/[0.06] hover:border-white/[0.08] hover:text-[#cdd6f4]";
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.88 }}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
      className={`group relative flex items-center justify-center w-11 h-11 rounded-2xl cursor-pointer outline-none border transition-colors duration-200 ${colorClasses}`}
    >
      <Icon size={18} strokeWidth={1.75} />

      {/* Floating tooltip label */}
      <span className="absolute left-[calc(100%+14px)] z-50 px-2.5 py-1.5 rounded-lg bg-[#1e1e2e]/95 border border-white/[0.08] text-[#cdd6f4] text-xs font-medium tracking-wide whitespace-nowrap shadow-2xl backdrop-blur-xl pointer-events-none opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 ease-out">
        {label}
      </span>
    </motion.button>
  );
};
