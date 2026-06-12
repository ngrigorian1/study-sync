import "./App.css";
import { Routes, Route } from "react-router-dom";
import PublicNavbar from "./components/anon/PublicNavbar";
import Footer from "./components/Footer";
import BrowseSessionsPage from "./pages/anon/BrowseSessionsPage";
import ProfilePage from "./pages/anon/ProfilePage";

function App() {
  return (
    <>
      <PublicNavbar />
      <Routes>
        <Route path="/sessions" element={<BrowseSessionsPage />} />
        <Route path="/profile/:id" element={<ProfilePage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;