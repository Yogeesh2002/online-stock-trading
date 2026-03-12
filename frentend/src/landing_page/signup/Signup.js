import React, { useState } from "react";

export default function Signup() {
  const [mode, setMode] = useState("signup");
  const [signupData, setSignupData] = useState({ username: "", password: "" });
  const [formData, setFormData] = useState({ username: "", password: "" });

  const handleSignup = () => {
    if (formData.username && formData.password) {
      setSignupData(formData);
      setFormData({ username: "", password: "" });
      setMode("login");
      alert("Signup successful! Please login.");
    } else {
      alert("Fill all fields");
    }
  };

  const handleLogin = () => {
    if (
      formData.username === signupData.username &&
      formData.password === signupData.password
    ) {
      window.location.href = `http://localhost:3001?user=${signupData.username}`;
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>
          {mode === "signup" ? "Create Account" : "Welcome Back"}
        </h1>
        <p style={styles.subtitle}>
          {mode === "signup"
            ? "Join us and start your journey"
            : "Login to continue"}
        </p>

        <input
          style={styles.input}
          placeholder="Username"
          value={formData.username}
          onChange={(e) =>
            setFormData({ ...formData, username: e.target.value })
          }
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />

        {mode === "signup" ? (
          <button style={styles.button} onClick={handleSignup}>
            Sign Up
          </button>
        ) : (
          <button style={styles.button} onClick={handleLogin}>
            Login
          </button>
        )}

        <p style={styles.switchText}>
          {mode === "signup" ? (
            <>
              Already have an account?{" "}
              <span onClick={() => setMode("login")} style={styles.link}>
                Login
              </span>
            </>
          ) : (
            <>
              New here?{" "}
              <span onClick={() => setMode("signup")} style={styles.link}>
                Create account
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "420px",
    padding: "40px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  title: {
    fontSize: "32px",
    marginBottom: "10px",
  },
  subtitle: {
    color: "#666",
    marginBottom: "30px",
  },
  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "20px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "14px",
    fontSize: "18px",
    borderRadius: "8px",
    border: "none",
    background: "#667eea",
    color: "#fff",
    cursor: "pointer",
  },
  switchText: {
    marginTop: "20px",
    fontSize: "14px",
  },
  link: {
    color: "#667eea",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
