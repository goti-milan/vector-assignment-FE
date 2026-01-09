import React, { useState, useCallback, useMemo } from "react";
import FormInput from "../components/FormInput";
import BaseNode from "./BaseNode";
import { useStore } from "../store";
import { shallow } from "zustand/shallow";

const selector = (state) => ({
  updateNodeField: state.updateNodeField,
});

const config = {
  type: "logger",
  category: "utility",
  label: "Logger",
  description: "Debug and log node data",
  handles: {
    inputs: [
      {
        id: "input",
        position: "left",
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
  logLevel: "info",
  prefix: "",
};

const configFields = [
  {
    name: "logLevel",
    label: "Log Level",
    type: "select",
    options: ["debug", "info", "warn", "error"],
  },
  {
    name: "prefix",
    label: "Prefix",
    type: "text",
    placeholder: "Log prefix (optional)",
  },
];

export const LoggerNode = ({ id, data, ...props }) => {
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

  const customBody = (
    <>
      {renderFields}
      <div className="mt-1 p-2 rounded-sm text-[11px] text-gray-500 bg-gray-100">
        <strong>console.log</strong>
        {state.prefix && <span>('[{state.prefix}] ')</span>}
        <span>('data passed through')</span>
      </div>
    </>
  );

  return (
    <BaseNode id={id} data={{ ...data, ...state }} config={config} {...props}>
      {customBody}
    </BaseNode>
  );
};

export default LoggerNode;
