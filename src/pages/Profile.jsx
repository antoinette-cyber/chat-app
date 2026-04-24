import { useState } from "react";
import { auth, db } from "../firebase";
import { updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Profile() {
  const user = auth.currentUser;
  const [name, setName] = useState(user?.displayName || "");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  async function handleSave() {
    try {
      await updateProfile(user, { displayName: name });
      await setDoc(
        doc(db, "users", user.uid),
        {
          name,
          uid: user.uid,
          email: user.email,
          photo: user.photoURL || "",
          online: true,
          lastSeen: serverTimestamp(),
        },
        { merge: true }
      );
      setMsg("✅ Profile updated successfully!");
    } catch (err) {
      setMsg("❌ Something went wrong. Try again.");
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.topRow}>
          <button style={styles.backBtn} onClick={() => navigate("/")}>
            ← Back
          </button>
          <h2 style={styles.title}>My Profile</h2>
        </div>

        <div style={styles.avatarWrap}>
          <img
            src={
              user?.photoURL ||
              `https://ui-avatars.com/api/?name=${user?.displayName}&background=3a8c5c&color=fff&size=128`
            }
            alt="avatar"
            style={styles.avatar}
          />
        </div>

        <p style={styles.email}>{user?.email}</p>
        {msg && <p style={styles.msg}>{msg}</p>}

        <label style={styles.label}>Display Name</label>
        <input
          style={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />

        <button style={styles.btn} onClick={handleSave}>
          Save Changes
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    backgroundColor: "#f0f4f8",
  },
  card: {
    background: "white",
    padding: "32px",
    borderRadius: "16px",
    width: "100%",
    maxWidth: "400px",
    boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
  },
  topRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "24px",
  },
  backBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#3a8c5c",
    fontSize: "15px",
    fontWeight: "bold",
  },
  title: { fontSize: "20px", color: "#1a1a1a" },
  avatarWrap: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "12px",
  },
  avatar: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    objectFit: "cover",
  },
  email: {
    textAlign: "center",
    color: "#888",
    fontSize: "14px",
    marginBottom: "20px",
  },
  label: {
    fontSize: "13px",
    color: "#666",
    display: "block",
    marginBottom: "6px",
  },
  input: {
    width: "100%",
    padding: "10px 14px",
    fontSize: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    outline: "none",
    marginBottom: "16px",
    boxSizing: "border-box",
  },
  btn: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#3a8c5c",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer",
  },
  msg: {
    fontSize: "13px",
    marginBottom: "12px",
    textAlign: "center",
    color: "#3a8c5c",
  },
};

export default Profile;