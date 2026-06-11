import "./App.css";
import { Routes, Route } from "react-router-dom";
import PublicNavbar from "./components/anon/PublicNavbar";
import AuthNavbar from "./components/auth/AuthNavbar";
import Footer from "./components/Footer";
import BrowseSessionsPage from "./pages/anon/BrowseSessionsPage";
import SignupPage from "./pages/anon/SignupPage";
import LoginPage from "./pages/anon/LoginPage";

function App() {
  const isAuthenticated = false;

  return (
    <>
      {isAuthenticated ? <AuthNavbar /> : <PublicNavbar />}
      <Routes>
        <Route path="/sessions" element={<BrowseSessionsPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;