import React from "react";
import * as Taskbar from "./components/taskbar/index";

function App() {
  return (
    <div className="w-full h-full bg-[#11111b] relative overflow-hidden">
      <Taskbar.TaskbarMain />
    </div>
  );
}

export default App;
