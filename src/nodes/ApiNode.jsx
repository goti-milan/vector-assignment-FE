import React, { useState, useCallback, useMemo } from "react";
import FormInput from "../components/FormInput";
import BaseNode from "./BaseNode";
import { useStore } from "../store";
import { shallow } from "zustand/shallow";

const selector = (state) => ({
  updateNodeField: state.updateNodeField,
});

const config = {
  type: "api",
  category: "utility",
  label: "API Request",
  description: "Make HTTP requests to external APIs",
  handles: {
    inputs: [
      {
        id: "trigger",
        position: "left",
        style: { top: "50%" },
      },
    ],
    outputs: [
      {
        id: "response",
        position: "right",
        style: { top: "50%" },
      },
      {
        id: "error",
        position: "bottom",
        className: "output-handle top-1/2",
      },
    ],
  },
};

const defaultData = {
  url: "",
  method: "GET",
  headers: "{}",
  body: "",
  timeout: 30000,
};

const configFields = [
  {
    name: "url",
    label: "URL",
    type: "text",
    placeholder: "https://api.example.com",
  },
  {
    name: "method",
    label: "Method",
    type: "select",
    options: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  },
  {
    name: "headers",
    label: "Headers (JSON)",
    type: "textarea",
    placeholder: '{"Content-Type": "application/json"}',
  },
  {
    name: "body",
    label: "Body",
    type: "textarea",
    placeholder: "Request body (optional)",
  },
  {
    name: "timeout",
    label: "Timeout (ms)",
    type: "number",
    min: 1000,
    max: 60000,
  },
];

export const ApiNode = ({ id, data, ...props }) => {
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
      />
    ));
  }, [state, handleFieldChange]);

  return (
    <BaseNode id={id} data={{ ...data, ...state }} config={config} {...props}>
      {renderFields}
    </BaseNode>
  );
};

export default ApiNode;
