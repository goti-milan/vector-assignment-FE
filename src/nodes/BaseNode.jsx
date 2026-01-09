import React, { useCallback, useState } from "react";
import { Handle, Position } from "reactflow";
import clsx from "clsx";
import { MdOutlineCancel } from "react-icons/md";

const positionMap = {
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
  bottom: Position.Bottom,
};

export const BaseNode = ({
  config,
  isSelected = false,
  children,
  className,
}) => {
  const [hovered, setHovered] = useState(false);

  const {
    label = "",
    description = "",
    handles = { inputs: [], outputs: [] },
  } = config || {};

  const renderHandle = useCallback(
    (type) => (handle, index) => {
      return (
        <Handle
          key={handle.id || index}
          id={handle.id}
          type={type}
          position={positionMap[handle.position]}
          isConnectable
          className="!bg-white !border-1 !border-primary"
          style={{
            ...handle?.style,
            width: 14,
            height: 14,
            cursor: "pointer",
            position: "absolute",
            zIndex: 50,
            ...(handle.position === "left" && { left: -7 }),
            ...(handle.position === "right" && { right: -7 }),
            ...(handle.position === "top" && { top: -7 }),
            ...(handle.position === "bottom" && { bottom: -7 }),
          }}
        />
      );
    },
    []
  );

  return (
    <div
      className={clsx(
        "relative min-w-[260px] rounded-2xl bg-white/95 backdrop-blur-md",
        "border border-slate-300/80",
        "shadow-[0_6px_20px_-8px_rgba(0,0,0,0.15)]",
        "before:absolute before:inset-0 before:rounded-2xl before:content-['']",
        "before:shadow-[0_0_0_1px_rgba(var(--primary-rgb),0.04)]",
        "transition-all duration-300 ease-out",

        isSelected || hovered
          ? [
              "border-primary/60",
              "shadow-[0_10px_28px_-10px_rgba(var(--primary-rgb),0.35)]",
              "before:shadow-[0_0_0_1px_rgba(var(--primary-rgb),0.12)]",
            ]
          : "hover:border-slate-400"
      )}
    >
      {handles.inputs.map(renderHandle("target"))}

      <div className="flex flex-col p-4 bg-slate-50 rounded-t-2xl border border-b">
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-bold text-slate-500 uppercase leading-tight tracking-[0.08em]">
            {label}
          </span>
          <button
            className="nodrag"
            onMouseDown={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
          >
            <MdOutlineCancel className="text-red-500" />
          </button>
        </div>

        {description && (
          <p className="text-[12px] text-[#8C8C8C] font-medium leading-relaxed ">
            {description}
          </p>
        )}
      </div>

      <div
        className="px-4 pt-2 pb-2 nodrag"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="text-[14px] text-slate-600 leading-tight antialiased font-medium">
          {children}
        </div>
      </div>
      {handles.outputs.map(renderHandle("source"))}
    </div>
  );
};

export default BaseNode;
