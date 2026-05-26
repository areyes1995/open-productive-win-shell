import React from "react";
import { motion, type Variants } from "framer-motion";
import type { LucideIcon } from "lucide-react";

/* ──────────────────────────────────────────────────────────────
   Props
────────────────────────────────────────────────────────────── */

interface TaskbarItemProps {
    icon: LucideIcon;
    label?: string;
    danger?: boolean;
    active?: boolean;
    onClick?: () => void;
}

/* ──────────────────────────────────────────────────────────────
   Easing
────────────────────────────────────────────────────────────── */

const expoOut: [number, number, number, number] = [
    0.16,
    1,
    0.3,
    1,
];

/* ──────────────────────────────────────────────────────────────
   Variants
────────────────────────────────────────────────────────────── */

const itemVariants: Variants = {
    hidden: {
        opacity: 0,
        scale: 0.92,
        y: 6,
    },

    visible: {
        opacity: 1,
        scale: 1,
        y: 0,

        transition: {
            duration: 0.08,
            ease: expoOut,
        },
    },
};

/* ──────────────────────────────────────────────────────────────
   Component
────────────────────────────────────────────────────────────── */

export const TaskbarItem: React.FC<
    TaskbarItemProps
> = ({
    icon: Icon,
    label,
    danger = false,
    active = false,
    onClick,
}) => {
        return (
            <motion.button
                variants={itemVariants}
                onClick={onClick}

                whileHover={{
                    scale: 1.3,

                    transition: {
                        duration: 0.06,
                        ease: expoOut,
                    },
                }}

                whileTap={{
                    scale: 1.3,

                    transition: {
                        duration: 0.02,
                    },
                }}

                className={`
                        group
                        relative
                        flex
                        items-center
                        justify-center
                        w-12
                        h-12
                        rounded-2xl
                        border
                        backdrop-blur-xl
                        transition-colors
                        duration-75

                        ${danger
                        ? `
                            border-red-500/20
                            bg-red-500/10
                            hover:bg-red-500/20
                            `
                        : active
                            ? `
                            border-white/10
                            bg-white/[0.08]
                            `
                            : `
                            border-white/[0.04]
                            bg-white/[0.03]
                            hover:bg-white/[0.06]
                            `
                    }
                    `}
            >
                {/* Active glow */}
                {active && (
                    <div
                        className="
            absolute
            inset-0
            rounded-2xl
            bg-white/[0.03]
            pointer-events-none
          "
                    />
                )}

                {/* Icon */}
                <Icon
                    size={18}
                    className={
                        danger
                            ? "text-red-400"
                            : "text-[#d6c7ff]"
                    }
                />

                {/* Tooltip */}
                {label && (
                    <div
                        className="
                            absolute
                            left-[calc(100%+12px)]
                            top-1/2
                            -translate-y-1/2
                            
                            px-2
                            py-1
                            
                            rounded-lg
                            
                            text-xs
                            whitespace-nowrap
                            
                            opacity-0
                            translate-x-1
                            
                            pointer-events-none
                            
                            transition-all
                            duration-100
                            
                            group-hover:opacity-100
                            group-hover:translate-x-0
                            
                            bg-black/80
                            text-white
                            
                            border
                            border-white/10
                            
                            backdrop-blur-xl
                            
                            z-[999]
                        "
                    >
                        {label}
                    </div>
                )}
            </motion.button>
        );
    };

export default TaskbarItem;