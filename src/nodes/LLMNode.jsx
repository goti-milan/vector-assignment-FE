import React, { useState, useCallback, useMemo } from "react";
import FormInput from "../components/FormInput";
import BaseNode from "./BaseNode";
import { useStore } from "../store";
import { shallow } from "zustand/shallow";

const selector = (state) => ({
  updateNodeField: state.updateNodeField,
});

const config = {
  type: "llm",
  category: "ai",
  label: "LLM",
  description: "Large Language Model processing",
  handles: {
    inputs: [
      {
        id: "system",
        position: "left",
        style: { top: "33%" },
      },
      {
        id: "prompt",
        position: "left",
        style: { top: "66%" },
      },
    ],
    outputs: [
      {
        id: "response",
        position: "right",
        style: { top: "50%" },
      },
    ],
  },
};

const defaultData = {
  model: "gpt-3.5-turbo",
  temperature: 0.7,
  systemPrompt: "",
  userPrompt: "",
};

const configFields = [
  {
    name: "model",
    label: "Model",
    type: "select",
    options: [
      "gpt-3.5-turbo",
      "gpt-4",
      "gpt-4-turbo",
      "claude-3-opus",
      "claude-3-sonnet",
    ],
  },
  {
    name: "temperature",
    label: "Temperature",
    type: "number",
    min: 0,
    max: 2,
    step: 0.1,
    placeholder: "0.7",
  },
  {
    name: "systemPrompt",
    label: "System Prompt",
    type: "textarea",
    placeholder: "You are a helpful assistant...",
  },
  {
    name: "userPrompt",
    label: "User Prompt",
    type: "textarea",
    placeholder: "Enter your prompt here...",
  },
];

export const LLMNode = ({ id, data, ...props }) => {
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
        min={field.min}
        max={field.max}
        step={field.step}
      />
    ));
  }, [state, handleFieldChange]);

  return (
    <BaseNode id={id} data={{ ...data, ...state }} config={config} {...props}>
      {renderFields}
    </BaseNode>
  );
};

export default LLMNode;
