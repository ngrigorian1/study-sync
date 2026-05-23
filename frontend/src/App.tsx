import { useState, useEffect } from "react";
import "./App.css";
import Footer from "./components/Footer";

type HealthResponse = {
  status: string;
  message: string;
};

function App() {
  const [message, setMessage] = useState<string>("loading");

  useEffect(() => {
    async function fetchHealth() {
      try {
        const response = await fetch("http://localhost:8000/api/health");
        const data: HealthResponse = await response.json();
        setMessage(data.message);
      } catch {
        setMessage("error");
      }
    }
    fetchHealth();
  }, []);

  return (
    <>
      <p>{message}</p>
      <Footer />
    </>
  );
}

export default App;
