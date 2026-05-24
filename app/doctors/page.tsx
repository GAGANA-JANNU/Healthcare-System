export default function Doctors() {
  return (
    <div>
      <h1>🩺 Doctors Information</h1>

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Specialization</th>
            <th>Experience</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Dr. Smith</td>
            <td>Cardiology</td>
            <td>10 Years</td>
          </tr>

          <tr>
            <td>Dr. Priya</td>
            <td>Neurology</td>
            <td>8 Years</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}