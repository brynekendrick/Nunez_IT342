import { useState } from "react";

function Login({ onRegister, onSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError(false);

    try {
      const response = await fetch(
        "http://localhost:8080/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: username,
            password: password,
          }),
        }
      );

      const data = await response.text();

      console.log("Login response:", data);
      console.log("Status:", response.status);

      if (!response.ok) {
        setMessage(data || "Invalid username or password.");
        setError(true);
        return;
      }

      setMessage("Login successful!");
      setError(false);

      setTimeout(() => {
        onSuccess(username);
      }, 500);

    } catch (error) {
      console.error("Login error:", error);

      setMessage(
        "Cannot connect to Spring Boot. Make sure the backend is running."
      );

      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Login</h1>

      {message && (
        <div className={error ? "message error" : "message success"}>
          {message}
        </div>
      )}

      <form onSubmit={handleLogin}>

        <div className="form-group">
          <label>Username</label>

          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          className="btn"
          type="submit"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

      </form>

      <div className="link">
        Don't have an account?

        <button type="button" onClick={onRegister}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Login;