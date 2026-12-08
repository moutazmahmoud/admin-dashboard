import React from "react";

type InputFieldProps = {
  type?: string;
  name?: string;
  value: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  classes?: string;
  id?: string;
};

const InputField: React.FC<InputFieldProps> = ({ type = "text", id, name, value, placeholder, onChange, classes, error }) => (
  <div className={classes ?? ""}>
    <input
      type={type}
      name={name}
      id={id}
      className={`input-ui ${error ? "border-rose-400 focus:border-rose-400 focus:ring-rose-100" : ""}`}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      aria-invalid={!!error}
    />
    {error && <p className="mt-1.5 text-[12.5px] text-rose-600">{error}</p>}
  </div>
);

export default InputField;
