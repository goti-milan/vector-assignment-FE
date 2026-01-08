// toolbar.js

import { DraggableNode } from "./draggableNode";

const TOOLBAR_NODES = [
  { type: "customInput", label: "Input" },
  { type: "llm", label: "LLM" },
  { type: "customOutput", label: "Output" },
  { type: "text", label: "Text" },
  { type: "delay", label: "Delay" },
  { type: "logger", label: "Logger" },
  { type: "condition", label: "Condition" },
  { type: "api", label: "API" },
  { type: "math", label: "Math" },
];

export const PipelineToolbar = () => {
  return (
    <div className="p-2.5">
      <div className="mt-5 flex flex-wrap gap-2.5">
        {TOOLBAR_NODES.map(({ type, label }) => (
          <DraggableNode key={type} type={type} label={label} />
        ))}
      </div>
    </div>
  );
};
