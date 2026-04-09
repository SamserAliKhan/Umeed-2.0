// import AppRoutes from "./routes/AppRoutes.jsx";

// function App() {
//   return <AppRoutes />;
// }

// export default App;

import AppRoutes from "./routes/AppRoutes.jsx";
import { VotingProvider } from "./pages/voting/VotingContext";
import "./index.css";

export default function App() {
  return (
    <VotingProvider>
      <AppRoutes />
    </VotingProvider>
  );
}