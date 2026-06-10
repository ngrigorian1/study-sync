import "./App.css";
import { Routes, Route } from "react-router-dom";
import PublicNavbar from "./components/anon/PublicNavbar";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <PublicNavbar />
      <Routes>
        <Route
          path="/profile/:userId"
          element={<div>Profile Page Coming Soon</div>}
        />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
