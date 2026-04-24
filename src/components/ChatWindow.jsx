import { useState, useEffect, useRef } from "react";
import {
  collection, addDoc, onSnapshot,
  orderBy, query, serverTimestamp,
  doc, updateDoc,
} from "firebase/firestore";
import { db, auth } from "../firebase";

function ChatWindow({ selectedUser }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const user = auth.currentUser;
  const bottomRef = useRef(null);
  const chatId = [user.uid, selectedUser.uid].sort().join("_");

  useEffect(() => {
    const q = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("createdAt")
    );
    const unsub = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setMessages(msgs);
      msgs.forEach(async (msg) => {
        if (msg.senderId !== user.uid && !msg.seen) {
          await updateDoc(
            doc(db, "chats", chatId, "messages", msg.id),
            { seen: true }
          );
        }
      });
    });
    return () => unsub();
  }, [chatId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage() {
    if (!text.trim()) return;
    await addDoc(collection(db, "chats", chatId, "messages"), {
      text,
      senderId: user.uid,
      senderName: user.displayName,
      createdAt: serverTimestamp(),
      seen: false,
      delivered: true,
    });
    setText("");
  }

  function formatTime(timestamp) {
    if (!timestamp) return "";
    return timestamp.toDate().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function getTickIcon(msg) {
    if (msg.seen) return "✓✓";
    if (msg.delivered) return "✓✓";
    return "✓";
  }

  function getTickColor(msg) {
    if (msg.seen) return "#90caf9";
    return "rgba(255,255,255,0.6)";
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <img
          src={
            selectedUser.photo ||
            `https://ui-avatars.com/api/?name=${selectedUser.name}&background=3a8c5c&color=fff`
          }
          alt={selectedUser.name}
          style={styles.avatar}
        />
        <div>
          <p style={styles.name}>{selectedUser.name}</p>
          <p style={styles.status}>
            {selectedUser.online ? "🟢 Online" : "⚫ Offline"}
          </p>
        </div>
      </div>

      <div style={styles.messages}>
        {messages.length === 0 && (
          <div style={styles.noMsg}>
            <p>No messages yet</p>
            <p style={{ fontSize: "13px", marginTop: "4px" }}>
              Say hello to {selectedUser.name}! 👋
            </p>
          </div>
        )}
        {messages.map((msg) => {
          const isMe = msg.senderId === user.uid;
          return (
            <div
              key={msg.id}
              style={{
                display: "flex",
                justifyContent: isMe ? "flex-end" : "flex-start",
                marginBottom: "8px",
              }}
            >
              <div
                style={{
                  ...styles.bubble,
                  backgroundColor: isMe ? "#3a8c5c" : "white",
                  color: isMe ? "white" : "#1a1a1a",
                  borderRadius: isMe
                    ? "18px 18px 4px 18px"
                    : "18px 18px 18px 4px",
                }}
              >
                <p style={{ fontSize: "15px", lineHeight: "1.4" }}>
                  {msg.text}
                </p>
                <div style={styles.timeRow}>
                  <span style={styles.time}>{formatTime(msg.createdAt)}</span>
                  {isMe && (
                    <span
                      style={{
                        fontSize: "11px",
                        color: getTickColor(msg),
                        marginLeft: "4px",
                      }}
                    >
                      {getTickIcon(msg)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <div style={styles.inputRow}>
        <input
          style={styles.input}
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button style={styles.sendBtn} onClick={sendMessage}>
          ➤
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    width: "100%",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "14px 20px",
    backgroundColor: "white",
    borderBottom: "1px solid #e0e0e0",
    boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
  },
  avatar: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    objectFit: "cover",
  },
  name: { fontSize: "16px", fontWeight: "bold", color: "#1a1a1a" },
  status: { fontSize: "12px", color: "#888" },
  messages: {
    flex: 1,
    overflowY: "auto",
    padding: "16px 20px",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#f0f4f8",
  },
  noMsg: {
    textAlign: "center",
    color: "#aaa",
    marginTop: "40px",
    fontSize: "15px",
  },
  bubble: {
    maxWidth: "65%",
    padding: "10px 14px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
  },
  timeRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    marginTop: "4px",
  },
  time: { fontSize: "11px", opacity: 0.7 },
  inputRow: {
    display: "flex",
    gap: "10px",
    padding: "14px 20px",
    backgroundColor: "white",
    borderTop: "1px solid #e0e0e0",
  },
  input: {
    flex: 1,
    padding: "10px 16px",
    fontSize: "15px",
    border: "1px solid #e0e0e0",
    borderRadius: "24px",
    outline: "none",
  },
  sendBtn: {
    width: "44px",
    height: "44px",
    borderRadius: "50%",
    backgroundColor: "#3a8c5c",
    border: "none",
    cursor: "pointer",
    color: "white",
    fontSize: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
};

export default ChatWindow;