import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Phone } from "lucide-react";
import StepIndicator from "../../components/auth/StepIndicator";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGetOTP = () => {
    if (phone.length < 7) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/verify-otp", { state: { phone } });
    }, 1000);
  };

  return (
    <div className="auth-page">
      <StepIndicator currentStep={1} />

      <div className="auth-container">
        <button className="back-btn" onClick={() => navigate("/")}>
          <ArrowLeft size={15} /> Back to Home
        </button>

        <div className="auth-card">
          {/* Blue Header Banner */}
          <div className="auth-card-header">
            <div className="auth-header-icon">
              <Phone size={26} color="white" />
            </div>
            <h2>Enter Your Phone Number</h2>
            <p>We'll send a 4-digit verification code to your mobile device</p>
          </div>

          {/* Form Body */}
          <div className="auth-card-body">
            <div className="auth-field-group">
              <label>Phone Number</label>
              <div className="phone-input-wrap">
                <span className="phone-prefix">+91</span>
                <input
                  type="tel"
                  className="phone-input"
                  placeholder="(555) 123-4567"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  onKeyDown={(e) => e.key === "Enter" && handleGetOTP()}
                />
              </div>
              <span className="field-hint">Enter your registered phone number</span>
            </div>

            <button
              className="auth-submit-btn"
              onClick={handleGetOTP}
              disabled={phone.length < 7 || loading}
            >
              {loading ? <span className="btn-spinner" /> : <Phone size={17} />}
              {loading ? "Sending OTP..." : "Get OTP"}
            </button>

            <div className="auth-divider" />

            <div className="auth-notice">
              <span className="notice-dot" />
              <p>
                By continuing, you agree to receive an SMS with a verification
                code. Standard message rates may apply.
              </p>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="security-notice-card">
          <div className="security-notice-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6CF9" strokeWidth="2.2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <p>
            <strong>Security Notice</strong>
            <br />
            Your phone number is encrypted and never shared. VoteChain will
            never ask for personal information via phone or email.
          </p>
        </div>
      </div>
    </div>
  );
}