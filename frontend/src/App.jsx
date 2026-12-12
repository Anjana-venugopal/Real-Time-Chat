
import { useState } from "react";
import "./App.css";
import API from "./api/axios";
import Chat from "./Chat";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(
  !!sessionStorage.getItem("token")
);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (isLogin) {
        const response = await API.post("/api/auth/login", {
          email,
          password,
        });

        sessionStorage.setItem("token", response.data.token);
        sessionStorage.setItem(
          "sapphireUser",
          JSON.stringify(response.data.user)
        );

        setIsAuthenticated(true);
      } else {
        await API.post("/api/auth/register", {
          username,
          email,
          password,
        });

        setMessage("Registration successful! Please log in.");
        setIsLogin(true);
        setPassword("");
      }
    } catch (error) {
      setMessage(
  error.response?.data?.message ||
  error.message ||
  "Login failed"
);
    } finally {
      setLoading(false);
    }
  };

  if (isAuthenticated) {
    return <Chat />;
  }

  return (
    <div className="app-container">
      <div className="auth-card">
        <div className="logo">
          <h1>PESTO</h1>
          <p>Your conversations, connected.</p>
        </div>

        <div className="auth-heading">
          <h2>{isLogin ? "Welcome Back!" : "Create Account"}</h2>
          <p>
            {isLogin
              ? "Sign in to continue chatting."
              : "Join Pesto today."}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
          />

          <button type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : isLogin
              ? "Login"
              : "Register"}
          </button>
        </form>

        {message && <p>{message}</p>}

        <div className="switch-auth">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Register" : " Login"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;
