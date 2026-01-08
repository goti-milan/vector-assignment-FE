// draggableNode.js

export const DraggableNode = ({ type, label }) => {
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
      className={`${type} min-w-20 h-15 flex flex-col items-center justify-center rounded-lg border border-gray-200 bg-white shadow-sm transition-all duration-200 ease-in-out hover:shadow-lg hover:bg-primary hover:text-white cursor-grab py-2 px-4`}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      draggable
    >
      {label}
    </div>
  );
};
