import { useState } from "react";
import Login from "./components/Login";
import Registration from "./components/Registration";
import Dashboard from "./components/Dashboard";

function App() {
  const [page, setPage] = useState("login");
  const [username, setUsername] = useState("");

  const handleLoginSuccess = (loggedInUsername) => {
    setUsername(loggedInUsername);
    setPage("dashboard");
  };

  const handleLogout = () => {
    setUsername("");
    setPage("login");
  };

  if (page === "registration") {
    return (
      <Registration
        onLogin={() => setPage("login")}
      />
    );
  }

  if (page === "dashboard") {
    return (
      <Dashboard
        username={username}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <Login
      onRegister={() => setPage("registration")}
      onSuccess={handleLoginSuccess}
    />
  );
}

export default App;