import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import GenerateTask from "./pages/GenerateTask";
import DashboardPage from "./pages/DashboardPage";
import InterviewPage from "./pages/InterviewPage";

// import "./index.css";
import "./App.css";
import "./index.css";
function App() {
  const [page, setPage] = useState("home");

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [page]);

  return (
    <>
      <Navbar page={page} setPage={setPage} />

      {page === "home" && <Home setPage={setPage} />}

      {page === "generate" && (
        <GenerateTask setPage={setPage} />
      )}

      {page === "dashboard" && (
        <DashboardPage setPage={setPage} />
      )}

      {page === "interview" && (
        <InterviewPage />
      )}
    </>
  );
}

export default App;