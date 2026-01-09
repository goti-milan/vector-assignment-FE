import React, { useState, useCallback, useMemo } from "react";
import FormInput from "../components/FormInput";
import BaseNode from "./BaseNode";
import { useStore } from "../store";
import { shallow } from "zustand/shallow";

const selector = (state) => ({
  updateNodeField: state.updateNodeField,
});

const config = {
  type: "delay",
  category: "logic",
  label: "Delay",
  description: "Pause execution for specified duration",
  handles: {
    inputs: [
      {
        id: "in",
        position: "left",
        style: { top: "50%" },
      },
    ],
    outputs: [
      {
        id: "out",
        position: "right",
        style: { top: "50%" },
      },
    ],
  },
};

const defaultData = {
  delayTime: 1000,
  unit: "ms",
};

const configFields = [
  {
    name: "delayTime",
    label: "Duration",
    type: "number",
    min: 0,
    placeholder: "Enter delay",
  },
  {
    name: "unit",
    label: "Unit",
    type: "select",
    options: ["ms", "s", "min"],
  },
];

export const DelayNode = ({ id, data, ...props }) => {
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

export default DelayNode;
