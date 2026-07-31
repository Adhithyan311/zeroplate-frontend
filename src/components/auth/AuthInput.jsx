import React from 'react';

const AuthInput = ({ label, ...props }) => {
  return (
    <div className="auth-input">
      {label && <label>{label}</label>}
      <input {...props} />
    </div>
  );
};

export default AuthInput;
