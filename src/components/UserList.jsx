import { useState, useEffect } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db, auth } from "../firebase";

function UserList({ onSelectUser, selectedUser }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const user = auth.currentUser;

  useEffect(() => {
    const q = query(
      collection(db, "users"),
      where("uid", "!=", user.uid)
    );
    const unsub = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((doc) => doc.data());
      setUsers(list);
    });
    return () => unsub();
  }, []);

  const filtered = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <div style={styles.searchRow}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          style={styles.input}
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <p style={styles.label}>All Users</p>

      <div style={styles.list}>
        {filtered.length === 0 && (
          <p style={styles.empty}>No users found</p>
        )}
        {filtered.map((u) => (
          <div
            key={u.uid}
            style={{
              ...styles.userRow,
              backgroundColor:
                selectedUser?.uid === u.uid ? "#f0f9f4" : "white",
            }}
            onClick={() => onSelectUser(u)}
          >
            <div style={styles.avatarWrap}>
              <img
                src={
                  u.photo ||
                  `https://ui-avatars.com/api/?name=${u.name}&background=3a8c5c&color=fff`
                }
                alt={u.name}
                style={styles.avatar}
              />
              <span
                style={{
                  ...styles.dot,
                  backgroundColor: u.online ? "#4caf50" : "#ccc",
                }}
              />
            </div>
            <div style={styles.info}>
              <p style={styles.name}>{u.name}</p>
              <p style={styles.status}>
                {u.online ? "🟢 Online" : "⚫ Offline"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    overflow: "hidden",
  },
  searchRow: {
    display: "flex",
    alignItems: "center",
    margin: "12px",
    padding: "8px 12px",
    backgroundColor: "#f5f5f5",
    borderRadius: "20px",
  },
  searchIcon: {
    fontSize: "14px",
    marginRight: "8px",
  },
  input: {
    border: "none",
    background: "none",
    outline: "none",
    fontSize: "14px",
    width: "100%",
    color: "#333",
  },
  label: {
    fontSize: "12px",
    color: "#888",
    padding: "0 16px",
    marginBottom: "4px",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  list: { flex: 1, overflowY: "auto" },
  empty: {
    textAlign: "center",
    color: "#aaa",
    fontSize: "14px",
    padding: "20px",
  },
  userRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 16px",
    cursor: "pointer",
    borderBottom: "1px solid #f5f5f5",
  },
  avatarWrap: { position: "relative", flexShrink: 0 },
  avatar: {
    width: "44px",
    height: "44px",
    borderRadius: "50%",
    objectFit: "cover",
  },
  dot: {
    position: "absolute",
    bottom: "2px",
    right: "2px",
    width: "11px",
    height: "11px",
    borderRadius: "50%",
    border: "2px solid white",
  },
  info: { flex: 1, overflow: "hidden" },
  name: {
    fontSize: "15px",
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: "2px",
  },
  status: { fontSize: "12px", color: "#888" },
};

export default UserList;