import type { Variants } from "framer-motion";

/* ──────────────────────────────────────────────────────────────
   Easing
────────────────────────────────────────────────────────────── */

export const expoOut: [
    number,
    number,
    number,
    number,
] = [
        0.16,
        1,
        0.3,
        1,
    ];

/* ──────────────────────────────────────────────────────────────
   Container Variants
────────────────────────────────────────────────────────────── */

export const containerVariants: Variants = {
    hidden: {
        opacity: 0,
        scale: 0.96,
    },

    visible: {
        opacity: 1,
        scale: 1,

        transition: {
            duration: 0.55,
            ease: expoOut,

            staggerChildren: 0.065,
            delayChildren: 0.08,
        },
    },
};

/* ──────────────────────────────────────────────────────────────
   Item Variants
────────────────────────────────────────────────────────────── */

export const itemVariants: Variants = {
    hidden: {
        opacity: 0,
        scale: 5,
        y: 6,
    },

    visible: {
        opacity: 1,
        scale: 5,
        y: 0,

        transition: {
            duration: 0.4,
            ease: expoOut,
        },
    },
};

/* ──────────────────────────────────────────────────────────────
   Optional Hover Animation
────────────────────────────────────────────────────────────── */

export const hoverAnimation = {
    scale: 5,
};

export const tapAnimation = {
    scale: 0.96,
};