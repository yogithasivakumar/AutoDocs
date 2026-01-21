// src/lib/api.ts
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

export async function register(payload: { email: string; password: string; name?: string }) {
  const r = await fetch(`${API_BASE}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return r.json();
}

export async function login(payload: { email: string; password: string }) {
  const r = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return r.json();
}
