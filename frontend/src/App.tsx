import "./App.css";
import { Routes, Route } from "react-router-dom";
import PublicNavbar from "./components/anon/PublicNavbar";
import Footer from "./components/Footer";
import BrowseSessionsPage from "./pages/anon/BrowseSessionsPage";
import SignupPage from "./pages/anon/SignupPage";
import LoginPage from "./pages/anon/LoginPage";
import Hero from "./components/landing/Hero";
import SignupPage from "./pages/SignupPage";
import Features from "./components/landing/Features";

function App() {
  return (
    <>
      <PublicNavbar />
      <Routes>
        <Route path="/sessions" element={<BrowseSessionsPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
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
      </Routes>
      <Footer />
    </>
  );
}

export default App;