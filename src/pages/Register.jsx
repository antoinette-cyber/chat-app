import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleRegister() {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(result.user, { displayName: name });
      navigate("/chat");
    } catch (err) {
      setError("Could not create account. Try a stronger password.");
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        {error && <p style={styles.error}>{error}</p>}
        <input
          style={styles.input}
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          style={styles.input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          style={styles.input}
          type="password"
          placeholder="Password (min 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button style={styles.btn} onClick={handleRegister}>Sign Up</button>
        <p style={styles.link}>
          Already have an account?{" "}
          <span style={styles.linkText} onClick={() => navigate("/login")}>
            Log In
          </span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex", alignItems: "center",
    justifyContent: "center", height: "100vh", backgroundColor: "#f0f4f8"
  },
  card: {
    background: "white", padding: "36px", borderRadius: "12px",
    width: "100%", maxWidth: "380px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)"
  },
  title: { fontSize: "22px", marginBottom: "20px", color: "#1a1a1a" },
  input: {
    width: "100%", padding: "10px 14px", fontSize: "15px",
    border: "1px solid #ccc", borderRadius: "8px",
    marginBottom: "12px", display: "block", boxSizing: "border-box"
  },
  btn: {
    width: "100%", padding: "12px", backgroundColor: "#3a8c5c",
    color: "white", border: "none", borderRadius: "8px",
    fontSize: "15px", cursor: "pointer", marginBottom: "12px"
  },
  error: { color: "red", fontSize: "13px", marginBottom: "10px" },
  link: { fontSize: "13px", color: "#666", textAlign: "center" },
  linkText: { color: "#3a8c5c", cursor: "pointer", fontWeight: "bold" }
};

export default Register;