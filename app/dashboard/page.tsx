export default function Dashboard() {
  return (
    <div>
      <h1>📊 Dashboard</h1>

      <div style={grid}>
        <Box title="👨‍⚕️ Patients" />
        <Box title="🩺 Doctors" />
        <Box title="📅 Appointments" />
      </div>
    </div>
  )
}

function Box({ title }: { title: string }) {
  return (
    <div style={card}>
      <h3>{title}</h3>
    </div>
  )
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
  marginTop: "20px",
}

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
}