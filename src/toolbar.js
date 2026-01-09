// toolbar.js

import {
  MdOutlineAccessTime,
  MdOutlineInput,
  MdOutlineOutput,
  MdOutlineTextSnippet,
} from "react-icons/md";
import { DraggableNode } from "./draggableNode";
import { TbBoxModel2 } from "react-icons/tb";
import { RiBloggerLine } from "react-icons/ri";
import { VscDebugBreakpointConditionalUnverified } from "react-icons/vsc";
import { PiMathOperationsFill } from "react-icons/pi";
import { SiMapillary } from "react-icons/si";

const TOOLBAR_NODES = [
  { type: "customInput", label: "Input", icon: <MdOutlineInput /> },
  { type: "llm", label: "LLM", icon: <TbBoxModel2 /> },
  { type: "customOutput", label: "Output", icon: <MdOutlineOutput /> },
  { type: "text", label: "Text", icon: <MdOutlineTextSnippet /> },
  { type: "delay", label: "Delay", icon: <MdOutlineAccessTime /> },
  { type: "logger", label: "Logger", icon: <RiBloggerLine /> },
  {
    type: "condition",
    label: "Condition",
    icon: <VscDebugBreakpointConditionalUnverified />,
  },
  { type: "api", label: "API", icon: <SiMapillary /> },
  { type: "math", label: "Math", icon: <PiMathOperationsFill /> },
];

export const PipelineToolbar = () => {
  return (
    <div className="py-2 px-2 border-b bg-slate-50 shadow-md">
      <div className="flex flex-wrap gap-2.5">
        {TOOLBAR_NODES.map(({ type, label, icon }) => (
          <DraggableNode key={type} type={type} label={label} icon={icon} />
        ))}
      </div>
    </div>
  );
};
