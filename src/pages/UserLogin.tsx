import { useState, type SubmitEvent } from "react";
import { Navigate } from "react-router-dom";
import { useLibrary } from "../store/library";

export default function LoginPage() {
  const { user, login } = useLibrary();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (user) return <Navigate to="/catalogue" replace />;

  const invalid = !username.trim() || password.length < 6;

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!login(username.trim(), password)) {
      setError("Wrong username or password.");
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h1>Log in</h1>
      <label>
        Username
        <input value={username} onChange={(e) => setUsername(e.target.value)} />
      </label>
      <label>
        Password (at least 6 characters)
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      {error && <p role="alert" className="error">{error}</p>}
      <button type="submit" disabled={invalid}>Log in</button>
      <p>Demo users: admin, member1, member2.<br /> Password: demo123 (for all)</p>
    </form>
  );
}