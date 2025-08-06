// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "../src/components/Auth/Login";
import Dashboard from "./pages/Dashboard";
import fakeUsers from "./assets/FakeData";
const App = () => {

  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const handleLogin = (email, password, navigate) => {
    const foundUser = fakeUsers.find(
      (u) => u.email === email && u.pass === password
    );
    if (foundUser) {
      setUser(foundUser);
      setError("");
      navigate("/dashboard");
    } else {
      setError("Invalid email or password.");
    }
  };
  return (
    <Router>
    <Routes>
      <Route
        path="/"
        element={!user ? <Login onLogin={handleLogin} error={error} /> : <Navigate to="/dashboard" />}
      />
      <Route
        path="/dashboard"
        element={user ? <Dashboard /> : <Navigate to="/" />}
      />
    </Routes>
  </Router>
  );
};

export default App;
