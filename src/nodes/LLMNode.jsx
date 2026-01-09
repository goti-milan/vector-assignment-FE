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

export const LLMNode = ({ id, data, ...props }) => {
  return (
    <BaseNode id={id} data={{ ...data, }} config={config} {...props}>
    </BaseNode>
  );
};

export default LLMNode;
