
import React, { useState } from "react";
import "./Chat.css";
import API from "./api/axios";

function Chat() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const searchUsers = async (e) => {
    e.preventDefault();

    try {
      const token = sessionStorage.getItem("token");

      const response = await API.get(
        `/api/users/search?q=${encodeURIComponent(search)}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(response.data.users || []);
    } catch (error) {
      console.error("User search failed:", error);
      alert(
        error.response?.data?.message || "Could not search users."
      );
    }
  };

  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim() || !selectedUser) return;

    setMessages([...messages, message.trim()]);
    setMessage("");
  };

  return (
    <div className="chat-container">
      <aside className="sidebar">
        <h1>💚 PESTO</h1>

        <form onSubmit={searchUsers}>
          <input
            className="search-box"
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <h3>Users</h3>

        {users.map((user) => (
          <div
            key={user._id}
            onClick={() => {
              setSelectedUser(user);
              setMessages([]);
            }}
            style={{
              padding: "12px",
              cursor: "pointer",
              background:
                selectedUser?._id === user._id
                  ? "#e0f2ef"
                  : "transparent",
              borderRadius: "8px",
            }}
          >
            {user.username}
          </div>
        ))}
      </aside>

      <main className="chat-main">
        <header className="chat-header">
          <h2>
            {selectedUser
              ? selectedUser.username
              : "Welcome to PESTO"}
          </h2>
        </header>

        <div className="chat-messages">
          {!selectedUser ? (
            <div className="empty-chat">
              <h2>Find someone to chat with!</h2>
              <p>Search for registered PESTO users.</p>
            </div>
          ) : messages.length === 0 ? (
            <div className="empty-chat">
              <h2>Start a conversation</h2>
              <p>Send your first message!</p>
            </div>
          ) : (
            messages.map((msg, index) => (
              <p key={index}>{msg}</p>
            ))
          )}
        </div>

        <form
          className="message-input-area"
          onSubmit={sendMessage}
        >
          <input
            type="text"
            placeholder={
              selectedUser
                ? "Type a message..."
                : "Select a user first"
            }
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={!selectedUser}
          />

          <button type="submit" disabled={!selectedUser}>
            Send
          </button>
        </form>
      </main>
    </div>
  );
}

export default Chat;
