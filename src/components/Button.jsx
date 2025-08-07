import React from 'react';

const Button = ({ type, text }) => {
  return (
    <button
      type={type}
      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded mt-4"
    >
      {text}
    </button>
  );
};

export default Button;
