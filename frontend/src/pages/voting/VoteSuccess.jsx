import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle, Download, Search, Home, Copy, Clock, Shield, Lock, Bell } from "lucide-react";
import { useState } from "react";
import "./Voting.css";

const NEXT_STEPS = [
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    bg: "#5B6CF9",
    title: "Track Your Vote",
    desc: "Use your transaction hash to verify your vote was recorded correctly on the blockchain explorer.",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
    bg: "#22c55e",
    title: "Real-time Results",
    desc: "Election results are updated in real-time as votes are cast and confirmed on the blockchain.",
  },
  {
    icon: <Bell size={20} color="white" />,
    bg: "#a855f7",
    title: "Election Updates",
    desc: "You'll receive notifications about election milestones and final certified results.",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><polyline points="9 15 12 18 15 15"/><line x1="12" y1="12" x2="12" y2="18"/></svg>,
    bg: "#f97316",
    title: "Vote Certificate",
    desc: "Download your official vote certificate as proof of participation in this election.",
  },
];

export default function VoteSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const TX_HASH = location.state?.txHash || "N/A";
  const candidate = location.state?.candidate;
  const [copied, setCopied] = useState(false);

  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const timeStr = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }) + " UTC";

  const handleCopy = () => {
    navigator.clipboard.writeText(TX_HASH);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="vs-page">
      {/* Success hero */}
      <div className="vs-hero">
        <div className="vs-check-circle">
          <CheckCircle size={48} color="white" strokeWidth={2.5} />
        </div>
        <h1>Vote Successfully Cast!</h1>
        <p>Your vote has been recorded on the blockchain and cannot be altered</p>

        {candidate && (
          <div className="vs-voted-for">
            <img src={candidate.image} alt={candidate.name} className="vs-cand-img" />
            <div>
              <p className="vs-voted-label">You voted for</p>
              <h3>{candidate.name}</h3>
              <p className="vs-cand-party" style={{ color: candidate.partyColor }}>{candidate.party}</p>
            </div>
          </div>
        )}
      </div>

      <div className="vs-content">
        {/* Blockchain Transaction card */}
        <div className="vs-section-card">
          <div className="vs-section-header">
            <div className="vs-section-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
              </svg>
            </div>
            <h2>Blockchain Transaction</h2>
          </div>

          <div className="vs-tx-grid">
            {/* Hash */}
            <div className="vs-tx-box">
              <div className="vs-tx-box-header">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5B6CF9" strokeWidth="2">
                  <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                  <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                </svg>
                <span>Transaction Hash</span>
              </div>
              <div className="vs-hash-value">{TX_HASH}</div>
              <button className="vs-copy-btn" onClick={handleCopy}>
                <Copy size={13} /> {copied ? "Copied!" : "Copy Transaction Hash"}
              </button>
            </div>

            {/* Time */}
            <div className="vs-tx-box">
              <div className="vs-tx-box-header">
                <Clock size={14} color="#22c55e" />
                <span>Transaction Time</span>
              </div>
              <div className="vs-tx-date">{dateStr}</div>
              <div className="vs-tx-time">{timeStr}</div>
              <div className="vs-confirmed">
                <CheckCircle size={13} color="#22c55e" /> Confirmed in 3 blocks
              </div>
            </div>
          </div>

          {/* Vote Verification */}
          <div className="vs-verification">
            <div className="vs-ver-header">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
              </svg>
              <span>Vote Verification</span>
            </div>
            <div className="vs-ver-grid">
              <div className="vs-ver-item green-bg">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
                  <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
                  <polyline points="16 11 18 13 22 9"/>
                </svg>
                <strong>Identity Verified</strong>
                <span>Biometric confirmed</span>
              </div>
              <div className="vs-ver-item blue-bg">
                <Lock size={22} color="#5B6CF9" />
                <strong>Vote Encrypted</strong>
                <span>256-bit security</span>
              </div>
              <div className="vs-ver-item purple-bg">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2">
                  <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                  <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                </svg>
                <strong>Blockchain Stored</strong>
                <span>Immutable record</span>
              </div>
            </div>
          </div>
        </div>

        {/* What happens next */}
        <div className="vs-next-section">
          <h2>What happens next?</h2>
          <div className="vs-next-grid">
            {NEXT_STEPS.map((s, i) => (
              <div className="vs-next-item" key={i}>
                <div className="vs-next-icon" style={{ background: s.bg }}>{s.icon}</div>
                <div>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="vs-actions">
          <button className="vs-btn-download">
            <Download size={17} /> Download Certificate
          </button>
          <button className="vs-btn-blockchain">
            <Search size={17} /> View on Blockchain
          </button>
          <button className="vs-btn-home" onClick={() => navigate("/")}>
            <Home size={17} /> Return Home
          </button>
        </div>
      </div>
    </div>
  );
}