import React from "react";

const Button = ({ text, className }) => {
  return (
    <button
      className={`px-3 py-2 font-medium text-sm text-center rounded-xl   ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;