
import React, { useState } from "react";
import "./Chat.css";

function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    setMessages([...messages, message.trim()]);
    setMessage("");
  };

  return (
    <div className="chat-container">

      <aside className="sidebar">
        <h1>💚 PESTO</h1>

        <input
          className="search-box"
          type="text"
          placeholder="Search users..."
        />

        <p>No conversations yet.</p>
      </aside>

      <main className="chat-main">

        <header className="chat-header">
          <h2>Welcome to PESTO</h2>
        </header>

        <div className="chat-messages">
          {messages.length === 0 ? (
            <div className="empty-chat">
              <h2>Your conversations start here.</h2>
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
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button type="submit">Send</button>
        </form>

      </main>
    </div>
  );
}

export default Chat;
