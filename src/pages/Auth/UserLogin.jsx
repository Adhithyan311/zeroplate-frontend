import "./UserLogin_old.css";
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
    <div className="user-login-page">

      <div className="user-login-container">

        {/* LEFT */}

        <div className="user-login-left">

          <h1>

            Welcome Back!
            <span> 👋</span>

          </h1>

          <p>

            Glad to see you again.

          </p>

          <div className="user-login-role-switch">

            <button
              className={role === "donor" ? "active" : ""}
              onClick={() => setRole("donor")}
            >
              Donor
            </button>

            <button
              className={role === "ngo" ? "active" : ""}
              onClick={() => setRole("ngo")}
            >
              NGO
            </button>

            <button
              className={role === "volunteer" ? "active" : ""}
              onClick={() => setRole("volunteer")}
            >
              Volunteer
            </button>

          </div>

          <form onSubmit={handleLogin} className="user-login-form">

            <label className="user-login-label">
    Email / Phone
</label>

            <div className="user-login-input-box">

              <FaEnvelope />

              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
              />

            </div>

            <div className="user-login-password-row">

              <label className="user-login-label">
    Password
</label>

              <button type="button">

                Forgot Password?

              </button>

            </div>

            <div className="user-login-input-box">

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
                className="user-login-eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >

                {showPassword ? <FaEyeSlash /> : <FaEye />}

              </button>

            </div>

            <div className="user-login-remember-row">

              <label>

                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember(!remember)}
                />

                Remember me

              </label>

            </div>
            {error && (
  <div className="user-login-error">
    {error}
  </div>
)}
            <button
  type="submit"
  className="user-login-btn"
  disabled={loading}
>
  {loading ? "Logging in..." : "Login"}
</button>

            <div className="user-login-divider">

              <span>

                or continue with

              </span>

            </div>

            <div className="user-login-social">

              <button type="button">

                <FaGoogle />

                Google

              </button>

              <button type="button">

                <FaApple />

                Continue with Apple

              </button>

            </div>

          <p className="user-login-signup">
  Don't have an account?
  <Link to="/ngo/register">
  Sign up
</Link>
</p>

          </form>

        </div>

        {/* RIGHT */}

        <AuthIllustration />

      </div>

    </div>
  );
}

export default UserLogin;