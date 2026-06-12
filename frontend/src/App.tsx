import "./App.css";
import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import PublicNavbar from "./components/anon/PublicNavbar";
import AuthNavbar from "./components/auth/AuthNavbar";
import Footer from "./components/Footer";
import BrowseSessionsPage from "./pages/anon/BrowseSessionsPage";
import SignupPage from "./pages/anon/SignupPage";
import LoginPage from "./pages/anon/LoginPage";
import Hero from "./components/landing/Hero";
import Features from "./components/landing/Features";
import ProfilePage from "./pages/ProfilePage";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => {
        if (res.ok) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      })
      .catch(() => setIsAuthenticated(false));
  }, []);

  return (
    <>
      {isAuthenticated ? <AuthNavbar /> : <PublicNavbar />}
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
      </Routes>
      <Footer />
    </>
  );
}

export default App;
