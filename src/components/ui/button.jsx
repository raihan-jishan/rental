import React from "react";

const Button = ({ label, className }) => {
  return (
    <button className={`${className ? className : "btn"}`}>{label}</button>
  );
};

export default Button;
