"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

export default function Login() {
  const router = useRouter()

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = () => {
    if (username === "admin" && password === "1234") {
      router.push("/dashboard")
    } else {
      setError("Invalid credentials")
    }
  }

  return (
    <div style={container}>
      <h2>🔐 Login</h2>

      <input
        placeholder="Username"
        style={input}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        style={input}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button style={button} onClick={handleLogin}>
        Login
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <p style={{ marginTop: "20px", color: "gray" }}>
        Demo Login: admin / 1234
      </p>
    </div>
  )
}

const container = {
  width: "320px",
  margin: "80px auto",
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  textAlign: "center" as const,
}

const input = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "6px",
  border: "1px solid #ccc",
}

const button = {
  width: "100%",
  padding: "10px",
  background: "#0f172a",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
}