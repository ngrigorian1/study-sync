import "./App.css";
import { Routes, Route } from "react-router-dom";
import PublicNavbar from "./components/anon/PublicNavbar";
import Footer from "./components/Footer";
import BrowseSessionsPage from "./pages/anon/BrowseSessionsPage";
import Hero from "./components/landing/Hero";

function App() {
  return (
    <>
      <PublicNavbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/sessions" element={<BrowseSessionsPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;