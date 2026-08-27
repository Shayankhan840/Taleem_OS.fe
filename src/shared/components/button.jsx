import React from "react";

const Button = ({ text, className, onMyClick }) => {
  return (
    <button
      className={`px-3 py-2 font-medium text-sm text-center rounded-xl   ${className}`}
      onClick={onMyClick}
    >
      {text}
    </button>
  );
};

export default Button;