import Link from "next/link"
import type { ReactNode } from "react"

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Arial",
          background: "#f3f4f6",
        }}
      >
        <nav
          style={{
            background: "#0f172a",
            color: "white",
            padding: "15px 25px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2>🏥 Healthcare System</h2>

          <div style={{ display: "flex", gap: "18px" }}>
            <Link href="/" style={link}>Home</Link>
            <Link href="/login" style={link}>Login</Link>
            <Link href="/dashboard" style={link}>Dashboard</Link>
            <Link href="/patients" style={link}>Patients</Link>
            <Link href="/doctors" style={link}>Doctors</Link>
            <Link href="/appointments" style={link}>Appointments</Link>
          </div>
        </nav>

        <main style={{ padding: "20px" }}>
          {children}
        </main>
      </body>
    </html>
  )
}

const link = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
}