// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "../../pages/Dashboard.css";

// const HeroSection = () => {
//   const navigate = useNavigate();

//   return (
//     <section className="hero">
//       <div className="hero-left">
//         <span className="badge">🔒 Blockchain Secured</span>

//         <h1>
//           Secure Digital <span>Voting</span> System
//         </h1>

//         <p>
//           Experience transparent, tamper-proof elections with blockchain
//           technology.
//         </p>

//         <div className="hero-buttons">
//           <button onClick={() => navigate("/register")} className="primary">
//             Register to Vote
//           </button>
//           <button onClick={() => navigate("/login")} className="secondary">
//             Login
//           </button>
//         </div>

//         <div className="features">
//           <span>✔ End-to-End Encrypted</span>
//           <span>✔ Immutable Records</span>
//           <span>✔ Real-time Verification</span>
//         </div>
//       </div>

//       <div className="hero-card">
//         <h3>Secure Voting Portal</h3>
//         <p>Protected by blockchain</p>

//         <div className="stats">
//           <div>
//             <span>Active Elections</span>
//             <b>3 Live</b>
//           </div>
//           <div>
//             <span>Registered Voters</span>
//             <b>12,847</b>
//           </div>
//           <div>
//             <span>Votes Today</span>
//             <b>8,392</b>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;

import { useNavigate } from "react-router-dom";
import { UserPlus, LogIn, CheckCircle, Lock } from "lucide-react";

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      <div className="hero-left">
        <div className="badge">
          <Lock size={13} />
          <span>Blockchain Secured</span>
        </div>
        <h1 className="hero-title">
          Secure Digital <span className="accent">Voting</span> System
        </h1>
        <p className="hero-desc">
          Experience transparent, tamper-proof elections with blockchain technology.
          Your vote matters, and now it's completely secure and verifiable.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={() => navigate("/register")}>
            <UserPlus size={17} /> Register to Vote
          </button>
          <button className="btn-outline" onClick={() => navigate("/login")}>
            <LogIn size={17} /> Login
          </button>
        </div>
        <div className="hero-badges">
          <span><CheckCircle size={14} className="green" /> End-to-End Encrypted</span>
          <span><CheckCircle size={14} className="green" /> Immutable Records</span>
          <span><CheckCircle size={14} className="green" /> Real-time Verification</span>
        </div>
      </div>

      <div className="hero-right">
        <div className="voting-portal-card">
          <div className="portal-icon-wrap">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="portal-title">Secure Voting Portal</h3>
          <p className="portal-sub">Protected by blockchain technology</p>
          <div className="portal-stats">
            <div className="stat-row">
              <span className="stat-label">Active Elections</span>
              <span className="live-badge">3 Live</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Registered Voters</span>
              <span className="stat-value blue">12,847</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Votes Cast Today</span>
              <span className="stat-value blue">8,392</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}