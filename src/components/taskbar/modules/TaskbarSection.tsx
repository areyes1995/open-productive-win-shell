import React from "react";

import type {
    TaskbarAnchor,
    TaskbarSide,
} from "../interfaces/taskbar.types";

/* ──────────────────────────────────────────────────────────────
   Props
────────────────────────────────────────────────────────────── */

interface TaskbarSectionProps {
    side?: TaskbarSide;
    anchor?: TaskbarAnchor;
    children?: React.ReactNode;
    className?: string;
}

/* ──────────────────────────────────────────────────────────────
   Helpers
────────────────────────────────────────────────────────────── */

const isVertical = (side: TaskbarSide) =>
    side === "left" || side === "right";

/* ──────────────────────────────────────────────────────────────
   Component
────────────────────────────────────────────────────────────── */

export const TaskbarSection: React.FC<TaskbarSectionProps> = ({
    side = "left",
    anchor = "start",
    children,
    className = "",
}) => {
    const vertical = isVertical(side);

    const getAlignment = () => {
        if (vertical) {
            switch (anchor) {
                case "start":
                    return "justify-start";
                case "center":
                    return "justify-center";
                case "end":
                    return "justify-end";
            }
        }

        switch (anchor) {
            case "start":
                return "items-start";
            case "center":
                return "items-center";
            case "end":
                return "items-end";
        }
    };

    return (
        <div
            className={`
        flex
        ${vertical ? "flex-col h-full" : "flex-row w-full"}
        items-center
        gap-2
        flex-1
        ${getAlignment()}
        ${className}
      `}
        >
            {children}
        </div>
    );
};

export default TaskbarSection;
