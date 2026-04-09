// import { useNavigate } from "react-router-dom";
// import {
//   Shield, UserPlus, LogIn, CheckCircle, Lock, Eye,
//   Key, Fingerprint, Hash, CreditCard, Smartphone, Camera,
//   Info
// } from "lucide-react";

// // ─── Hero Section ──────────────────────────────────────────────────────────────
// function HeroSection() {
//   const navigate = useNavigate();

//   return (
//     <section className="hero-section">
//       <div className="hero-left">
//         <div className="badge">
//           <Lock size={13} />
//           <span>Blockchain Secured</span>
//         </div>
//         <h1 className="hero-title">
//           Secure Digital <span className="accent">Voting</span> System
//         </h1>
//         <p className="hero-desc">
//           Experience transparent, tamper-proof elections with blockchain technology.
//           Your vote matters, and now it's completely secure and verifiable.
//         </p>
//         <div className="hero-buttons">
//           <button className="btn-primary" onClick={() => navigate("/register")}>
//             <UserPlus size={17} /> Register to Vote
//           </button>
//           <button className="btn-outline" onClick={() => navigate("/login")}>
//             <LogIn size={17} /> Login
//           </button>
//         </div>
//         <div className="hero-badges">
//           <span><CheckCircle size={14} className="green" /> End-to-End Encrypted</span>
//           <span><CheckCircle size={14} className="green" /> Immutable Records</span>
//           <span><CheckCircle size={14} className="green" /> Real-time Verification</span>
//         </div>
//       </div>

//       <div className="hero-right">
//         <div className="voting-portal-card">
//           <div className="portal-icon-wrap">
//             <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2">
//               <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//             </svg>
//           </div>
//           <h3 className="portal-title">Secure Voting Portal</h3>
//           <p className="portal-sub">Protected by blockchain technology</p>
//           <div className="portal-stats">
//             <div className="stat-row">
//               <span className="stat-label">Active Elections</span>
//               <span className="live-badge">3 Live</span>
//             </div>
//             <div className="stat-row">
//               <span className="stat-label">Registered Voters</span>
//               <span className="stat-value blue">12,847</span>
//             </div>
//             <div className="stat-row">
//               <span className="stat-label">Votes Cast Today</span>
//               <span className="stat-value blue">8,392</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// // ─── How It Works ──────────────────────────────────────────────────────────────
// function HowItWorks() {
//   const steps = [
//     {
//       num: 1,
//       color: "#5B6CF9",
//       gradient: "linear-gradient(135deg, #667eea 0%, #5B6CF9 100%)",
//       icon: (
//         <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//           <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
//           <circle cx="9" cy="7" r="4" />
//           <polyline points="16 11 18 13 22 9" />
//         </svg>
//       ),
//       title: "Register & Verify",
//       desc: "Upload your government-issued ID and complete identity verification through our secure system. Your information is encrypted and stored safely on the blockchain.",
//       features: [
//         { icon: <CreditCard size={13} />, label: "Government ID Required" },
//         { icon: <Smartphone size={13} />, label: "Phone Verification" },
//         { icon: <Camera size={13} />, label: "Facial Recognition" },
//       ],
//     },
//     {
//       num: 2,
//       color: "#22c55e",
//       gradient: "linear-gradient(135deg, #4ade80 0%, #16a34a 100%)",
//       icon: <Shield size={36} color="white" strokeWidth={2} />,
//       title: "Secure Login",
//       desc: "Access your voting portal using multi-factor authentication including OTP verification and biometric confirmation for maximum security.",
//       features: [
//         { icon: <Key size={13} />, label: "OTP Authentication" },
//         { icon: <Fingerprint size={13} />, label: "Biometric Verification" },
//         { icon: <Lock size={13} />, label: "End-to-End Encryption" },
//       ],
//     },
//     {
//       num: 3,
//       color: "#a855f7",
//       gradient: "linear-gradient(135deg, #c084fc 0%, #7e22ce 100%)",
//       icon: (
//         <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//           <rect x="3" y="3" width="18" height="18" rx="2" />
//           <polyline points="9 11 12 14 22 4" />
//         </svg>
//       ),
//       title: "Cast Your Vote",
//       desc: "Review candidates and cast your vote securely. Your ballot is immediately recorded on the blockchain with a unique transaction hash for verification.",
//       features: [
//         { icon: <Eye size={13} />, label: "Candidate Review" },
//         { icon: <Lock size={13} />, label: "Blockchain Recording" },
//         { icon: <Hash size={13} />, label: "Transaction Hash" },
//       ],
//     },
//   ];

//   return (
//     <section className="how-section">
//       <h2 className="section-title">How VoteChain Works</h2>
//       <p className="section-desc">
//         Our three-step voting process ensures maximum security while maintaining simplicity and accessibility for all voters.
//       </p>
//       <div className="steps-grid">
//         {steps.map((step) => (
//           <div className="step-card" key={step.num}>
//             <div className="step-icon-wrap" style={{ background: step.gradient }}>
//               {step.icon}
//               <span className="step-num">{step.num}</span>
//             </div>
//             <h3 className="step-title">{step.title}</h3>
//             <p className="step-desc">{step.desc}</p>
//             <ul className="step-features">
//               {step.features.map((f, i) => (
//                 <li key={i}>{f.icon} {f.label}</li>
//               ))}
//             </ul>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// // ─── Security Section ─────────────────────────────────────────────────────────
// function SecuritySection() {
//   const features = [
//     {
//       icon: <Lock size={18} color="white" />,
//       bg: "#5B6CF9",
//       title: "Blockchain Technology",
//       desc: "Immutable ledger ensures votes cannot be altered or deleted",
//     },
//     {
//       icon: (
//         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//           <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
//           <circle cx="9" cy="7" r="4" />
//           <polyline points="16 11 18 13 22 9" />
//         </svg>
//       ),
//       bg: "#22c55e",
//       title: "Identity Verification",
//       desc: "Multi-layer authentication prevents fraud and duplicate voting",
//     },
//     {
//       icon: <Eye size={18} color="white" />,
//       bg: "#a855f7",
//       title: "Anonymous Voting",
//       desc: "Your vote is private while maintaining complete auditability",
//     },
//   ];

//   const stats = [
//     { value: "99.9%", label: "Uptime", color: "#22c55e", bg: "#f0fdf4", icon: <CheckCircle size={20} color="#22c55e" /> },
//     { value: "256-bit", label: "Encryption", color: "#5B6CF9", bg: "#eef2ff", icon: <Lock size={20} color="#5B6CF9" /> },
//     { value: "24/7", label: "Monitoring", color: "#a855f7", bg: "#faf5ff", icon: <Eye size={20} color="#a855f7" /> },
//     { value: "<1s", label: "Response", color: "#f97316", bg: "#fff7ed", icon: <CheckCircle size={20} color="#f97316" /> },
//   ];

//   return (
//     <section className="security-section">
//       <div className="security-left">
//         <h2 className="sec-title">Uncompromising Security</h2>
//         <p className="sec-desc">
//           Built with enterprise-grade security features to ensure your vote remains private, secure, and tamper-proof throughout the entire process.
//         </p>
//         <div className="sec-features">
//           {features.map((f, i) => (
//             <div className="sec-feature" key={i}>
//               <div className="sec-feature-icon" style={{ background: f.bg }}>{f.icon}</div>
//               <div>
//                 <h4>{f.title}</h4>
//                 <p>{f.desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="security-right">
//         <div className="sec-dashboard-card">
//           <h3>Security Dashboard</h3>
//           <p>Real-time security monitoring</p>
//           <div className="sec-stats-grid">
//             {stats.map((s, i) => (
//               <div className="sec-stat" key={i} style={{ background: s.bg }}>
//                 {s.icon}
//                 <span className="sec-stat-val" style={{ color: s.color }}>{s.value}</span>
//                 <span className="sec-stat-label">{s.label}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// // ─── CTA Section ─────────────────────────────────────────────────────────────
// function CTASection() {
//   const navigate = useNavigate();
//   return (
//     <section className="cta-section">
//       <h2>Ready to Make Your Voice Heard?</h2>
//       <p>Join thousands of citizens who trust VoteChain for secure, transparent, and verifiable elections.</p>
//       <div className="cta-buttons">
//         <button className="cta-btn-white" onClick={() => navigate("/register")}>
//           <UserPlus size={17} /> Register Now
//         </button>
//         <button className="cta-btn-outline" onClick={() => navigate("/login")}>
//           <LogIn size={17} /> Login to Vote
//         </button>
//       </div>
//       <p className="cta-note"><Info size={13} /> This is an academic demonstration. Not for actual elections.</p>
//     </section>
//   );
// }

// // ─── Dashboard (assembled page) ───────────────────────────────────────────────
// export default function Dashboard() {
//   return (
//     <div className="dashboard-page">
//       <HeroSection />
//       <HowItWorks />
//       <SecuritySection />
//       <CTASection />
//     </div>
//   );
// }



import HeroSection from "../components/layout/HeroSection";
import HowItWorks from "../components/layout/HowItWorks";
import SecuritySection from "../components/layout/SecuritySection";
import CTASection from "../components/layout/CTASection";
import "./Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <HeroSection />
      <HowItWorks />
      <SecuritySection />
      <CTASection />
    </div>
  );
}