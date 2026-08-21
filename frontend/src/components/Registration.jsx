import { useState } from "react";

function Registration({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      setError(true);
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        "http://localhost:8080/api/register",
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

      if (!response.ok) {
        setMessage(data || "Registration failed.");
        setError(true);
        return;
      }

      setMessage("Registration successful!");
      setError(false);

      setUsername("");
      setPassword("");

      setTimeout(() => {
        onLogin();
      }, 1500);

    } catch (error) {
      console.error(error);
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
      <h1>Registration</h1>

      {message && (
        <div className={error ? "message error" : "message success"}>
          {message}
        </div>
      )}

      <form onSubmit={handleRegister}>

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

        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

      </form>

      <div className="link">
        Already have an account?

        <button onClick={onLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Registration;