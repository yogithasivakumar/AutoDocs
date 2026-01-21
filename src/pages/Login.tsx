// src/pages/Login.tsx
import { useState } from "react";
import { login } from "@/lib/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const data = await login({ email, password });

    if (data?.token) {
      // Save token securely (localStorage for demo; consider httpOnly cookie in prod)
      localStorage.setItem("token", data.token);
      // set user state, navigate, etc.
      alert("Logged in!");
    } else {
      setError(data?.message || "Login failed");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email" required />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="password"
        required
      />
      <button type="submit">Login</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
