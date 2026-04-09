import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserPlus, Lock, Eye, CreditCard, Hash, Smartphone,
  Shield, HelpCircle, Clock, Phone, Upload, CheckCircle,
  ArrowRight
} from "lucide-react";
import "./Auth.css";

const SECURITY_FEATURES = [
  { icon: <Lock size={14} />,     text: "End-to-end encryption for all data" },
  { icon: <Eye size={14} />,      text: "Personal information remains private" },
  { icon: <CreditCard size={14}/>,text: "Documents deleted after verification" },
  { icon: <Shield size={14} />,   text: "Blockchain-secured identity records" },
];

const PROGRESS_STEPS = [
  { num: 1, label: "Identity Verification", active: true },
  { num: 2, label: "OTP Verification",      active: false },
  { num: 3, label: "Face Verification",     active: false },
];

const FAQS = [
  {
    icon: <HelpCircle size={16} color="#5B6CF9" />,
    q: "What documents are accepted?",
    a: "We accept driver's licenses, passports, national ID cards, and other government-issued photo identification documents.",
  },
  {
    icon: <Clock size={16} color="#5B6CF9" />,
    q: "How long does verification take?",
    a: "Most registrations are processed within 5–10 minutes. Complex cases may take up to 24 hours for manual review.",
  },
  {
    icon: <Shield size={16} color="#5B6CF9" />,
    q: "Is my data secure?",
    a: "Yes, all data is encrypted end-to-end and stored on a secure blockchain. Documents are deleted after verification.",
  },
  {
    icon: <Phone size={16} color="#5B6CF9" />,
    q: "Need additional support?",
    a: "Contact our support team at support@votechain.demo or call 1-800-VOTE-HELP for assistance.",
  },
];

export default function Register() {
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [file, setFile]           = useState(null);
  const [voterId, setVoterId]     = useState("");
  const [countryCode, setCode]    = useState("+1");
  const [phone, setPhone]         = useState("");
  const [consent, setConsent]     = useState(false);
  const [terms, setTerms]         = useState(false);
  const [dragOver, setDragOver]   = useState(false);
  const [loading, setLoading]     = useState(false);

  const handleFile = (f) => { if (f) setFile(f); };
  const handleDrop = (e) => {
    e.preventDefault(); setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const canSubmit = file && voterId.trim() && phone.trim() && consent && terms;

  const handleSubmit = () => {
    if (!canSubmit) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/login");
    }, 1200);
  };

  return (
    <div className="reg-page">
      <div className="reg-layout">
        {/* ── Left column ── */}
        <div className="reg-left">
          <div className="reg-step-badge">
            <UserPlus size={14} /> Step 1 of 3
          </div>
          <h1 className="reg-title">
            Register to <span className="accent">Vote</span>
          </h1>
          <p className="reg-desc">
            Complete your voter registration with secure identity verification.
            Your information is encrypted and protected by blockchain technology.
          </p>

          {/* Security card */}
          <div className="reg-security-card">
            <div className="reg-sec-header">
              <HelpCircle size={18} color="#5B6CF9" />
              <strong>Your Security is Our Priority</strong>
            </div>
            <ul>
              {SECURITY_FEATURES.map((f, i) => (
                <li key={i}>{f.icon} {f.text}</li>
              ))}
            </ul>
          </div>

          {/* Progress */}
          <div className="reg-progress">
            <p className="reg-progress-label">Registration Progress</p>
            {PROGRESS_STEPS.map((s) => (
              <div className="reg-progress-item" key={s.num}>
                <div className={`reg-prog-circle ${s.active ? "prog-active" : "prog-pending"}`}>
                  {s.active ? <CheckCircle size={14} strokeWidth={3} /> : s.num}
                </div>
                <span className={s.active ? "prog-text-active" : "prog-text-pending"}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right column (form card) ── */}
        <div className="reg-right">
          <div className="reg-form-card">
            {/* Card header */}
            <div className="reg-form-header">
              <div className="reg-form-icon">
                <UserPlus size={26} color="white" />
              </div>
              <h2>Voter Registration</h2>
              <p>Please provide the required information</p>
            </div>

            <div className="reg-form-body">
              {/* Government ID upload */}
              <div className="reg-field-group">
                <label>
                  <CreditCard size={14} /> Government-Issued ID
                </label>
                <div
                  className={`reg-upload-zone ${dragOver ? "drag-over" : ""} ${file ? "has-file" : ""}`}
                  onClick={() => fileRef.current?.click()}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                >
                  {file ? (
                    <div className="reg-file-info">
                      <CheckCircle size={22} color="#22c55e" />
                      <span>{file.name}</span>
                    </div>
                  ) : (
                    <>
                      <Upload size={28} color="#94a3b8" />
                      <p>Click to upload or drag and drop</p>
                      <span>Supported: JPG, PNG, PDF (Max 10MB)</span>
                    </>
                  )}
                </div>
                <input
                  ref={fileRef} type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  style={{ display: "none" }}
                  onChange={(e) => handleFile(e.target.files[0])}
                />
                <p className="reg-field-hint">
                  <HelpCircle size={12} /> Accepted: Driver's License, Passport, National ID Card
                </p>
              </div>

              {/* Voter ID */}
              <div className="reg-field-group">
                <label><Hash size={14} /> Voter ID Number</label>
                <input
                  type="text"
                  className="reg-input"
                  placeholder="Enter your voter ID number"
                  value={voterId}
                  onChange={(e) => setVoterId(e.target.value)}
                />
                <p className="reg-field-hint">
                  <HelpCircle size={12} /> Found on your voter registration card or government portal
                </p>
              </div>

              {/* Phone */}
              <div className="reg-field-group">
                <label><Smartphone size={14} /> Mobile Phone Number</label>
                <div className="reg-phone-wrap">
                  <select
                    className="reg-country-select"
                    value={countryCode}
                    onChange={(e) => setCode(e.target.value)}
                  >
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                    <option value="+91">+91</option>
                    <option value="+61">+61</option>
                    <option value="+49">+49</option>
                  </select>
                  <input
                    type="tel"
                    className="reg-phone-input"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  />
                </div>
                <p className="reg-field-hint">
                  <HelpCircle size={12} /> Required for OTP verification{" "}
                  <span className="hint-link">during login</span>
                </p>
              </div>

              <div className="reg-divider" />

              {/* Consent checkbox */}
              <div className="reg-checkbox-group">
                <label className="reg-checkbox-label">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <div>
                    <strong>I consent to data processing</strong>
                    <p>
                      I agree to the processing of my personal data for voter
                      verification purposes. All data is encrypted and stored
                      securely on the blockchain.
                    </p>
                  </div>
                </label>
              </div>

              {/* Terms checkbox */}
              <div className="reg-checkbox-group">
                <label className="reg-checkbox-label">
                  <input
                    type="checkbox"
                    checked={terms}
                    onChange={(e) => setTerms(e.target.checked)}
                  />
                  <div>
                    <strong>I accept the Terms of Service</strong>
                    <p>
                      I have read and agree to the{" "}
                      <span className="hint-link">Terms of Service</span> and{" "}
                      <span className="hint-link">Privacy Policy</span>.
                    </p>
                  </div>
                </label>
              </div>

              {/* Submit */}
              <button
                className="reg-submit-btn"
                onClick={handleSubmit}
                disabled={!canSubmit || loading}
              >
                {loading ? <span className="btn-spinner" /> : <ArrowRight size={17} />}
                {loading ? "Processing..." : "Continue to Verification"}
              </button>

              {/* Privacy protection notice */}
              <div className="reg-privacy-notice">
                <Shield size={14} color="#22c55e" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>Privacy Protection</strong>
                  <p>
                    Your personal information is protected by military-grade encryption.
                    We never share your data with third parties and comply with all data
                    protection regulations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ section */}
      <div className="reg-faq">
        <h2>Need Help?</h2>
        <p>Common questions about voter registration</p>
        <div className="reg-faq-grid">
          {FAQS.map((faq, i) => (
            <div className="reg-faq-card" key={i}>
              <div className="reg-faq-header">{faq.icon} <strong>{faq.q}</strong></div>
              <p>{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}