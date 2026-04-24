import { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import { signOut } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import UserList from "../components/UserList";
import ChatWindow from "../components/ChatWindow";

function Chat() {
  const [selectedUser, setSelectedUser] = useState(null);
  const navigate = useNavigate();
  const user = auth.currentUser;

  useEffect(() => {
    if (!user) return;
    const userRef = doc(db, "users", user.uid);
    setDoc(userRef, {
      uid: user.uid,
      name: user.displayName,
      email: user.email,
      photo: user.photoURL || "",
      online: true,
      lastSeen: serverTimestamp()
    }, { merge: true });

    const handleOffline = () => {
      setDoc(userRef, { online: false, lastSeen: serverTimestamp() }, { merge: true });
    };

    window.addEventListener("beforeunload", handleOffline);
    return () => {
      window.removeEventListener("beforeunload", handleOffline);
      handleOffline();
    };
  }, [user]);

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <Navbar />
        <UserList onSelectUser={setSelectedUser} selectedUser={selectedUser} />
      </div>
      <div style={styles.main}>
        {selectedUser ? (
          <ChatWindow selectedUser={selectedUser} />
        ) : (
          <div style={styles.empty}>
            <div style={styles.emptyIcon}>💬</div>
            <h2 style={styles.emptyTitle}>Select a chat</h2>
            <p style={styles.emptySub}>Search for a user and start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex", height: "100vh", overflow: "hidden"
  },
  sidebar: {
    width: "340px", minWidth: "340px",
    backgroundColor: "white",
    borderRight: "1px solid #e0e0e0",
    display: "flex", flexDirection: "column"
  },
  main: {
    flex: 1, backgroundColor: "#f0f4f8",
    display: "flex", alignItems: "center", justifyContent: "center"
  },
  empty: {
    textAlign: "center", color: "#888"
  },
  emptyIcon: { fontSize: "60px", marginBottom: "16px" },
  emptyTitle: { fontSize: "20px", color: "#444", marginBottom: "8px" },
  emptySub: { fontSize: "14px", color: "#888" }
};

export default Chat;