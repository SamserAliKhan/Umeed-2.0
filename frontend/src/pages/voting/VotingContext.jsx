import { createContext, useContext, useState } from "react";

const VotingContext = createContext(null);

export function VotingProvider({ children }) {
  const [votingActive, setVotingActive] = useState(false);
  const [candidates, setCandidates] = useState([
    { id: 1, name: "Robert Mitchell", party: "Democratic Party", partyShort: "Democrat", partyColor: "#3b82f6", partyBg: "#eff6ff", role: "Former Governor", education: "Harvard Law School", state: "California", bio: "Focused on healthcare reform, climate action, and economic equality. 25 years of public service experience.", image: "https://randomuser.me/api/portraits/men/52.jpg" },
    { id: 2, name: "Jennifer Adams",  party: "Republican Party", partyShort: "Republican", partyColor: "#ef4444", partyBg: "#fef2f2", role: "Senator", education: "Stanford University", state: "Texas", bio: "Advocates for fiscal responsibility, strong defense, and job creation. 18 years in the Senate.", image: "https://randomuser.me/api/portraits/women/44.jpg" },
    { id: 3, name: "David Chen",      party: "Independent",     partyShort: "Independent", partyColor: "#a855f7", partyBg: "#faf5ff", role: "Tech Entrepreneur", education: "MIT", state: "New York", bio: "Promotes innovation, education reform, and bipartisan cooperation.", image: "https://randomuser.me/api/portraits/men/36.jpg" },
    { id: 4, name: "Maria Rodriguez", party: "Green Party",     partyShort: "Green", partyColor: "#22c55e", partyBg: "#f0fdf4", role: "Environmental Activist", education: "Yale University", state: "Oregon", bio: "Champions environmental protection, renewable energy, and social justice.", image: "https://randomuser.me/api/portraits/women/68.jpg" },
  ]);

  return (
    <VotingContext.Provider value={{ votingActive, setVotingActive, candidates, setCandidates }}>
      {children}
    </VotingContext.Provider>
  );
}

export function useVoting() {
  return useContext(VotingContext);
}