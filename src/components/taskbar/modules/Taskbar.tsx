import React from "react";
import { motion, type Variants } from "framer-motion";

import type { TaskbarSide } from "../interfaces/taskbar.types";

/* ──────────────────────────────────────────────────────────────
   Props
────────────────────────────────────────────────────────────── */

interface TaskbarProps {
  side?: TaskbarSide;
  expanded?: boolean;
  children?: React.ReactNode;
}

/* ──────────────────────────────────────────────────────────────
   Variants
────────────────────────────────────────────────────────────── */

const containerVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },

  visible: {
    opacity: 1,
    scale: 1,

    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.065,
      delayChildren: 0.08,
    },
  },
};

/* ──────────────────────────────────────────────────────────────
   Helpers
────────────────────────────────────────────────────────────── */

const isVertical = (side: TaskbarSide) =>
  side === "left" || side === "right";

const getWrapperPosition = (
  side: TaskbarSide,
  expanded: boolean
) => {
  switch (side) {
    case "left":
      return expanded
        ? "fixed inset-y-0 left-0 flex items-stretch justify-start"
        : "fixed inset-y-0 left-0 flex items-center justify-start";

    case "right":
      return expanded
        ? "fixed inset-y-0 right-0 flex items-stretch justify-end"
        : "fixed inset-y-0 right-0 flex items-center justify-end";

    case "top":
      return expanded
        ? "fixed inset-x-0 top-0 flex items-start justify-stretch"
        : "fixed inset-x-0 top-0 flex items-start justify-center";

    case "bottom":
      return expanded
        ? "fixed inset-x-0 bottom-0 flex items-end justify-stretch"
        : "fixed inset-x-0 bottom-0 flex items-end justify-center";
  }
};

const getTaskbarLayout = (
  side: TaskbarSide,
  expanded: boolean
) => {
  const vertical = isVertical(side);

  return [
    "relative",
    "pointer-events-auto",
    "select-none",
    "overflow-visible",

    expanded ? "rounded-none" : "rounded-[28px]",

    vertical ? "flex flex-col" : "flex flex-row",

    expanded
      ? vertical
        ? "h-screen w-[72px]"
        : "w-screen h-[58px]"
      : vertical
        ? "px-2 py-3"
        : "px-3 py-2",

    !expanded && side === "left" ? "ml-4" : "",
    !expanded && side === "right" ? "mr-4" : "",
    !expanded && side === "top" ? "mt-4" : "",
    !expanded && side === "bottom" ? "mb-4" : "",
  ].join(" ");
};

/* ──────────────────────────────────────────────────────────────
   Component
────────────────────────────────────────────────────────────── */

export const Taskbar: React.FC<TaskbarProps> = ({
  side = "left",
  expanded = true,
  children,
}) => {
  const vertical = isVertical(side);

  return (
    <div
      className={`${getWrapperPosition(
        side,
        expanded
      )} pointer-events-none z-50`}
    >
      <motion.nav
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        aria-label="Shell taskbar"
        className={getTaskbarLayout(side, expanded)}
        style={{
          /* 🔥 DARK HYPRLAND STYLE */
          background: `
            linear-gradient(
              180deg,
              rgba(8, 8, 12, 0.98),
              rgba(5, 5, 8, 0.94)
            )
          `,

          backdropFilter: "blur(38px) saturate(200%)",
          WebkitBackdropFilter: "blur(38px) saturate(200%)",

          /* 🧱 sidebar border like Linux DE */
          borderRight:
            side === "left"
              ? "1px solid rgba(255,255,255,0.04)"
              : undefined,

          borderLeft:
            side === "right"
              ? "1px solid rgba(255,255,255,0.04)"
              : undefined,

          borderTop:
            side === "top"
              ? "1px solid rgba(255,255,255,0.04)"
              : undefined,

          borderBottom:
            side === "bottom"
              ? "1px solid rgba(255,255,255,0.04)"
              : undefined,

          /* 🌫️ depth shadow */
          boxShadow: `
            inset 0 1px 0 rgba(255,255,255,0.03),
            inset 0 0 0 1px rgba(255,255,255,0.02),
            0 25px 70px rgba(0,0,0,0.75)
          `,
        }}
      >
        {/* edge highlight */}
        <div
          className={`absolute pointer-events-none ${vertical
            ? "top-0 left-0 right-0 h-px"
            : "left-0 top-0 bottom-0 w-px"
            }`}
          style={{
            background: vertical
              ? "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)"
              : "linear-gradient(180deg, transparent, rgba(255,255,255,0.08), transparent)",
          }}
        />

        {children}
      </motion.nav>
    </div>
  );
};

export default Taskbar;