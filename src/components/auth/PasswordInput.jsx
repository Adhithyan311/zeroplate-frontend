import React from 'react';

const PasswordInput = ({ label, ...props }) => {
  return (
    <div className="password-input">
      {label && <label>{label}</label>}
      <input type="password" {...props} />
    </div>
  );
};

export default PasswordInput;
