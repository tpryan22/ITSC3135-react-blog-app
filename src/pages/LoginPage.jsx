import { useContext, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

function LoginPage() {
  const { login, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/posts" replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter both a username and password.");
      return;
    }

    if (!login(username, password)) {
      setError("Incorrect username or password.");
      return;
    }

    navigate("/posts", { replace: true });
  }

  return (
    <section className="login-card">
      <h1>Welcome Back!</h1>

      <p>
        Log in to explore blog posts and join the
        conversation.
      </p>

      <form
        className="login-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="form-field">
          <label htmlFor="username">Username</label>

          <input
            id="username"
            type="text"
            value={username}
            onChange={(event) =>
              setUsername(event.target.value)
            }
            autoComplete="username"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="password">Password</label>

          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) =>
              setPassword(event.target.value)
            }
            autoComplete="current-password"
            required
          />
        </div>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="primary-button">
          Login
        </button>
      </form>

      <div className="demo-details">
        <strong>Demo account</strong>
        <p>Username: student</p>
        <p>Password: blog123</p>
      </div>
    </section>
  );
}

export default LoginPage;