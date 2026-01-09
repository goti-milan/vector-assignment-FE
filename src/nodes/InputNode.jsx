import React, { useState, useCallback, useMemo } from "react";
import BaseNode from "./BaseNode";
import FormInput from "../components/FormInput";

const config = {
  type: "customInput",
  category: "io",
  label: "Input",
  description: "Input node for data sources",
  handles: {
    inputs: [],
    outputs: [
      {
        id: "value",
        position: "right",
        style: { top: "50%" },
      },
    ],
  },
};

const defaultData = {
  inputName: "",
  inputType: "Text",
};

const configFields = [
  {
    name: "inputName",
    label: "Name",
    type: "text",
    placeholder: "Enter name",
  },
  {
    name: "inputType",
    label: "Type",
    type: "select",
    options: ["Text", "File", "Number", "JSON"],
  },
];

export const InputNode = () => {
  const [state, setState] = useState({
    ...defaultData,
  });

  const handleFieldChange = useCallback(
    (field) => (event) => {
      const value = event.target?.value ?? event;
      setState((prev) => {
        const newState = { ...prev, [field]: value };
        return newState;
      });
    },
    []
  );

  const renderFields = useMemo(() => {
    return configFields.map((field) => (
      <FormInput
        key={field.name}
        label={field.label}
        type={field.type}
        value={state[field.name]}
        onChange={handleFieldChange(field.name)}
        options={field.options}
        placeholder={field.placeholder}
      />
    ));
  }, [state, handleFieldChange]);

  return (
    <BaseNode config={config}>
      <label>dassa</label>
      <input
        className="p-2 border"
        value={state?.inputName}
        onMouseDown={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        onKeyUp={(e) => e.stopPropagation()}
        onChange={(e) =>
          setState((prev) => ({
            ...prev,
            inputName: e.target.value,
          }))
        }
      />
      {renderFields}
    </BaseNode>
  );
};

export default InputNode;
