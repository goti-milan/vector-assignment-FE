import React, { useState, useCallback, useMemo } from "react";
import FormInput from "../components/FormInput";
import BaseNode from "./BaseNode";
import { useStore } from "../store";
import { shallow } from "zustand/shallow";

const selector = (state) => ({
  updateNodeField: state.updateNodeField,
});

const config = {
  type: "math",
  category: "utility",
  label: "Math",
  description: "Perform mathematical operations",
  handles: {
    inputs: [
      {
        id: "a",
        position: "left",
        style: { top: "33%" },
        label: "A",
      },
      {
        id: "b",
        position: "left",
        style: { top: "66%" },
        label: "B",
      },
    ],
    outputs: [
      {
        id: "result",
        position: "right",
        style: { top: "50%" },
      },
    ],
  },
};

const defaultData = {
  operation: "add",
};

const configFields = [
  {
    name: "operation",
    label: "Operation",
    type: "select",
    options: [
      { value: "add", label: "Add (A + B)" },
      { value: "subtract", label: "Subtract (A - B)" },
      { value: "multiply", label: "Multiply (A × B)" },
      { value: "divide", label: "Divide (A ÷ B)" },
      { value: "modulo", label: "Modulo (A % B)" },
      { value: "power", label: "Power (A^B)" },
      { value: "sqrt", label: "Square Root (√A)" },
      { value: "abs", label: "Absolute (|A|)" },
    ],
  },
];

export const MathNode = ({ id, data, ...props }) => {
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
      />
    ));
  }, [state, handleFieldChange]);

  return (
    <BaseNode id={id} data={{ ...data, ...state }} config={config} {...props}>
      {renderFields}
    </BaseNode>
  );
};

export default MathNode;
