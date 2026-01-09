// draggableNode.js

import { useState } from "react";

export const DraggableNode = ({ type, label, icon }) => {
  const [hover, sethover] = useState(false);
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className={`
    ${type}
    min-w-[120px] h-[80px] text-2xl
    flex flex-col items-center justify-center px-5
    
    bg-white border border-zinc-400
    rounded-xl cursor-grab active:cursor-grabbing
    transition-all duration-300 ease-out
    antialiased
    
    text-zinc-500
    hover:text-primary
    hover:border-primary
    
    hover:shadow-primary/35 hover:shadow-md
    hover:-translate-y-0.5
  `}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      draggable
      onMouseEnter={() => sethover(true)}
      onMouseLeave={() => sethover(false)}
    >
      {icon}
      <span className={`text-lg font-medium ${hover ? "text-primary" : ""} text-zinc-600 tracking-tight select-none`}>
        {label}
      </span>
    </div>
  );
};
