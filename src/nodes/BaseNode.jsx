import React, { useCallback, useState } from "react";
import { Handle, Position } from "reactflow";
import clsx from "clsx";

const positionMap = {
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
  bottom: Position.Bottom,
};

const styles = {
  container:
    "relative min-w-[240px] rounded-2xl bg-white border border-primary-300 " +
    "transition-all duration-300 relative overflow-hidden " +
    "shadow-[0_6px_14px_rgba(0,0,0,0.08),0_2px_6px_rgba(0,0,0,0.06)] " +
    "hover:-translate-y-[2px] hover:shadow-[0_12px_28px_rgba(59,130,246,0.25)]",

  selected:
    "ring-2 ring-primary-500 shadow-[0_0_0_4px_rgba(59,130,246,0.25),0_14px_30px_rgba(59,130,246,0.35)]",

  header:
    "px-4 py-3 bg-gradient-to-b from-primary-50 to-white " +
    "border-b border-primary-200 flex items-center justify-between",

  title: "text-sm font-semibold text-primary-900",
  subtitle: "text-xs text-primary-600 mt-0.5",

  body: "p-4 bg-white flex flex-col gap-3 text-sm",

  errorBadge:
    "absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-600 text-white " +
    "text-xs font-bold flex items-center justify-center shadow-md z-10",
};

export const BaseNode = ({
  data,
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
  (handle, index) => {
    const isHorizontal =
      handle.position === "left" || handle.position === "right";

    return (
      <Handle
        key={handle.id || index}
        id={handle.id}
        type={handle.type}
        position={positionMap[handle.position]}
        isConnectable
        className=" absolute "
        style={{
          width: 12,
          height: 12,
          position: "absolute",
          zIndex: 50,
          [handle.position]: -6,

          ...(isHorizontal
            ? { top: "50%", transform: "translateY(-50%)" }
            : { left: "50%", transform: "translateX(-50%)" }),
        }}
      />
    );
  },
  []
);


  return (
    <div
      className={clsx(
        styles.container,
        (isSelected || hovered) && styles.selected,
        className
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {data?.errors?.length > 0 && <div className={styles.errorBadge}>!</div>}

      {handles.inputs.map(renderHandle)}

      {/* Header */}
      <div className={styles.header}>
        <div>
          <div className={styles.title}>{label}</div>
          {description && <div className={styles.subtitle}>{description}</div>}
        </div>
      </div>

      {/* Body */}
      <div className={styles.body}>{children}</div>

      {handles.outputs.map(renderHandle)}
    </div>
  );
};

export default BaseNode;
