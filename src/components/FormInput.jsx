export const FormInput = ({
  label,
  type = "text",
  value,
  onChange,
  options = [],
  placeholder = "",
  min,
  max,
  step,
  error,
}) => {
  const inputStyle =
    "w-full px-3 py-2 border rounded focus:outline-none text-[12px]" +
    (error
      ? "border-danger focus:border-danger"
      : "border-gray-300 focus:border-primary-500");

  const labelStyle = "block text-sm font-medium text-primary-700 mb-1"; 

  const renderInput = () => {
    switch (type) {
      case "select":
        return (
          <select
            value={value || ""}
            onChange={onChange}
            className={inputStyle}
          >
            <option value="">Select...</option>
            {options.map((option, index) => {
              const optionValue =
                typeof option === "object" ? option.value : option;
              const optionLabel =
                typeof option === "object" ? option.label : option;
              return (
                <option key={index} value={optionValue}>
                  {optionLabel}
                </option>
              );
            })}
          </select>
        );

      case "textarea":
        return (
          <textarea
            value={value ?? ""}
            onChange={onChange}
            placeholder={placeholder}
            rows={3}
            className={`min-h-15 resize-y ${inputStyle}`}
          />
        );

      case "number":
        return (
          <input
            type="number"
            value={value || ""}
            onChange={onChange}
            placeholder={placeholder}
            min={min}
            max={max}
            step={step}
            className={`${inputStyle}`}
          />
        );

      case "text":
      default:
        return (
          <input
            type="text"
            value={value || ""}
            onChange={onChange}
            placeholder={placeholder}
            className={`${inputStyle}`}
          />
        );
    }
  };

  return (
    <div className="mb-2">
      {label && <label className={labelStyle}>{label}</label>}
      {renderInput()}
      {error && (
        <span className="block mt-[2px] text-[11px] text-danger">{error}</span>
      )}
    </div>
  );
};

export const Select = (props) => <FormInput {...props} type="select" />;

export const Textarea = (props) => <FormInput {...props} type="textarea" />;

export const Label = ({ children, required = false }) => {
  return (
    <label className={"block text-sm font-medium text-primary-700 mb-1"}>
      {children}
      {required && <span className="text-danger ml-1">*</span>}
    </label>
  );
};

export const FieldWrapper = ({ label, error, children }) => {
  return (
    <div className={"mb-2"}>
      {label && <Label>{label}</Label>}
      {children}
      {error && (
        <span className="block mt-[2px] text-[11px] text-danger">{error}</span>
      )}
    </div>
  );
};

export default FormInput;
