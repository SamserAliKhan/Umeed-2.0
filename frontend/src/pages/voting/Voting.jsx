import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, Info, CheckCircle, Shield, Lock } from "lucide-react";
import { useVoting } from "./VotingContext";
import "./Voting.css";
import { loadBlockchain, getCandidates  } from "../../utils/blockchain";
import sha256 from "crypto-js/sha256";


// const candidateDetails = {
//   "Robert Mitchell": {
//     image: "https://randomuser.me/api/portraits/men/52.jpg",
//     party: "Democratic Party",
//     partyShort: "Democrat",
//     partyColor: "#3b82f6",
//     role: "Former Governor",
//     education: "Harvard Law School",
//     state: "California",
//     bio: "Focused on healthcare reform and economic equality.",
//   },
//   "Jennifer Adams": {
//     image: "https://randomuser.me/api/portraits/women/44.jpg",
//     party: "Republican Party",
//     partyShort: "Republican",
//     partyColor: "#ef4444",
//     role: "Senator",
//     education: "Stanford University",
//     state: "Texas",
//     bio: "Focus on economy and national security.",
//   },
//   "David Chen": {
//     image: "https://randomuser.me/api/portraits/men/36.jpg",
//     party: "Independent",
//     partyShort: "Independent",
//     partyColor: "#a855f7",
//     role: "Entrepreneur",
//     education: "MIT",
//     state: "New York",
//     bio: "Innovation and education reform.",
//   },
//   "Maria Rodriguez": {
//     image: "https://randomuser.me/api/portraits/women/68.jpg",
//     party: "Green Party",
//     partyShort: "Green",
//     partyColor: "#22c55e",
//     role: "Activist",
//     education: "Yale University",
//     state: "Oregon",
//     bio: "Environmental protection and sustainability.",
//   },
// };

const INSTRUCTIONS = [
  "Review all candidates carefully before making your selection",
  "You can only vote once - your choice is final",
  "Your vote will be recorded on the blockchain immediately",
  "You will receive a transaction hash for verification",
];

const FEATURES = [
  { icon: <Shield size={20} color="white" />,     bg: "#5B6CF9", title: "Secure & Private",      desc: "Your vote is encrypted and anonymized on the blockchain" },
  { icon: <CheckCircle size={20} color="white" />, bg: "#22c55e", title: "Instant Verification", desc: "Receive immediate confirmation with transaction hash" },
  { icon: <Lock size={20} color="white" />,        bg: "#a855f7", title: "Immutable Record",      desc: "Your vote cannot be changed or deleted once cast" },
];

function useCountdown(seconds) {
  const [time, setTime] = useState(seconds);
  useEffect(() => {
    const t = setInterval(() => setTime(s => s > 0 ? s - 1 : 0), 1000);
    return () => clearInterval(t);
  }, []);
  const h = String(Math.floor(time / 3600)).padStart(2, "0");
  const m = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
  const s = String(time % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function CandidateCard({ candidate, onVote }) {
  return (
    <div className="candidate-card">
      <div className="candidate-card-top">
        <img src={candidate.image} alt={candidate.name} className="candidate-img" />
        <div className="candidate-info">
          <div className="candidate-name-row">
            <h3>{candidate.name}</h3>
            <span className="party-badge" style={{ color: candidate.partyColor, background: candidate.partyBg || candidate.partyColor + "18" }}>
              🏳️ {candidate.partyShort}
            </span>
          </div>
          <p className="candidate-party">{candidate.party}</p>
          <div className="candidate-meta">
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>{candidate.role}</span>
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>{candidate.education}</span>
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>{candidate.state}</span>
          </div>
          <p className="candidate-bio">{candidate.bio}</p>
        </div>
      </div>
      <button className="vote-btn" onClick={() => onVote(candidate)}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2">
          <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
        </svg>
        Vote for {candidate.name}
      </button>
    </div>
  );
}

function VoteModal({ candidate, onConfirm, onCancel, loading }) {
  const voterId = "VT-2026-" + Math.floor(1000 + Math.random() * 9000);
  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-warn-icon-wrap">
          <div className="modal-warn-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2.2">
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
          </div>
        </div>
        <h3 className="modal-title">Confirm Your Vote</h3>
        <p className="modal-subtitle">This action cannot be undone</p>
        <div className="modal-divider" />
        <div className="modal-candidate-info">
          <p className="modal-voting-for">You are voting for:</p>
          <h4 className="modal-cand-name">{candidate.name}</h4>
          <p className="modal-cand-party" style={{ color: candidate.partyColor }}>{candidate.party}</p>
        </div>
        <div className="modal-meta">
          <div className="modal-meta-row"><span>Election:</span><strong>2026 General Election</strong></div>
          <div className="modal-meta-row"><span>Position:</span><strong>President</strong></div>
          <div className="modal-meta-row"><span>Voter ID:</span><strong>{voterId}</strong></div>
        </div>
        <div className="modal-notice">
          <Info size={14} color="#5B6CF9" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>Important Notice:</strong>
            <ul>
              <li>Your vote will be permanently recorded on the blockchain</li>
              <li>You cannot change your vote after confirmation</li>
              <li>You will receive a transaction hash for verification</li>
            </ul>
          </div>
        </div>
        <div className="modal-actions">
          <button className="modal-cancel-btn" onClick={onCancel} disabled={loading}>✕ Cancel</button>
          <button className="modal-confirm-btn" onClick={onConfirm} disabled={loading}>
            {loading ? <span className="btn-spinner" /> : "✓"}
            {loading ? "Recording..." : "Confirm Vote"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Voting Not Started screen ──────────────────
function VotingNotStarted() {
  const navigate = useNavigate();
  return (
    <div className="vns-page">
      <div className="vns-card">
        <div className="vns-icon">
          <Clock size={48} color="#5B6CF9" />
        </div>
        <h2>Voting Has Not Started Yet</h2>
        <p>The election polls are currently closed. Please check back later or contact the election administrator.</p>
        <div className="vns-status">
          <span className="vns-dot" />
          <span>Polls are closed — awaiting administrator to open voting</span>
        </div>
        <button className="vns-home-btn" onClick={() => navigate("/")}>
          Return to Home
        </button>
      </div>
    </div>
  );
}

export default function Voting() {
  const navigate = useNavigate();
  const { votingActive } = useVoting();
  const [blockchainCandidates, setBlockchainCandidates] = useState([]);

  const [localDetails, setLocalDetails] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("candidateDetails")) || [];
    setLocalDetails(stored);
  }, []);

// ✅ sync with localStorage
  const [isVotingActive, setIsVotingActive] = useState(votingActive);

  useEffect(() => {
    const check = () => {
      const stored = localStorage.getItem("votingActive") === "true";
      setIsVotingActive(stored);
    };

    check();

    const interval = setInterval(check, 1000); // auto sync
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const load = async () => {
      const data = await getCandidates();
      setBlockchainCandidates(data);
    };

    load();
  }, []);


  const countdown = useCountdown(85510);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isVotingActive) return <VotingNotStarted />;

  const handleConfirm = async () => {
    try {
      setLoading(true);

      const { contract, accounts } = await loadBlockchain();

      const aadhaar = "999999999000"; // later from input
      const hash = "0x" + sha256(aadhaar).toString();

      const receipt = await contract.methods
        .castVote(hash, selected.id - 1)
        .send({ from: accounts[0] });

      setLoading(false);

      navigate("/vote-success", {
        state: {
          candidate: selected,
          txHash: receipt.transactionHash,
        },
      });

    } catch (err) {
      console.error(err);
      setLoading(false);
      alert("Transaction failed");
    }
  };

  return (
    <div className="voting-page">
      <div className="voting-hero">
        <div className="voting-hero-left">
          <h1>2026 General Election</h1>
          <p>Select your preferred candidate to cast your vote</p>
        </div>
        <div className="voting-timer-card">
          <span className="timer-label">Time Remaining</span>
          <span className="timer-value"><Clock size={18} /> {countdown}</span>
        </div>
      </div>

      <div className="voting-content">
        <div className="voting-instructions">
          <div className="vi-icon"><Info size={18} color="white" /></div>
          <div>
            <strong>Voting Instructions</strong>
            <ul>
              {INSTRUCTIONS.map((ins, i) => (
                <li key={i}><CheckCircle size={14} className="vi-check" /> {ins}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="candidates-section">
          <h2>Presidential Candidates</h2>
          <p>Select one candidate to cast your vote</p>
          <div className="candidates-grid">
              {/* {blockchainCandidates.map(c => {
                const extra = candidateDetails[c.name] || {};

                return (
                  <CandidateCard
                    key={c.id}
                    candidate={{
                      ...c,
                      image: extra.image || "https://via.placeholder.com/150",
                      party: extra.party || "Independent",
                      partyShort: extra.partyShort || "IND",
                      partyColor: extra.partyColor || "#5B6CF9",
                      role: extra.role || "Candidate",
                      education: extra.education || "N/A",
                      state: extra.state || "N/A",
                      bio: extra.bio || "Blockchain registered candidate",
                    }}
                    onVote={setSelected}
                  />
                );
              })} */}

              {blockchainCandidates.map(c => {
                const extra = localDetails.find(item => item.name === c.name);

                return (
                  <CandidateCard
                    key={c.id}
                    // candidate={{
                    //   ...c,

                    //   // ✅ ONLY ADMIN DATA
                    //   image: extra?.image,
                    //   party: extra?.party,
                    //   partyShort: extra?.partyShort,
                    //   partyColor: extra?.partyColor,
                    //   role: extra?.role,
                    //   education: extra?.education,
                    //   state: extra?.state,
                    //   bio: extra?.bio,
                    // }}
                    candidate={{
                      ...c,
                      image: extra?.image || `https://ui-avatars.com/api/?name=${c.name}`,
                      party: extra?.party || "Independent",
                      partyShort: extra?.partyShort || "IND",
                      partyColor: extra?.partyColor || "#5B6CF9",
                      role: extra?.role || "Candidate",
                      education: extra?.education || "N/A",
                      state: extra?.state || "N/A",
                      bio: extra?.bio || "Blockchain candidate",
                    }}
                    onVote={setSelected}
                  />
                );
              })}
          </div>
        </div>

        <div className="voting-features">
          {FEATURES.map((f, i) => (
            <div className="voting-feature" key={i}>
              <div className="vf-icon" style={{ background: f.bg }}>{f.icon}</div>
              <div><h4>{f.title}</h4><p>{f.desc}</p></div>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <VoteModal
          candidate={selected}
          onConfirm={handleConfirm}
          onCancel={() => setSelected(null)}
          loading={loading}
        />
      )}
    </div>
  );
}