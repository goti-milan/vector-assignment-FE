import React, { useState, useCallback, useMemo } from "react";
import FormInput from "../components/FormInput";
import BaseNode from "./BaseNode";
import { useStore } from "../store";
import { shallow } from "zustand/shallow";

const selector = (state) => ({
  updateNodeField: state.updateNodeField,
});

const config = {
  type: "customOutput",
  category: "io",
  label: "Output",
  description: "Output node for data sinks",
  handles: {
    inputs: [
      {
        id: "value",
        position: "left",
        style: { top: "50%" },
      },
    ],
    outputs: [],
  },
};

const defaultData = {
  outputName: "",
  outputType: "Text",
};

const configFields = [
  {
    name: "outputName",
    label: "Name",
    type: "text",
    placeholder: "Enter name",
  },
  {
    name: "outputType",
    label: "Type",
    type: "select",
    options: ["Text", "File", "Number", "JSON"],
  },
];

export const OutputNode = ({ id, data, ...props }) => {
  const { updateNodeField } = useStore(selector, shallow);

  const [state, setState] = useState({
    ...defaultData,
    ...data,
  });

  const handleChange = useCallback(
    (field) => (event) => {
      const value = event.target?.value ?? event;
      setState((prev) => {
        const newState = { ...prev, [field]: value };

        if (props.onUpdate) {
          props.onUpdate(newState);
        }

        return newState;
      });
    },
    [props]
  );

  const handleFieldChange = useCallback(
    (field) => (event) => {
      const value = event.target?.value ?? event;
      setState((prev) => {
        const newState = { ...prev, [field]: value };
        updateNodeField(id, field, value);
        return newState;
      });
    },
    [id, updateNodeField]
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
    <BaseNode id={id} data={{ ...data, ...state }} config={config} {...props}>
      {renderFields}
    </BaseNode>
  );
};

export default OutputNode;
