import React from 'react';

const AuthButton = ({ children, ...props }) => {
  return (
    <button className="auth-button" {...props}>
      {children}
    </button>
  );
};

export default AuthButton;
