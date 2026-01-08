import React, { useState, useCallback, useMemo } from "react";
import { getNodeConfig } from "../config/nodeConfig";
import FormInput from "../components/FormInput";
import BaseNode from "./BaseNode";

export const LLMNode = ({ id, data, ...props }) => {
  const config = useMemo(() => getNodeConfig("llm"), []);

  const [state, setState] = useState({
    ...config.defaultData,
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

  const renderFields = useMemo(() => {
    return config.configFields.map((field) => (
      <FormInput
        key={field.name}
        label={field.label}
        type={field.type}
        value={state[field.name]}
        onChange={handleChange(field.name)}
        options={field.options}
        placeholder={field.placeholder}
        min={field.min}
        max={field.max}
        step={field.step}
      />
    ));
  }, [config.configFields, state, handleChange]);

  return (
    <BaseNode id={id} data={{ ...data, ...state }} config={config} {...props}>
      {renderFields}
    </BaseNode>
  );
};

export default LLMNode;
