export const NODE_CONFIGS = {
  customInput: {
    type: "customInput",
    category: "io",
    label: "Input",
    description: "Input node for data sources",
    handles: {
      inputs: [],
      outputs: [
        {
          id: "value",
          position: "right",
          className: "output-handle top-1/2",
        },
      ],
    },
    defaultData: {
      inputName: "",
      inputType: "Text",
    },
    configFields: [
      {
        name: "inputName",
        label: "Name",
        type: "text",
        placeholder: "Enter name",
      },
      {
        name: "inputType",
        label: "Type",
        type: "select",
        options: ["Text", "File", "Number", "JSON"],
      },
    ],
    validation: {
      rules: [],
    },
  },

  customOutput: {
    type: "customOutput",
    category: "io",
    label: "Output",
    description: "Output node for data sinks",
    handles: {
      inputs: [
        {
          id: "value",
          position: "left",
          className: "input-handle top-1/2",
        },
      ],
      outputs: [],
    },
    defaultData: {
      outputName: "",
      outputType: "Text",
    },
    configFields: [
      {
        name: "outputName",
        label: "Name",
        type: "text",
        placeholder: "Enter name",
      },
      {
        name: "outputType",
        label: "Type",
        type: "select",
        options: ["Text", "File", "Number", "JSON"],
      },
    ],
    validation: {
      rules: [],
    },
  },

  llm: {
    type: "llm",
    category: "ai",
    label: "LLM",
    description: "Large Language Model processing",
    handles: {
      inputs: [
        {
          id: "system",
          position: "left",
          className: "input-handle top-1/3",
        },
        {
          id: "prompt",
          position: "left",
          className: "input-handle top-2/3",
        },
      ],
      outputs: [
        {
          id: "response",
          position: "right",
          className: "output-handle top-1/2",
        },
      ],
    },
    defaultData: {
      model: "gpt-3.5-turbo",
      systemPrompt: "",
      temperature: 0.7,
      maxTokens: 1000,
    },
    configFields: [
      {
        name: "model",
        label: "Model",
        type: "select",
        options: [
          "gpt-3.5-turbo",
          "gpt-4",
          "gpt-4-turbo",
          "claude-3-haiku",
          "claude-3-sonnet",
          "claude-3-opus",
        ],
      },
      {
        name: "systemPrompt",
        label: "System Prompt",
        type: "textarea",
        placeholder: "Enter system instructions",
      },
      {
        name: "temperature",
        label: "Temperature",
        type: "number",
        min: 0,
        max: 2,
        step: 0.1,
      },
      {
        name: "maxTokens",
        label: "Max Tokens",
        type: "number",
        min: 1,
        max: 32000,
      },
    ],
    validation: {
      rules: [
        {
          field: "systemPrompt",
          type: "required",
          message: "System prompt is required",
        },
      ],
    },
  },

  text: {
    type: "text",
    category: "utility",
    label: "Text",
    description: "Text template node with variable interpolation",
    handles: {
      inputs: [
        {
          id: "input",
          position: "right",
          className: "input-handle top-1/2",
        },
      ],
      outputs: [
        {
          id: "output",
          position: "right",
          className: "output-handle top-1/2",
        },
      ],
    },
    defaultData: {
      text: "{{input}}",
    },
    configFields: [
      {
        name: "text",
        label: "Template",
        type: "textarea",
        placeholder: "Use {{variable}} for interpolation",
      },
    ],
    validation: {
      rules: [],
    },
  },

  delay: {
    type: "delay",
    category: "logic",
    label: "Delay",
    description: "Pause execution for specified duration",
    handles: {
      inputs: [
        {
          id: "in",
          position: "left",
          className: "input-handle top-1/2",
        },
      ],
      outputs: [
        {
          id: "out",
          position: "right",
          className: "output-handle top-1/2",
        },
      ],
    },
    defaultData: {
      delayTime: 1000,
      unit: "ms",
    },
    configFields: [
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
    ],
    validation: {
      rules: [
        {
          field: "delayTime",
          type: "min",
          value: 0,
          message: "Delay must be positive",
        },
      ],
    },
  },

  condition: {
    type: "condition",
    category: "logic",
    label: "Condition",
    description: "Branch logic based on conditions",
    handles: {
      inputs: [
        {
          id: "in",
          position: "left",
          className: "input-handle top-1/2",
        },
      ],
      outputs: [
        {
          id: "true",
          position: "right",
          className: "output-handle top-1/2",
          label: "True",
        },
        {
          id: "false",
          position: "bottom",
          className: "output-handle top-1/2",
          label: "False",
        },
      ],
    },
    defaultData: {
      operator: "equals",
      value: "",
    },
    configFields: [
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
    ],
    validation: {
      rules: [],
    },
  },

  logger: {
    type: "logger",
    category: "utility",
    label: "Logger",
    description: "Debug and log node data",
    handles: {
      inputs: [
        {
          id: "input",
          position: "left",
          className: "input-handle top-1/2",
        },
      ],
      outputs: [
        {
          id: "output",
          position: "right",
          className: "output-handle top-1/2",
        },
      ],
    },
    defaultData: {
      logLevel: "info",
      prefix: "",
    },
    configFields: [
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
    ],
    validation: {
      rules: [],
    },
  },

  api: {
    type: "api",
    category: "utility",
    label: "API Request",
    description: "Make HTTP requests to external APIs",
    handles: {
      inputs: [
        {
          id: "trigger",
          position: "left",
          className: "input-handle top-1/2",
        },
      ],
      outputs: [
        {
          id: "response",
          position: "right",
          className: "output-handle top-1/2",
        },
        {
          id: "error",
          position: "bottom",
          className: "output-handle top-1/2",
        },
      ],
    },
    defaultData: {
      url: "",
      method: "GET",
      headers: "{}",
      body: "",
      timeout: 30000,
    },
    configFields: [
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
    ],
    validation: {
      rules: [
        { field: "url", type: "required", message: "URL is required" },
        {
          field: "url",
          type: "pattern",
          value: "^https?://",
          message: "URL must start with http:// or https://",
        },
      ],
    },
  },

  math: {
    type: "math",
    category: "utility",
    label: "Math",
    description: "Perform mathematical operations",
    handles: {
      inputs: [
        {
          id: "a",
          position: "left",
          className: "input-handle top-1/3",
          label: "A",
        },
        {
          id: "b",
          position: "left",
          className: "input-handle top-2/3",
          label: "B",
        },
      ],
      outputs: [
        {
          id: "result",
          position: "right",
          className: "output-handle top-1/2",
        },
      ],
    },
    defaultData: {
      operation: "add",
    },
    configFields: [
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
    ],
    validation: {
      rules: [
        {
          field: "operation",
          type: "required",
          message: "Operation is required",
        },
      ],
    },
  },
};

export const getNodeConfig = (type) => {
  const config = NODE_CONFIGS[type];
  if (!config) {
    console.warn(`Node type "${type}" not found in registry`);
    return null;
  }
  return config;
};

export default NODE_CONFIGS;
