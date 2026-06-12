import "./App.css";
import { Routes, Route } from "react-router-dom";
import PublicNavbar from "./components/anon/PublicNavbar";
import Footer from "./components/Footer";
import BrowseSessionsPage from "./pages/anon/BrowseSessionsPage";
import SignupPage from "./pages/anon/SignupPage";
import LoginPage from "./pages/anon/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import Hero from "./components/landing/Hero";
import Features from "./components/landing/Features";
import ProfilePage from "./pages/ProfilePage";

function App() {
  return (
    <>
      <PublicNavbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Features />
            </>
          }
        />
        <Route path="/sessions" element={<BrowseSessionsPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/profile/:userId" element={<ProfilePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;