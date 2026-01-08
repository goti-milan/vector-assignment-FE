import React, { useState, useCallback, useMemo } from "react";
import { getNodeConfig } from "../config/nodeConfig";
import FormInput from "../components/FormInput";
import BaseNode from "./BaseNode";

export const LoggerNode = ({ id, data, ...props }) => {
  const config = useMemo(() => getNodeConfig("logger"), []);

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
      />
    ));
  }, [config.configFields, state, handleChange]);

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
