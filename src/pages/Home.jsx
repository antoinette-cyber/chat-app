import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to ChatApp</h1>
      <p style={styles.sub}>Connect and chat with anyone instantly</p>
      <div style={styles.btnRow}>
        <button style={styles.btnGreen} onClick={() => navigate("/login")}>
          Log In
        </button>
        <button style={styles.btnOutline} onClick={() => navigate("/register")}>
          Sign Up
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center",
    height: "100vh", backgroundColor: "#f0f4f8"
  },
  title: { fontSize: "32px", color: "#1a1a1a", marginBottom: "10px" },
  sub: { fontSize: "16px", color: "#666", marginBottom: "30px" },
  btnRow: { display: "flex", gap: "12px" },
  btnGreen: {
    padding: "12px 28px", backgroundColor: "#3a8c5c",
    color: "white", border: "none", borderRadius: "8px",
    fontSize: "15px", cursor: "pointer"
  },
  btnOutline: {
    padding: "12px 28px", backgroundColor: "white",
    color: "#3a8c5c", border: "2px solid #3a8c5c",
    borderRadius: "8px", fontSize: "15px", cursor: "pointer"
  }
};

export default Home;