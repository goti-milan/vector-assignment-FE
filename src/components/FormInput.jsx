import { SmartTextarea } from "./SmartTextArea";

const FormInput = ({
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
    "w-full px-3 py-2 rounded border text-[12px] cursor-pointer " +
    "transition focus:outline-none " +
    (error
      ? "border-danger focus:border-danger"
      : "border-gray-300 focus:border-primary-500");

  const labelStyle = "block text-sm font-medium text-primary-700 mb-1";

  const stopPropagation = (e) => e.stopPropagation();

  const renderInput = () => {
    switch (type) {
      case "select":
        return (
          <select
            value={value || ""}
            onChange={onChange}
            onMouseDown={stopPropagation}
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
            onMouseDown={stopPropagation}
            placeholder={placeholder}
            rows={3}
            className={`resize-y min-h-[60px] ${inputStyle}`}
          />
        );

      case "number":
        return (
          <input
            type="number"
            value={value || ""}
            onChange={onChange}
            onMouseDown={stopPropagation}
            placeholder={placeholder}
            min={min}
            max={max}
            step={step}
            className={inputStyle}
          />
        );

      case "smartTextarea":
        return (
          <SmartTextarea
            value={value || ""}
            onChange={onChange}
            placeholder={placeholder}
          />
        );

      default:
        return (
          <input
            type="text"
            value={value || ""}
            onChange={onChange}
            onMouseDown={stopPropagation}
            placeholder={placeholder}
            className={inputStyle}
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

export default FormInput;
