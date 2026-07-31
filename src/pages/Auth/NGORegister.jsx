import "./NGORegister.css";
import { ngoLogin } from "../../api/ngoApi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaApple,
} from "react-icons/fa";

import AuthIllustration from "../../components/auth/AuthIllustration";

function UserLogin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

  const [role, setRole] = useState("donor");

  const [showPassword, setShowPassword] = useState(false);

  const [remember, setRemember] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
  e.preventDefault();

  setError("");

  if (role === "donor") {
    navigate("/donor");
    return;
  }

  if (role === "volunteer") {
    navigate("/volunteer");
    return;
  }

  try {
    setLoading(true);

    const data = await ngoLogin(
      formData.email,
      formData.password
    );

    localStorage.setItem(
      "access_token",
      data.access_token
    );

    localStorage.setItem(
      "ngo",
      JSON.stringify(data.ngo)
    );

    navigate("/ngo");

  } catch (err) {

    setError(
      err.response?.data?.detail ||
      "Invalid email or password"
    );

  } finally {

    setLoading(false);

  }
};

  return (
    <div className="ngo-register-page">

      <div className="ngo-register-container">

        {/* LEFT */}

        <div className="ngo-register-left">

          <h1>

            Register Your NGO 
            

          </h1>

          <p>

            Join ZeroPlate AI and help rescue surplus food in your community.

          </p>

          
          <form onSubmit={handleLogin} className="ngo-register-form">

          <label className="ngo-register-label">
Organization Name
</label>

            <div className="ngo-register-input-box">

              <FaEnvelope />

              <input
                type="email"
                name="organization_name"
                placeholder="Zero Hunger Foundation"
                value={formData.email}
                onChange={handleChange}
              />

            </div>
            <label className="ngo-register-label">
Email
</label>

<div className="ngo-register-input-box">

    <FaEnvelope />

    <input
        type="email"
        name="email"
        placeholder="ngo@example.com"
        value={formData.email}
        onChange={handleChange}
    />

</div>

            <div className="ngo-register-password-row">

              <label className="ngo-register-label">
    Password
</label>

              <button type="button">

                Forgot Password?

              </button>

            </div>

            <div className="ngo-register-input-box">

              <FaLock />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >

                {showPassword ? <FaEyeSlash /> : <FaEye />}

              </button>

            </div>

            <div className="remember-row">

              <label>

                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember(!remember)}
                />
            <label className="ngo-register-label">
Phone Number
</label>

<div className="ngo-register-input-box">

<input
type="text"
name="phone"
placeholder="+91 XXXXX XXXXX"
value={formData.phone}
onChange={handleChange}
/>

</div>

              </label>

            </div>
            {error && (
  <div className="ngo-register-error">
    {error}
  </div>
)}
            <button
  type="submit"
  className="ngo-register-btn"
  disabled={loading}
>
  {loading ? "Logging in..." : "Login"}
</button>

            <div className="ngo-register-divider">

              <span>

                or continue with

              </span>

            </div>

            

          </form>

        </div>

        {/* RIGHT */}

        <AuthIllustration />

      </div>

    </div>
  );
}

export default UserLogin;