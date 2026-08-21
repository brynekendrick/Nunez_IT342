function Dashboard({ username, onLogout }) {
  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1>Dashboard</h1>

        <h2>Welcome, {username}!</h2>

        <p>
          You have successfully logged in to your account.
        </p>

        <button
          className="btn"
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;