import React, { useState, useCallback, useMemo } from "react";
import FormInput from "../components/FormInput";
import BaseNode from "./BaseNode";
import { useStore } from "../store";
import { shallow } from "zustand/shallow";

const selector = (state) => ({
  updateNodeField: state.updateNodeField,
});

const config = {
  type: "condition",
  category: "logic",
  label: "Condition",
  description: "Branch logic based on conditions",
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
        id: "true",
        position: "right",
        style: { top: "50%" },
        label: "True",
      },
      {
        id: "false",
        position: "bottom",
        style: { top: "50%" },
        label: "False",
      },
    ],
  },
};

const defaultData = {
  operator: "equals",
  value: "",
};

const configFields = [
  {
    name: "operator",
    label: "Operator",
    type: "select",
    options: [
      "equals",
      "not_equals",
      "greater_than",
      "less_than",
      "contains",
      "not_contains",
      "is_empty",
      "is_not_empty",
    ],
  },
  {
    name: "value",
    label: "Value",
    type: "text",
    placeholder: "Compare against",
  },
];

export const ConditionNode = ({ id, data, ...props }) => {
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

export default ConditionNode;
