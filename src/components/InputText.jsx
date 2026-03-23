import React from "react";

const InputText = ({ label, placeholder, value, onChange, type, id }) => {
  return (
    <div className="mb-3 mt-3">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input
        type={type}
        className="form-control"
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default InputText;