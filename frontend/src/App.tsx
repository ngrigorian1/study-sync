import "./App.css";
import { Routes, Route } from "react-router-dom";
import PublicNavbar from "./components/anon/PublicNavbar";
import Footer from "./components/Footer";
import BrowseSessionsPage from "./pages/anon/BrowseSessionsPage";

function App() {
  return (
    <>
      <PublicNavbar />
      <Routes>
        {/* public */}
        <Route path="/sessions" element={<BrowseSessionsPage />} />

        {/* protected - tbd*/}
      </Routes>
      <Footer />
    </>
  );
}

export default App;
