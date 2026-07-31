import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserShield,
  FaLock,
  FaEyeSlash,
  FaShieldAlt,
} from "react-icons/fa";

import adminIllustration from "../../assets/images/admin-illustration.png";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/admin");
  };

  return (
    <div className="admin-page">
      <div className="admin-card">
        {/* LEFT PANEL */}

        <div className="admin-left">
          <div className="admin-logo">
            <FaShieldAlt />
          </div>

          <h1>Admin Access 🔐</h1>

          <p>Please login to continue.</p>

          <form onSubmit={handleLogin}>
            <label>Email</label>

            <div className="admin-input-box">
              <FaUserShield />

              <input
                type="text"
                name="username"
                placeholder="admin@zeroplate.ai"
                value={formData.username}
                onChange={handleChange}
              />
            </div>

            <label>Password</label>

            <div className="admin-input-box">
              <FaLock />

              <input
                type="password"
                name="password"
                placeholder="••••••••••"
                value={formData.password}
                onChange={handleChange}
              />

              <FaEyeSlash className="admin-eye" />
            </div>

            <div className="admin-forgot">
              Forgot Password?
            </div>

            <button
              type="submit"
              className="admin-login-btn"
            >
              Login
            </button>
          </form>

          <div className="admin-secure">
            <FaShieldAlt />
            <span>Secure Admin Portal</span>
          </div>
        </div>

        {/* RIGHT PANEL */}

        <div className="admin-right">
          <img
            src={adminIllustration}
            alt="Admin Illustration"
            className="admin-right-image"
          />
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;