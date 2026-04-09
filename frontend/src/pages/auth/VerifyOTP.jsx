import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Smartphone, RefreshCw, CheckCircle } from "lucide-react";
import StepIndicator from "../../components/auth/StepIndicator";
import "./Auth.css";

export default function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();
  const phone = location.state?.phone || "5551234567";

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [error, setError] = useState("");
  const inputRefs = useRef([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (timer === 0) { setCanResend(true); return; }
    const t = setTimeout(() => setTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timer]);

  const handleChange = (val, idx) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    setError("");
    if (val && idx < 3) inputRefs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !otp[idx] && idx > 0)
      inputRefs.current[idx - 1]?.focus();
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    if (paste.length === 4) {
      setOtp(paste.split(""));
      inputRefs.current[3]?.focus();
    }
    e.preventDefault();
  };

  const handleVerify = () => {
    if (otp.join("").length < 4) { setError("Please enter all 4 digits."); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/face-verification");
    }, 1200);
  };

  const handleResend = () => {
    if (!canResend) return;
    setOtp(["", "", "", ""]);
    setTimer(30);
    setCanResend(false);
    setError("");
    inputRefs.current[0]?.focus();
  };

  const maskedPhone = `+1 (${phone.slice(0, 3)}) ${phone.slice(3, 6)}-****`;
  const filled = otp.filter(Boolean).length;

  return (
    <div className="auth-page">
      <StepIndicator currentStep={2} />

      <div className="auth-container">
        <button className="back-btn" onClick={() => navigate("/login")}>
          <ArrowLeft size={15} /> Back to Phone Entry
        </button>

        <div className="auth-card">
          {/* Blue Header Banner */}
          <div className="auth-card-header">
            <div className="auth-header-icon">
              <Smartphone size={26} color="white" />
            </div>
            <h2>Verify Your Phone</h2>
            <p>Enter the 4-digit code sent to your mobile device</p>
          </div>

          {/* Body */}
          <div className="auth-card-body">
            {/* Sent to */}
            <div className="code-sent-to">
              <span className="sent-label">Code sent to:</span>
              <div className="sent-phone">
                <strong>{maskedPhone}</strong>
                <button className="edit-phone-btn" onClick={() => navigate("/login")}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* OTP Inputs */}
            <label className="otp-label">Enter Verification Code</label>
            <div className="otp-inputs" onPaste={handlePaste}>
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => (inputRefs.current[i] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  className={`otp-box ${digit ? "otp-filled" : ""} ${error ? "otp-error-box" : ""}`}
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                />
              ))}
            </div>
            {error && <p className="otp-error-msg">{error}</p>}

            {/* Progress dots */}
            <div className="otp-progress">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={`otp-dot ${i < filled ? "otp-dot-filled" : ""}`} />
              ))}
            </div>

            {/* Verify Button */}
            <button
              className="auth-submit-btn"
              onClick={handleVerify}
              disabled={filled < 4 || loading}
            >
              {loading ? <span className="btn-spinner" /> : <CheckCircle size={17} />}
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <div className="auth-divider" />

            {/* Resend */}
            <div className="resend-section">
              <p className="resend-label">Didn't receive the code?</p>
              <button
                className={`resend-btn ${canResend ? "resend-active" : "resend-disabled"}`}
                onClick={handleResend}
                disabled={!canResend}
              >
                <RefreshCw size={14} /> Resend Code
              </button>
              {!canResend && (
                <div className="resend-timer">
                  Next resend in:{" "}
                  <span className="timer-badge">
                    00:{String(timer).padStart(2, "0")}
                  </span>
                </div>
              )}
            </div>

            <div className="auth-divider" />

            {/* Having Trouble */}
            <div className="trouble-box">
              <div className="trouble-header">
                <div className="trouble-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <strong>Having trouble?</strong>
              </div>
              <ul className="trouble-list">
                <li>Check your SMS messages for the 4-digit code</li>
                <li>Ensure your phone has good signal reception</li>
                <li>The code expires in 10 minutes</li>
                <li>Contact support if you continue having issues</li>
              </ul>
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
            Your verification code is encrypted and transmitted securely. Never
            share this code with anyone. VoteChain will never ask for your
            verification code via phone or email.
          </p>
        </div>
      </div>
    </div>
  );
}