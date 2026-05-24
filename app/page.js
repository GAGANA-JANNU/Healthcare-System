export default function Home() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      fontFamily: "Arial",
      backgroundColor: "#f3f4f6"
    }}>
      
      <h1 style={{ fontSize: "40px", color: "#2563eb" }}>
        🏥 Healthcare Management System
      </h1>

      <p style={{ fontSize: "18px", marginTop: "10px" }}>
        Patient • Doctor • Appointment System
      </p>

      <button style={{
        marginTop: "20px",
        padding: "12px 24px",
        fontSize: "16px",
        backgroundColor: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: "8px"
      }}>
        Get Started
      </button>

    </div>
  )
}