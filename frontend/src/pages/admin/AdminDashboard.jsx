import { useState, useEffect } from "react";
import { useVoting } from "../voting/VotingContext";
import { useNavigate } from "react-router-dom";
import {
  Shield, Users, Play, Square, Plus, Trash2,
  Edit3, CheckCircle, AlertTriangle, BarChart2,
  LogOut, UserPlus, Flag, Clock, Eye, Lock, X, Save
} from "lucide-react";
import "./AdminDashboard.css";

import { loadBlockchain } from "../../utils/blockchain.js";

// ── Initial candidates (same as Voting page) ──
// const INITIAL_CANDIDATES = [
//   { id: 1, name: "Robert Mitchell", party: "Democratic Party", partyShort: "Democrat", partyColor: "#3b82f6", role: "Former Governor", education: "Harvard Law School", state: "California", bio: "Focused on healthcare reform, climate action, and economic equality.", image: "https://randomuser.me/api/portraits/men/52.jpg" },
//   { id: 2, name: "Jennifer Adams",  party: "Republican Party", partyShort: "Republican", partyColor: "#ef4444", role: "Senator", education: "Stanford University", state: "Texas", bio: "Advocates for fiscal responsibility, strong defense, and job creation.", image: "https://randomuser.me/api/portraits/women/44.jpg" },
//   { id: 3, name: "David Chen",      party: "Independent",     partyShort: "Independent", partyColor: "#a855f7", role: "Tech Entrepreneur", education: "MIT", state: "New York", bio: "Promotes innovation, education reform, and bipartisan cooperation.", image: "https://randomuser.me/api/portraits/men/36.jpg" },
//   { id: 4, name: "Maria Rodriguez", party: "Green Party",     partyShort: "Green", partyColor: "#22c55e", role: "Environmental Activist", education: "Yale University", state: "Oregon", bio: "Champions environmental protection and social justice.", image: "https://randomuser.me/api/portraits/women/68.jpg" },
// ];

const EMPTY_FORM = { name: "", party: "", partyShort: "", partyColor: "#5B6CF9", role: "", education: "", state: "", bio: "", image: "" };

// ── Stat Card ─────────────────────────────────
function StatCard({ icon, label, value, sub, color }) {
  return (
    <div className="adm-stat-card">
      <div className="adm-stat-icon" style={{ background: color }}>{icon}</div>
      <div>
        <p className="adm-stat-label">{label}</p>
        <h3 className="adm-stat-value">{value}</h3>
        {sub && <p className="adm-stat-sub">{sub}</p>}
      </div>
    </div>
  );
}

// ── Add / Edit Modal ──────────────────────────
function CandidateModal({ initial, onSave, onClose }) {
  const [form, setForm] = useState(initial || EMPTY_FORM);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const valid = form.name && form.party && form.role && form.state;

  return (
    <div className="adm-modal-overlay">
      <div className="adm-modal">
        <div className="adm-modal-header">
          <h3>{initial ? "Edit Candidate" : "Add New Candidate"}</h3>
          <button className="adm-modal-close" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="adm-modal-body">
          <div className="adm-form-grid">
            <div className="adm-form-group">
              <label>Full Name *</label>
              <input value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. John Smith" />
            </div>
            <div className="adm-form-group">
              <label>Party Name *</label>
              <input value={form.party} onChange={e => set("party", e.target.value)} placeholder="e.g. Democratic Party" />
            </div>
            <div className="adm-form-group">
              <label>Party Short Name *</label>
              <input value={form.partyShort} onChange={e => set("partyShort", e.target.value)} placeholder="e.g. Democrat" />
            </div>
            <div className="adm-form-group">
              <label>Party Color</label>
              <div className="adm-color-row">
                <input type="color" value={form.partyColor} onChange={e => set("partyColor", e.target.value)} className="adm-color-picker" />
                <input value={form.partyColor} onChange={e => set("partyColor", e.target.value)} placeholder="#5B6CF9" />
              </div>
            </div>
            <div className="adm-form-group">
              <label>Role / Position *</label>
              <input value={form.role} onChange={e => set("role", e.target.value)} placeholder="e.g. Senator" />
            </div>
            <div className="adm-form-group">
              <label>Education</label>
              <input value={form.education} onChange={e => set("education", e.target.value)} placeholder="e.g. Harvard Law School" />
            </div>
            <div className="adm-form-group">
              <label>State *</label>
              <input value={form.state} onChange={e => set("state", e.target.value)} placeholder="e.g. California" />
            </div>
            <div className="adm-form-group">
              <label>Photo URL</label>
              <input value={form.image} onChange={e => set("image", e.target.value)} placeholder="https://..." />
            </div>
          </div>
          <div className="adm-form-group full">
            <label>Bio</label>
            <textarea value={form.bio} onChange={e => set("bio", e.target.value)} placeholder="Brief candidate biography..." rows={3} />
          </div>
        </div>
        <div className="adm-modal-footer">
          <button className="adm-btn-cancel" onClick={onClose}>Cancel</button>
          <button className="adm-btn-save" onClick={() => onSave(form)} disabled={!valid}>
            <Save size={15} /> {initial ? "Save Changes" : "Add Candidate"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Confirm Dialog ────────────────────────────
function ConfirmDialog({ message, onConfirm, onCancel, danger }) {
  return (
    <div className="adm-modal-overlay">
      <div className="adm-confirm">
        <div className={`adm-confirm-icon ${danger ? "danger" : "success"}`}>
          {danger ? <AlertTriangle size={28} /> : <Play size={28} />}
        </div>
        <p>{message}</p>
        <div className="adm-confirm-actions">
          <button className="adm-btn-cancel" onClick={onCancel}>Cancel</button>
          <button className={danger ? "adm-btn-danger" : "adm-btn-start"} onClick={onConfirm}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Admin Dashboard ──────────────────────
export default function AdminDashboard() {
  const navigate = useNavigate();
  const { votingActive, setVotingActive, candidates, setCandidates } = useVoting();
  
  const [showAdd, setShowAdd]         = useState(false);
  const [editTarget, setEditTarget]   = useState(null);
  const [aadhaarInput, setAadhaarInput] = useState("");
  const [confirmVoting, setConfirmV]  = useState(false);
  const [confirmDelete, setConfirmD]  = useState(null);
  const [toast, setToast]             = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("candidateDetails")) || [];
    setCandidates(stored);
  }, []);

  // const handleAdd = async (form) => {
  //   try {
  //     const { contract, accounts } = await loadBlockchain();

  //     // ✅ store name in blockchain
  //     await contract.methods
  //       .addCandidate(form.name)
  //       .send({ from: accounts[0] });

  //     // ✅ store full data in localStorage
  //     const existing = JSON.parse(localStorage.getItem("candidateDetails")) || [];

  //     const updated = [...existing, { ...form, id: Date.now() }];

  //     localStorage.setItem("candidateDetails", JSON.stringify(updated));

  //     // UI update
  //     setCandidates(prev => [...prev, { ...form, id: Date.now() }]);

  //     setShowAdd(false);
  //     showToast(`${form.name} added successfully ✅`);

  //   } catch (err) {
  //     console.error(err);
  //     alert("Blockchain error while adding candidate");
  //   }
  // };

  const handleAdd = async (form) => {
    try {
      const { contract, accounts } = await loadBlockchain();

      // store in blockchain
      await contract.methods
        .addCandidate(form.name)
        .send({ from: accounts[0] });

      // store in localStorage
      const existing = JSON.parse(localStorage.getItem("candidateDetails")) || [];

      const newCandidate = { ...form, id: Date.now() };

      const updated = [...existing, newCandidate];

      localStorage.setItem("candidateDetails", JSON.stringify(updated));

      // update UI
      setCandidates(updated);

      setShowAdd(false);
      showToast(`${form.name} added successfully ✅`);

    } catch (err) {
      console.error(err);
      alert("Blockchain error while adding candidate");
    }
  };

  const registerVoter = async (aadhaar) => {
    try {
      const { contract, accounts } = await loadBlockchain();

      const buffer = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(aadhaar)
      );

      const hash =
        "0x" +
        Array.from(new Uint8Array(buffer))
          .map(b => b.toString(16).padStart(2, "0"))
          .join("");

      await contract.methods
        .registerVoter(hash)
        .send({ from: accounts[0] });

      showToast("Voter registered on blockchain ✅");

    } catch (err) {
      console.error(err);
      alert("Failed to register voter");
    }
  };

  const handleEdit = (form) => {
    setCandidates(prev => prev.map(c => c.id === editTarget.id ? { ...form, id: c.id } : c));
    setEditTarget(null);
    showToast(`${form.name} updated successfully.`);
  };

  const handleDelete = (id) => {
    setCandidates(prev => prev.filter(c => c.id !== id));
    setConfirmD(null);
    showToast("Candidate removed.", "warning");
  };

//   const toggleVoting = () => {
//     setVotingActive(v => !v);
//     setConfirmV(false);
//     showToast(votingActive ? "Voting has been stopped." : "Voting is now LIVE!", votingActive ? "warning" : "success");
//   };
const toggleVoting = async () => {
  try {
    const { contract, accounts } = await loadBlockchain();

    if (votingActive) {
      await contract.methods.closeVoting().send({ from: accounts[0] });
      localStorage.setItem("votingActive", "false");
    } else {
      localStorage.setItem("votingActive", "true");
    }

    setVotingActive(prev => !prev);

  } catch (err) {
    console.error(err);
    alert("Blockchain error");
  }

  setConfirmV(false);
};

  return (
    <div className="adm-page">
      {/* Sidebar */}
      <aside className="adm-sidebar">
        <div className="adm-sidebar-brand">
          <div className="brand-icon small">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
            </svg>
          </div>
          <div>
            <span className="adm-brand-name">VoteChain</span>
            <span className="adm-brand-sub">Admin Panel</span>
          </div>
        </div>

        <nav className="adm-nav">
          <div className="adm-nav-item active"><BarChart2 size={17} /> Overview</div>
          <div className="adm-nav-item"><Users size={17} /> Candidates</div>
          <div className="adm-nav-item"><Flag size={17} /> Elections</div>
          <div className="adm-nav-item"><Eye size={17} /> Audit Log</div>
          <div className="adm-nav-item"><Lock size={17} /> Security</div>
        </nav>

        <div className="adm-sidebar-bottom">
          <div className={`adm-voting-badge ${votingActive ? "badge-live" : "badge-off"}`}>
            <span className={votingActive ? "pulse-dot" : "off-dot"} />
            {votingActive ? "Voting LIVE" : "Voting Stopped"}
          </div>
          <button className="adm-logout" onClick={() => navigate("/")}>
            <LogOut size={15} /> Back to Site
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="adm-main">
        {/* Top bar */}
        <header className="adm-topbar">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage candidates and control the election</p>
          </div>
          <div className="adm-topbar-actions">
            <button className="adm-btn-add" onClick={() => setShowAdd(true)}>
              <Plus size={16} /> Add Candidate
            </button>
            <button
              className={`adm-btn-voting ${votingActive ? "btn-stop" : "btn-start"}`}
              onClick={() => setConfirmV(true)}
            >
              {votingActive ? <><Square size={16} /> Stop Voting</> : <><Play size={16} /> Start Voting</>}
            </button>
          </div>
        </header>

        {/* Voting status banner */}
        <div className={`adm-status-banner ${votingActive ? "banner-live" : "banner-off"}`}>
          <div className="adm-status-left">
            {votingActive
              ? <><span className="pulse-dot large" /><strong>Voting is currently LIVE</strong><span>Registered voters can cast their votes now.</span></>
              : <><AlertTriangle size={18} /><strong>Voting has not started</strong><span>Click "Start Voting" to open the polls.</span></>
            }
          </div>
          {votingActive && (
            <div className="adm-status-right">
              <Clock size={14} /> Started just now
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="adm-stats-grid">
          <StatCard icon={<Users size={20} color="white" />}      color="#5B6CF9" label="Total Candidates" value={candidates.length} sub="Active in election" />
          <StatCard icon={<BarChart2 size={20} color="white" />}  color="#22c55e" label="Votes Cast"        value="8,392"            sub="As of today" />
          <StatCard icon={<UserPlus size={20} color="white" />}   color="#f59e0b" label="Registered Voters" value="12,847"          sub="Verified accounts" />
          <StatCard icon={<Flag size={20} color="white" />}       color={votingActive ? "#22c55e" : "#94a3b8"} label="Election Status" value={votingActive ? "Live" : "Not Started"} sub={votingActive ? "Polls are open" : "Awaiting start"} />
        </div>

        {/* Candidates section */}
        <section className="adm-section">
          <div className="adm-section-header">
            <div>
              <h2>Candidates <span className="adm-count">{candidates.length}</span></h2>
              <p>Manage who appears on the voting ballot</p>
            </div>
            <button className="adm-btn-add-sm" onClick={() => setShowAdd(true)}>
              <Plus size={15} /> Add Candidate
            </button>
          </div>

          {candidates.length === 0 ? (
            <div className="adm-empty">
              <UserPlus size={40} color="#cbd5e1" />
              <p>No candidates yet. Add your first candidate.</p>
              <button className="adm-btn-add" onClick={() => setShowAdd(true)}>
                <Plus size={15} /> Add Candidate
              </button>
            </div>
          ) : (
            <div className="adm-candidates-grid">
              {candidates.map(c => (
                <div className="adm-candidate-card" key={c.id}>
                  <div className="adm-card-top">
                    <img
                      src={c.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(c.name)}&background=5B6CF9&color=fff`}
                      alt={c.name}
                      className="adm-cand-img"
                    />
                    <div className="adm-cand-info">
                      <div className="adm-cand-name-row">
                        <h4>{c.name}</h4>
                        <span className="adm-party-badge" style={{ color: c.partyColor, background: c.partyColor + "18" }}>
                          {c.partyShort}
                        </span>
                      </div>
                      <p className="adm-cand-party">{c.party}</p>
                      <p className="adm-cand-meta">{c.role} · {c.state}</p>
                      <p className="adm-cand-bio">{c.bio}</p>
                    </div>
                  </div>
                  <div className="adm-card-actions">
                    <button className="adm-edit-btn" onClick={() => setEditTarget(c)}>
                      <Edit3 size={14} /> Edit
                    </button>
                    <button className="adm-delete-btn" onClick={() => setConfirmD(c.id)}>
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Quick actions */}
        <section className="adm-quick-actions">
          <h2>Quick Actions</h2>
          <div className="adm-qa-grid">
            <div className="adm-qa-card" onClick={() => setShowAdd(true)}>
              <div className="adm-qa-icon blue"><UserPlus size={22} color="white" /></div>
              <h4>Add Candidate</h4>
              <p>Register a new candidate to the ballot</p>
              
            </div>
            <div className="adm-qa-card">
              <div className="adm-qa-icon blue">
                <UserPlus size={22} color="white" />
              </div>
              <h4>Register Voter</h4>
              <p>Register voter using Aadhaar</p>
              <input
                type="text"
                placeholder="Enter Aadhaar"
                onChange={(e) => setAadhaarInput(e.target.value)}
              />
              <button onClick={() => registerVoter(aadhaarInput)}>
                Register
              </button>
            </div>
            <div className={`adm-qa-card ${votingActive ? "qa-danger" : "qa-success"}`} onClick={() => setConfirmV(true)}>
              <div className={`adm-qa-icon ${votingActive ? "red" : "green"}`}>
                {votingActive ? <Square size={22} color="white" /> : <Play size={22} color="white" />}
              </div>
              <h4>{votingActive ? "Stop Election" : "Start Election"}</h4>
              <p>{votingActive ? "Close polls and stop accepting votes" : "Open polls and allow voters to cast ballots"}</p>
            </div>
            <div className="adm-qa-card">
              <div className="adm-qa-icon purple"><BarChart2 size={22} color="white" /></div>
              <h4>View Results</h4>
              <p>See real-time vote tallies and analytics</p>
            </div>
            <div className="adm-qa-card">
              <div className="adm-qa-icon orange"><Eye size={22} color="white" /></div>
              <h4>Audit Log</h4>
              <p>Review all blockchain-recorded transactions</p>
            </div>
          </div>
        </section>
      </main>

      {/* Modals */}
      {showAdd    && <CandidateModal onSave={handleAdd}  onClose={() => setShowAdd(false)} />}
      {editTarget && <CandidateModal initial={editTarget} onSave={handleEdit} onClose={() => setEditTarget(null)} />}

      {confirmVoting && (
        <ConfirmDialog
          message={votingActive
            ? "Are you sure you want to STOP voting? No more votes will be accepted."
            : `Start voting with ${candidates.length} candidate${candidates.length !== 1 ? "s" : ""}? Voters will be able to cast their ballots immediately.`}
          danger={votingActive}
          onConfirm={toggleVoting}
          onCancel={() => setConfirmV(false)}
        />
      )}

      {confirmDelete && (
        <ConfirmDialog
          message="Remove this candidate from the ballot? This cannot be undone."
          danger
          onConfirm={() => handleDelete(confirmDelete)}
          onCancel={() => setConfirmD(null)}
        />
      )}

      {/* Toast */}
      {toast && (
        <div className={`adm-toast ${toast.type === "warning" ? "toast-warning" : "toast-success"}`}>
          {toast.type === "warning" ? <AlertTriangle size={15} /> : <CheckCircle size={15} />}
          {toast.msg}
        </div>
      )}
    </div>
  );
}