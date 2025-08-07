import React from 'react';

const InputField = ({ label, type, name, value, onChange, error }) => {
  return (
    <div className="mb-4">
      <label className="block font-medium mb-1" htmlFor={name}>{label}</label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full border p-2 rounded"
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default InputField;