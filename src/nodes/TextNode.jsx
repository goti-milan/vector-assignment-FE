import React, { useState, useCallback, useMemo } from "react";
import FormInput from "../components/FormInput";
import BaseNode from "./BaseNode";
import { useStore } from "../store";
import { shallow } from "zustand/shallow";

const selector = (state) => ({
  updateNodeField: state.updateNodeField,
});

const config = {
  type: "text",
  category: "utility",
  label: "Text",
  description: "Text template node with variable interpolation",
  handles: {
    inputs: [
      {
        id: "input",
        position: "right",
        style: { top: "50%" },
      },
    ],
    outputs: [
      {
        id: "output",
        position: "right",
        style: { top: "50%" },
      },
    ],
  },
};

const defaultData = {
  text: "{{input}}",
};

const configFields = [
  {
    name: "text",
    label: "Template",
    type: "textarea",
    placeholder: "Use {{variable}} for interpolation",
  },
];

export const TextNode = ({ id, data, ...props }) => {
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

export default TextNode;
