export default function Appointments() {
  return (
    <div>
      <h1>📅 Appointment Scheduling</h1>

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>John</td>
            <td>Dr. Smith</td>
            <td>25 May</td>
            <td>10:00 AM</td>
          </tr>

          <tr>
            <td>Sarah</td>
            <td>Dr. Priya</td>
            <td>26 May</td>
            <td>2:00 PM</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}