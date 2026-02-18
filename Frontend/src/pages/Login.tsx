import { useState } from "react";
import "./Login.css";

const Login = () => {
  const [mode, setMode] = useState<"phone" | "email">("phone");

  return (
    <div className="login-root">
      {/* LEFT PANEL */}
      <div className="login-left">
        <div className="pill">🟢 Risk Engine Active</div>

        <div className="brand">
          <h1>
            SAF<span>ORA</span>
          </h1>

          <p className="tagline">
            Smart Automated Forecasting <br /> & Risk Analytics
          </p>

          <p className="desc">
            SAFORA uses AI-driven insights to predict, analyze, and mitigate
            project risks before they impact outcomes.
          </p>

          <div className="stats">
            <div className="stat">
              <h2>98%</h2>
              <p>Accuracy</p>
            </div>
            <div className="stat">
              <h2>3x</h2>
              <p>Faster Detection</p>
            </div>
            <div className="stat">
              <h2>24/7</h2>
              <p>Monitoring</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="login-right">
        <div className="audit">🔐 Secure Audit Trail Enabled</div>

        <h2>Welcome Back</h2>
        <p className="subtitle">
          Log in to access your SAFORA dashboard
        </p>

        <div className="social">
          <button>Continue with Google</button>
          <button>Continue with Microsoft</button>
        </div>

        <div className="divider">OR</div>

        <div className="toggle">
          <button
            className={mode === "phone" ? "active" : ""}
            onClick={() => setMode("phone")}
          >
            📱 Phone
          </button>
          <button
            className={mode === "email" ? "active" : ""}
            onClick={() => setMode("email")}
          >
            ✉️ Email
          </button>
        </div>

        <input
          type="text"
          placeholder={
            mode === "phone"
              ? "Enter phone number"
              : "Enter email address"
          }
        />
        <input type="password" placeholder="Password" />

        <button className="login-btn">Access Dashboard →</button>

        <p className="policy">
          By continuing, you agree to SAFORA’s Terms & Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default Login;
