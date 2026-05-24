"use client";

import { useState } from "react";

export default function Page() {
  const [tab, setTab] = useState("dashboard");

  const [patients, setPatients] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);

  const [patientForm, setPatientForm] = useState({ name: "", age: "", disease: "" });
  const [doctorForm, setDoctorForm] = useState({ name: "", specialization: "" });
  const [appointmentForm, setAppointmentForm] = useState({ patient: "", doctor: "", date: "" });

  const addPatient = () => {
    if (!patientForm.name || !patientForm.age || !patientForm.disease) return;
    setPatients((prev) => [...prev, { ...patientForm, id: Date.now() }]);
    setPatientForm({ name: "", age: "", disease: "" });
  };

  const addDoctor = () => {
    if (!doctorForm.name || !doctorForm.specialization) return;
    setDoctors((prev) => [...prev, { ...doctorForm, id: Date.now() }]);
    setDoctorForm({ name: "", specialization: "" });
  };

  const addAppointment = () => {
    if (!appointmentForm.patient || !appointmentForm.doctor || !appointmentForm.date) return;
    setAppointments((prev) => [...prev, { ...appointmentForm, id: Date.now() }]);
    setAppointmentForm({ patient: "", doctor: "", date: "" });
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial" }}>

      {/* Sidebar */}
      <div style={{ width: "220px", background: "#1e3a8a", color: "white", padding: "20px" }}>
        <h2>Hospital System</h2>
        <p style={{ cursor: "pointer" }} onClick={() => setTab("dashboard")}>Dashboard</p>
        <p style={{ cursor: "pointer" }} onClick={() => setTab("patients")}>Patients</p>
        <p style={{ cursor: "pointer" }} onClick={() => setTab("doctors")}>Doctors</p>
        <p style={{ cursor: "pointer" }} onClick={() => setTab("appointments")}>Appointments</p>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "20px" }}>

        {tab === "dashboard" && (
          <div>
            <h1>Dashboard</h1>
            <p>Total Patients: {patients.length}</p>
            <p>Total Doctors: {doctors.length}</p>
            <p>Total Appointments: {appointments.length}</p>
          </div>
        )}

        {tab === "patients" && (
          <div>
            <h2>Patients</h2>

            <input placeholder="Name" value={patientForm.name}
              onChange={(e) => setPatientForm({ ...patientForm, name: e.target.value })} />
            <br /><br />

            <input placeholder="Age" value={patientForm.age}
              onChange={(e) => setPatientForm({ ...patientForm, age: e.target.value })} />
            <br /><br />

            <input placeholder="Disease" value={patientForm.disease}
              onChange={(e) => setPatientForm({ ...patientForm, disease: e.target.value })} />
            <br /><br />

            <button onClick={addPatient}>Add Patient</button>

            <ul>
              {patients.map((p) => (
                <li key={p.id}>{p.name} | {p.age} | {p.disease}</li>
              ))}
            </ul>
          </div>
        )}

        {tab === "doctors" && (
          <div>
            <h2>Doctors</h2>

            <input placeholder="Name" value={doctorForm.name}
              onChange={(e) => setDoctorForm({ ...doctorForm, name: e.target.value })} />
            <br /><br />

            <input placeholder="Specialization" value={doctorForm.specialization}
              onChange={(e) => setDoctorForm({ ...doctorForm, specialization: e.target.value })} />
            <br /><br />

            <button onClick={addDoctor}>Add Doctor</button>

            <ul>
              {doctors.map((d) => (
                <li key={d.id}>{d.name} | {d.specialization}</li>
              ))}
            </ul>
          </div>
        )}

        {tab === "appointments" && (
          <div>
            <h2>Appointments</h2>

            <input placeholder="Patient" value={appointmentForm.patient}
              onChange={(e) => setAppointmentForm({ ...appointmentForm, patient: e.target.value })} />
            <br /><br />

            <input placeholder="Doctor" value={appointmentForm.doctor}
              onChange={(e) => setAppointmentForm({ ...appointmentForm, doctor: e.target.value })} />
            <br /><br />

            <input placeholder="Date" value={appointmentForm.date}
              onChange={(e) => setAppointmentForm({ ...appointmentForm, date: e.target.value })} />
            <br /><br />

            <button onClick={addAppointment}>Book Appointment</button>

            <ul>
              {appointments.map((a) => (
                <li key={a.id}>{a.patient} → {a.doctor} | {a.date}</li>
              ))}
            </ul>
          </div>
        )}

      </div>
    </div>
  );
}