import React from "react";

import Taskbar from "./Taskbar";
import TaskbarSection from "./TaskbarSection";
import TaskbarItem from "./TaskbarItem";

import {
  LayoutGrid,
  FolderOpen,
  Globe,
  Settings,
  Power,

  Wifi,
  Bluetooth,
  Battery,
  Volume2,
  Mic,
  Clock3,
  Calendar,
} from "lucide-react";

export const TaskbarMain = () => {
  return (
    <Taskbar side="left" expanded>

      {/* ───────── TOP (Apps) ───────── */}
      <TaskbarSection side="left" anchor="start">
        <TaskbarItem icon={LayoutGrid} label="Launcher" />
        <TaskbarItem icon={FolderOpen} label="Files" />
        <TaskbarItem icon={Globe} label="Browser" />
      </TaskbarSection>

      {/* ───────── CENTER (Active app text) ───────── */}
      <TaskbarSection side="left" anchor="center">
        <div className="rotate-90 text-[#cbbcff] text-xs tracking-[0.35em] opacity-80 whitespace-nowrap">
          Live · Mozilla Firefox
        </div>
      </TaskbarSection>

      {/* ───────── SYSTEM TOP (Network / Audio) ───────── */}
      <TaskbarSection side="left" anchor="center">
        <TaskbarItem icon={Wifi} label="WiFi" />
        <TaskbarItem icon={Bluetooth} label="Bluetooth" />
        <TaskbarItem icon={Volume2} label="Sound" />
        <TaskbarItem icon={Mic} label="Mic" />
      </TaskbarSection>

      {/* ───────── CLOCK SECTION (FIXED HORIZONTAL) ───────── */}
      <TaskbarSection side="left" anchor="center">

        <div className="flex flex-col items-center gap-1">

          {/* fecha icon + hora */}
          <div className="flex flex-col items-center text-[#b9a7ff]">

            {/* DATE ICON */}
            <Calendar size={16} className="mt-2" />

            {/* TIME (NO ROTATION) */}
            <div className="text-xs tracking-[0.2em] mt-1">
              09
            </div>
            <div className="text-xs tracking-[0.2em] mt-1">
              55
            </div>

          </div>

          {/* secondary clock icon */}
          <Clock3 size={16} className="text-[#b9a7ff]" />
        </div>

      </TaskbarSection>

      {/* ───────── BOTTOM (Power / Settings) ───────── */}
      <TaskbarSection side="left" anchor="end">
        <TaskbarItem icon={Battery} label="Battery" />
        <TaskbarItem icon={Settings} label="Settings" />
        <TaskbarItem icon={Power} label="Power" danger />
      </TaskbarSection>

    </Taskbar>
  );
};

export default TaskbarMain;
