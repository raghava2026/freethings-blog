import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login({ setAuth }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      const res = await API.post("/login", {
        username,
        password
      });

      localStorage.setItem("token", res.data.accessToken);
      // Store username in localStorage for use in posts/comments
      localStorage.setItem('username', username);
      setAuth(true);
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Login failed: " + (err.response?.data?.message || err.message || "Unknown error"));
    } finally {
      setIsLoading(false);
    }
  };

  return (

    <div className="container page-padding" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="glass" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 className="title-xl" style={{ fontSize: "1.8rem", marginBottom: '0.5rem' }}>
            Welcome back
          </h2>
          <p className="muted">Sign in to continue</p>
        </div>

        <form onSubmit={login} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label htmlFor="username" className="muted" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
              Username
            </label>
            <input
              id="username"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="muted" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
            style={{ justifyContent: "center", marginTop: '0.5rem' }}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>

          <p className="muted" style={{ textAlign: 'center', fontSize: '0.9rem' }}>
            Don't have an account?{" "}
            <a href="/signup" style={{ color: 'var(--accent)', fontWeight: '600' }}>
              Sign up
            </a>
          </p>
        </form>
      </div>
    </div>
  );

}
