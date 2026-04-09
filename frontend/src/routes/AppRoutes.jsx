// import { Routes, Route, useLocation } from "react-router-dom";
// import Navbar from "../components/layout/Navbar";
// import Footer from "../components/layout/Footer";
// import Dashboard from "../pages/Dashboard";
// import Login from "../pages/auth/Login";
// import Register from "../pages/auth/Register";
// import VerifyOTP from "../pages/auth/VerifyOTP";
// import FaceVerification from "../pages/auth/FaceVerification";
// import Voting from "../pages/voting/Voting";
// import VoteSuccess from "../pages/voting/VoteSuccess";

// const NO_FOOTER = [
//   "/login", "/verify-otp", "/register",
//   "/face-verification", "/voting", "/vote-success"
// ];

// export default function AppRoutes() {
//   const location = useLocation();
//   const hideFooter = NO_FOOTER.includes(location.pathname);

//   return (
//     <>
//       <Navbar />
//       <Routes>
//         <Route path="/"                  element={<Dashboard />} />
//         <Route path="/login"             element={<Login />} />
//         <Route path="/register"          element={<Register />} />
//         <Route path="/verify-otp"        element={<VerifyOTP />} />
//         <Route path="/face-verification" element={<FaceVerification />} />
//         <Route path="/voting"            element={<Voting />} />
//         <Route path="/vote-success"      element={<VoteSuccess />} />
//       </Routes>
//       {!hideFooter && <Footer />}
//     </>
//   );
// }

import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import VerifyOTP from "../pages/auth/VerifyOTP";
import FaceVerification from "../pages/auth/FaceVerification";
import Voting from "../pages/voting/Voting";
import VoteSuccess from "../pages/voting/VoteSuccess";
import AdminDashboard from "../pages/admin/AdminDashboard";

const NO_NAVBAR_FOOTER = ["/admin"];
const NO_FOOTER = ["/login", "/verify-otp", "/register", "/face-verification", "/voting", "/vote-success"];

export default function AppRoutes() {
  const location = useLocation();
  const isAdmin    = NO_NAVBAR_FOOTER.includes(location.pathname);
  const hideFooter = NO_FOOTER.includes(location.pathname);

  return (
    <>
      {!isAdmin && <Navbar />}
      <Routes>
        <Route path="/"                  element={<Dashboard />} />
        <Route path="/login"             element={<Login />} />
        <Route path="/register"          element={<Register />} />
        <Route path="/verify-otp"        element={<VerifyOTP />} />
        <Route path="/face-verification" element={<FaceVerification />} />
        <Route path="/voting"            element={<Voting />} />
        <Route path="/vote-success"      element={<VoteSuccess />} />
        <Route path="/admin"             element={<AdminDashboard />} />
      </Routes>
      {!isAdmin && !hideFooter && <Footer />}
    </>
  );
}