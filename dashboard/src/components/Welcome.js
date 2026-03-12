import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Welcome() {
  const location = useLocation();
  const navigate = useNavigate();
  const username = location.state?.user || "User";

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome 🎉</h1>
      <h2>Hello, {username}!</h2>
      <p>You have successfully logged in.</p>

      <button
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#2980b9",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
        onClick={() => navigate("/")}
      >
        Logout
      </button>
    </div>
  );
}
