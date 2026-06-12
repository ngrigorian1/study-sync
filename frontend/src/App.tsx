import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import PublicNavbar from "./components/anon/PublicNavbar";
import AuthNavbar from "./components/auth/AuthNavbar";
import Footer from "./components/Footer";
import BrowseSessionsPage from "./pages/anon/BrowseSessionsPage";
import SignupPage from "./pages/anon/SignupPage";
import LoginPage from "./pages/anon/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import Hero from "./components/landing/Hero";
import Features from "./components/landing/Features";
import ProfilePage from "./pages/ProfilePage";
import { getMe, type AuthUser } from "./api/auth";
import { getToken, clearAuth } from "./auth/storage";

function App() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const location = useLocation();

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setUser(null);
      return;
    }
    getMe(token)
      .then((data) => setUser(data))
      .catch(() => {
        clearAuth();
        setUser(null);
      });
  }, [location.pathname]);

  return (
    <div className="flex min-h-svh flex-col">
      {user ? <AuthNavbar user={user} /> : <PublicNavbar />}
      <main className="flex-1">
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
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile/:userId" element={<ProfilePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;