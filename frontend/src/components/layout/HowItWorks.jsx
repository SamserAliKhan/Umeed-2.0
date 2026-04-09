// import React from "react";
// import "../../pages/Dashboard.css";

// const steps = [
//   {
//     title: "Register & Verify",
//     desc: "Complete Aadhaar verification",
//     color: "blue",
//   },
//   {
//     title: "Secure Login",
//     desc: "OTP + Authentication",
//     color: "green",
//   },
//   {
//     title: "Cast Your Vote",
//     desc: "Vote stored on blockchain",
//     color: "purple",
//   },
// ];

// const HowItWorks = () => {
//   return (
//     <section className="how">
//       <h2>How VoteChain Works</h2>
//       <p>Simple 3-step process</p>

//       <div className="steps">
//         {steps.map((step, i) => (
//           <div key={i} className={`step-card ${step.color}`}>
//             <div className="step-number">{i + 1}</div>
//             <h3>{step.title}</h3>
//             <p>{step.desc}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default HowItWorks;

import { Shield, Key, Fingerprint, Lock, Eye, Hash, CreditCard, Smartphone, Camera } from "lucide-react";

const steps = [
  {
    num: 1,
    gradient: "linear-gradient(135deg, #667eea 0%, #5B6CF9 100%)",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
        <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
      </svg>
    ),
    title: "Register & Verify",
    desc: "Upload your government-issued ID and complete identity verification through our secure system. Your information is encrypted and stored safely on the blockchain.",
    features: [
      { icon: <CreditCard size={13} />, label: "Government ID Required" },
      { icon: <Smartphone size={13} />, label: "Phone Verification" },
      { icon: <Camera size={13} />, label: "Facial Recognition" },
    ],
  },
  {
    num: 2,
    gradient: "linear-gradient(135deg, #4ade80 0%, #16a34a 100%)",
    icon: <Shield size={32} color="white" strokeWidth={2} />,
    title: "Secure Login",
    desc: "Access your voting portal using multi-factor authentication including OTP verification and biometric confirmation for maximum security.",
    features: [
      { icon: <Key size={13} />, label: "OTP Authentication" },
      { icon: <Fingerprint size={13} />, label: "Biometric Verification" },
      { icon: <Lock size={13} />, label: "End-to-End Encryption" },
    ],
  },
  {
    num: 3,
    gradient: "linear-gradient(135deg, #c084fc 0%, #7e22ce 100%)",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <polyline points="9 11 12 14 22 4" />
      </svg>
    ),
    title: "Cast Your Vote",
    desc: "Review candidates and cast your vote securely. Your ballot is immediately recorded on the blockchain with a unique transaction hash for verification.",
    features: [
      { icon: <Eye size={13} />, label: "Candidate Review" },
      { icon: <Lock size={13} />, label: "Blockchain Recording" },
      { icon: <Hash size={13} />, label: "Transaction Hash" },
    ],
  },
];

export default function HowItWorks() {
  return (
    <section className="how-section">
      <h2 className="section-title">How VoteChain Works</h2>
      <p className="section-desc">
        Our three-step voting process ensures maximum security while maintaining simplicity and accessibility for all voters.
      </p>
      <div className="steps-grid">
        {steps.map((step) => (
          <div className="step-card" key={step.num}>
            <div className="step-icon-wrap" style={{ background: step.gradient }}>
              {step.icon}
              <span className="step-num">{step.num}</span>
            </div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-desc">{step.desc}</p>
            <ul className="step-features">
              {step.features.map((f, i) => (
                <li key={i}>{f.icon} {f.label}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}