// import React from "react";
// import { useNavigate } from "react-router-dom";

// const CTASection = () => {
//   const navigate = useNavigate();

//   return (
//     <section className="cta">
//       <h2>Ready to Make Your Voice Heard?</h2>
//       <p>Join thousands of voters</p>

//       <div>
//         <button onClick={() => navigate("/register")}>
//           Register Now
//         </button>

//         <button onClick={() => navigate("/login")}>
//           Login to Vote
//         </button>
//       </div>
//     </section>
//   );
// };

// export default CTASection;

import { useNavigate } from "react-router-dom";
import { UserPlus, LogIn, Info } from "lucide-react";

export default function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="cta-section">
      <h2>Ready to Make Your Voice Heard?</h2>
      <p>Join thousands of citizens who trust VoteChain for secure, transparent, and verifiable elections.</p>
      <div className="cta-buttons">
        <button className="cta-btn-white" onClick={() => navigate("/register")}>
          <UserPlus size={17} /> Register Now
        </button>
        <button className="cta-btn-outline" onClick={() => navigate("/login")}>
          <LogIn size={17} /> Login to Vote
        </button>
      </div>
      <p className="cta-note"><Info size={13} /> This is an academic demonstration. Not for actual elections.</p>
    </section>
  );
}