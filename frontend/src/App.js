import { useState } from "react";
import "./App.css";
import Login from "./Login/Login";
import Dashboard from "./Dashboard/dashboard";

function App() {
  const USERS = [
    { username: "admin", password: "password123", name: "Admin User" },
    { username: "tester", password: "test123", name: "Tester" },
  ];

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = (username, password) => {
    const foundUser = USERS.find(
      (u) => u.username === username && u.password === password
    );

    if (foundUser) {
      const userData = {
        username: foundUser.username,
        name: foundUser.name,
        loginTime: new Date().toISOString(),
      };

      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      return { success: true };
    } else {
      return { success: false, error: "Invalid username or password" };
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }
  return (
    <div className="App">
      <h1>Welcome to the Ticket World</h1>
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
