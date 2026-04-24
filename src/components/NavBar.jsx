import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = auth.currentUser;

  async function handleLogout() {
    await signOut(auth);
    navigate("/login");
  }

  const tabs = [
    { label: "🏠", name: "Home", path: "/" },
    { label: "💬", name: "Chats", path: "/" },
    { label: "👤", name: "Profile", path: "/profile" },
  ];

  return (
    <div style={styles.wrapper}>
      <div style={styles.top}>
        <div style={styles.left}>
          <img
            src={
              user?.photoURL ||
              `https://ui-avatars.com/api/?name=${user?.displayName}&background=3a8c5c&color=fff`
            }
            alt="avatar"
            style={styles.avatar}
          />
          <span style={styles.appName}>ChatApp</span>
        </div>
        <button style={styles.logoutBtn} onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>

      <div style={styles.tabRow}>
        {tabs.map((tab) => (
          <button
            key={tab.name}
            style={{
              ...styles.tab,
              borderBottom:
                location.pathname === tab.path
                  ? "3px solid white"
                  : "3px solid transparent",
              opacity: location.pathname === tab.path ? 1 : 0.7,
            }}
            onClick={() => navigate(tab.path)}
          >
            <span style={styles.tabIcon}>{tab.label}</span>
            <span style={styles.tabName}>{tab.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    backgroundColor: "#3a8c5c",
    color: "white",
  },
  top: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 16px",
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  avatar: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    objectFit: "cover",
  },
  appName: {
    fontSize: "17px",
    fontWeight: "bold",
    color: "white",
  },
  logoutBtn: {
    background: "rgba(255,255,255,0.2)",
    border: "none",
    color: "white",
    padding: "6px 12px",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "13px",
  },
  tabRow: {
    display: "flex",
    borderTop: "1px solid rgba(255,255,255,0.2)",
  },
  tab: {
    flex: 1,
    background: "none",
    border: "none",
    color: "white",
    padding: "8px 0",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "2px",
    transition: "opacity 0.2s",
  },
  tabIcon: {
    fontSize: "18px",
  },
  tabName: {
    fontSize: "11px",
  },
};

export default Navbar;