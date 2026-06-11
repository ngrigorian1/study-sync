import "./App.css";
import { Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import BrowseSessionsPage from "./pages/anon/BrowseSessionsPage";
import SignupPage from "./pages/anon/SignupPage";
import LoginPage from "./pages/anon/LoginPage";
import AuthNavbar from "./components/auth/AuthNavbar";

function App() {
  return (
    <>
      <AuthNavbar />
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