// import React from "react";

// const SecuritySection = () => {
//   return (
//     <section className="security">
//       <div className="left">
//         <h2>Uncompromising Security</h2>

//         <div className="points">
//           <p>🔷 Blockchain Technology</p>
//           <p>🟢 Identity Verification</p>
//           <p>🟣 Anonymous Voting</p>
//         </div>
//       </div>

//       <div className="security-card">
//         <div>99.9% Uptime</div>
//         <div>256-bit Encryption</div>
//         <div>24/7 Monitoring</div>
//         <div>&lt;1s Response</div>
//       </div>
//     </section>
//   );
// };

// export default SecuritySection;

import { Lock, Eye, CheckCircle } from "lucide-react";

const features = [
  {
    icon: <Lock size={18} color="white" />,
    bg: "#5B6CF9",
    title: "Blockchain Technology",
    desc: "Immutable ledger ensures votes cannot be altered or deleted",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
        <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
      </svg>
    ),
    bg: "#22c55e",
    title: "Identity Verification",
    desc: "Multi-layer authentication prevents fraud and duplicate voting",
  },
  {
    icon: <Eye size={18} color="white" />,
    bg: "#a855f7",
    title: "Anonymous Voting",
    desc: "Your vote is private while maintaining complete auditability",
  },
];

const stats = [
  { value: "99.9%", label: "Uptime",      color: "#22c55e", bg: "#f0fdf4", icon: <CheckCircle size={20} color="#22c55e" /> },
  { value: "256-bit", label: "Encryption", color: "#5B6CF9", bg: "#eef2ff", icon: <Lock size={20} color="#5B6CF9" /> },
  { value: "24/7",   label: "Monitoring", color: "#a855f7", bg: "#faf5ff", icon: <Eye size={20} color="#a855f7" /> },
  { value: "<1s",    label: "Response",   color: "#f97316", bg: "#fff7ed", icon: <CheckCircle size={20} color="#f97316" /> },
];

export default function SecuritySection() {
  return (
    <section className="security-section">
      <div className="security-left">
        <h2 className="sec-title">Uncompromising Security</h2>
        <p className="sec-desc">
          Built with enterprise-grade security features to ensure your vote remains private, secure,
          and tamper-proof throughout the entire process.
        </p>
        <div className="sec-features">
          {features.map((f, i) => (
            <div className="sec-feature" key={i}>
              <div className="sec-feature-icon" style={{ background: f.bg }}>{f.icon}</div>
              <div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="security-right">
        <div className="sec-dashboard-card">
          <h3>Security Dashboard</h3>
          <p>Real-time security monitoring</p>
          <div className="sec-stats-grid">
            {stats.map((s, i) => (
              <div className="sec-stat" key={i} style={{ background: s.bg }}>
                {s.icon}
                <span className="sec-stat-val" style={{ color: s.color }}>{s.value}</span>
                <span className="sec-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}