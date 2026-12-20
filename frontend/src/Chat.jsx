
import React, { useState, useEffect } from "react";
import "./Chat.css";
import API from "./api/axios";
import socket from "./socket";

function Chat() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isOtherUserTyping, setIsOtherUserTyping] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const token = sessionStorage.getItem("token");

  const savedUser = JSON.parse(
    sessionStorage.getItem("sapphireUser") || "null"
  );

  const currentUserId = savedUser?.id || savedUser?._id;

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("sapphireUser");
    window.location.reload();
  };

  // Connect to Socket.io
  useEffect(() => {
    if (!token) return;

    socket.auth = { token };
    socket.connect();

    return () => {
      socket.disconnect();
    };
  }, [token]);

  // Listen for incoming messages
  useEffect(() => {
    const handleReceiveMessage = (newMessage) => {
      const senderId =
        typeof newMessage.sender === "string"
          ? newMessage.sender
          : newMessage.sender?._id;

      if (
        selectedUser &&
        String(senderId) === String(selectedUser._id)
      ) {
        setMessages((previous) => [...previous, newMessage]);
      }
    };

    socket.on("receiveMessage", handleReceiveMessage);

    return () => {
      socket.off("receiveMessage", handleReceiveMessage);
    };
  }, [selectedUser]);

  // Listen for typing indicator
 useEffect(() => {
    setIsOtherUserTyping(false);

    const handleUserTyping = (data) => {
      if (
        selectedUser &&
        String(data.userId) === String(selectedUser._id)
      ) {
        setIsOtherUserTyping(data.isTyping);
      }
    };

    const handleUserStatusChanged = (data) => {
      setUsers((previousUsers) =>
        previousUsers.map((user) =>
          String(user._id) === String(data.userId)
            ? { ...user, isOnline: data.isOnline }
            : user
        )
      );

      setSelectedUser((previousUser) =>
        previousUser &&
        String(previousUser._id) === String(data.userId)
          ? { ...previousUser, isOnline: data.isOnline }
          : previousUser
      );
    };

    socket.on("userTyping", handleUserTyping);
    socket.on("userStatusChanged", handleUserStatusChanged);

    return () => {
      socket.off("userTyping", handleUserTyping);
      socket.off("userStatusChanged", handleUserStatusChanged);
    };
  }, [selectedUser]);

  // Search registered users
  const searchUsers = async (e) => {
    e.preventDefault();

    try {
      const response = await API.get(
        `/api/users/search?q=${encodeURIComponent(search)}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Search response:", response.data);
      setUsers(response.data.users || []);

    } catch (error) {
      console.error("User search failed:", error);
      alert(error.response?.data?.message || "User search failed");
    }
  };

  // Load conversation history
  useEffect(() => {
    if (!selectedUser) {
      setMessages([]);
      return;
    }

    const loadMessages = async () => {
      try {
        const response = await API.get(
          `/api/messages/${selectedUser._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setMessages(response.data.messages || []);
      } catch (error) {
        console.error("Loading messages failed:", error);
        alert("Could not load conversation.");
      }
    };

    loadMessages();
  }, [selectedUser, token]);

  // Send and save message
  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim() || !selectedUser) return;

    try {
      socket.emit("stopTyping", selectedUser._id);

      const response = await API.post(
        "/api/messages/send",
        {
          receiverId: selectedUser._id,
          content: message.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessages((previous) => [
        ...previous,
        response.data.data,
      ]);

      setMessage("");
    } catch (error) {
      alert(error.response?.data?.message || "Message could not be sent.");
    }
  };

  return (
    <div className={`chat-container ${darkMode ? "dark-mode" : ""}`}>
      <aside className="sidebar">
        <h1>PESTO</h1>

        <div className="profile-section">
          <div className="profile-avatar">
            {savedUser?.username?.charAt(0).toUpperCase() || "U"}
          </div>

          <div className="profile-info">
            <strong>{savedUser?.username || "User"}</strong>
            <span>🟢 Online</span>
          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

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
    onClick={() => setSelectedUser(user)}
    style={{
      padding: "12px",
      cursor: "pointer",
      background:
        selectedUser?._id === user._id
          ? "#e0f2ef"
          : "transparent",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    }}
  >
    <span>{user.username}</span>

    <span
      style={{
        width: "10px",
        height: "10px",
        borderRadius: "50%",
        backgroundColor: user.isOnline ? "#22c55e" : "#9ca3af",
      }}
    />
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

          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </header>

        <div className="chat-messages">
          {!selectedUser ? (
            <div className="empty-chat">
              <h2>Find someone to chat with!</h2>
              <p>Select a user to start chatting.</p>
            </div>
          ) : messages.length === 0 ? (
            <div className="empty-chat">
              <h2>Start a conversation</h2>
              <p>Your messages will be saved.</p>
            </div>
          ) : (
            messages.map((msg) => {
              const senderId =
                typeof msg.sender === "string"
                  ? msg.sender
                  : msg.sender?._id;

              const isSentByMe =
                String(senderId) === String(currentUserId);

              return (
                <div
                  key={msg._id}
                  className={`message-row ${
                    isSentByMe ? "sent" : "received"
                  }`}
                >
                  <div className="message-bubble">
                    <div>{msg.content}</div>

                    <span className="message-time">
                      {msg.createdAt
                        ? new Date(msg.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : ""}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {isOtherUserTyping && selectedUser && (
          <div className="typing-indicator">
            {selectedUser.username} is typing...
          </div>
        )}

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
            onChange={(e) => {
              const value = e.target.value;
              setMessage(value);

              if (selectedUser) {
                socket.emit(
                  value.trim() ? "typing" : "stopTyping",
                  selectedUser._id
                );
              }
            }}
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
