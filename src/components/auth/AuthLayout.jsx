import "./AuthLayout.css";
import LoginIllustration from "../../assets/auth/login-illustration.png";

function AuthLayout({
  title,
  subtitle,
  children,
}) {
  return (
    <div className="auth-page">

      <div className="auth-container">

        {/* Left */}

        <div className="auth-left">

          <h1>{title}</h1>

          <p>{subtitle}</p>

          {children}

        </div>

        {/* Right */}

        <div className="auth-right">

          <img
            src={LoginIllustration}
            alt="ZeroPlate AI"
          />

        </div>

      </div>

    </div>
  );
}

export default AuthLayout;