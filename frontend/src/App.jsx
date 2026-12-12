
import { useState } from "react";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="app-container">
      <div className="auth-card">

        <div className="logo">
          <h1>💎 Sapphire Chat</h1>
          <p>Your conversations, connected.</p>
        </div>

        <div className="auth-heading">
          <h2>{isLogin ? "Welcome Back!" : "Create Account"}</h2>
          <p>
            {isLogin
              ? "Sign in to continue chatting."
              : "Join Sapphire Chat today."}
          </p>
        </div>

        <form>
          {!isLogin && (
            <input
              type="text"
              placeholder="Username"
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <input
            type="password"
            placeholder="Password"
            required
          />

          <button type="submit">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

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
